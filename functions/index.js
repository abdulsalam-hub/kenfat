const crypto = require("node:crypto");
const { initializeApp } = require("firebase-admin/app");
const { getFirestore, FieldValue } = require("firebase-admin/firestore");
const { setGlobalOptions } = require("firebase-functions");
const { onCall, HttpsError } = require("firebase-functions/v2/https");
const { onDocumentUpdated } = require("firebase-functions/v2/firestore");

initializeApp();
const db = getFirestore();

setGlobalOptions({ maxInstances: 5, region: "us-central1" });

const cleanText = (value, maxLength = 200) =>
  typeof value === "string" ? value.trim().slice(0, maxLength) : "";

const hashTrackingCode = (value) =>
  crypto.createHash("sha256").update(value, "utf8").digest("hex");

const requireAdmin = (request) => {
  if (!request.auth || request.auth.token.admin !== true) {
    throw new HttpsError("permission-denied", "Management access is required.");
  }
};

const toIso = (value) =>
  value && typeof value.toDate === "function" ? value.toDate().toISOString() : null;

exports.submitApplication = onCall(
  { enforceAppCheck: true },
  async (request) => {
    const input = request.data || {};
    const application = {
      studentName: cleanText(input.studentName, 120),
      dob: cleanText(input.dob, 20),
      gender: cleanText(input.gender, 20),
      appliedCampus: cleanText(input.appliedCampus, 80),
      appliedClass: cleanText(input.appliedClass, 80),
      parentName: cleanText(input.parentName, 120),
      parentEmail: cleanText(input.parentEmail, 160).toLowerCase(),
      parentPhone: cleanText(input.parentPhone, 30),
      address: cleanText(input.address, 300),
    };

    const required = [
      "studentName", "dob", "gender", "appliedCampus", "appliedClass",
      "parentName", "parentEmail", "parentPhone",
    ];
    if (required.some((key) => !application[key])) {
      throw new HttpsError("invalid-argument", "Please complete all required application fields.");
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(application.parentEmail)) {
      throw new HttpsError("invalid-argument", "Enter a valid parent email address.");
    }
    if (application.parentPhone.replace(/\D/g, "").length < 7) {
      throw new HttpsError("invalid-argument", "Enter a valid parent phone number.");
    }

    const year = new Date().getFullYear();
    const trackingCode = crypto.randomBytes(32).toString("base64url");
    let ref;
    for (let attempt = 0; attempt < 3; attempt += 1) {
      const suffix = crypto.randomBytes(5).toString("hex").toUpperCase();
      const applicationId = `KNF-${year}-${suffix}`;
      const candidate = db.collection("applications").doc(applicationId);
      const existing = await candidate.get();
      if (!existing.exists) {
        ref = candidate;
        break;
      }
    }
    if (!ref) {
      throw new HttpsError("resource-exhausted", "Could not generate an application number. Please try again.");
    }

    await ref.create({
      ...application,
      applicationId: ref.id,
      status: "pending",
      trackingCodeHash: hashTrackingCode(trackingCode),
      createdAt: FieldValue.serverTimestamp(),
      submittedAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    });

    return {
      applicationId: ref.id,
      trackingCode,
      message: "Application submitted successfully. Keep your application ID and tracking code safe.",
    };
  }
);

exports.trackApplication = onCall(
  { enforceAppCheck: true },
  async (request) => {
    const applicationId = cleanText(request.data?.applicationId, 40).toUpperCase();
    const trackingCode = cleanText(request.data?.trackingCode, 120);
    if (!applicationId || trackingCode.length < 30) {
      throw new HttpsError("invalid-argument", "Enter your application ID and tracking code.");
    }

    const ref = db.collection("applications").doc(applicationId);
    const snapshot = await ref.get();
    const data = snapshot.data();
    const suppliedHash = hashTrackingCode(trackingCode);
    const storedHash = data?.trackingCodeHash;
    const valid = typeof storedHash === "string" &&
      storedHash.length === suppliedHash.length &&
      crypto.timingSafeEqual(Buffer.from(suppliedHash), Buffer.from(storedHash));

    if (!snapshot.exists || !valid) {
      throw new HttpsError("not-found", "We could not verify those tracking details.");
    }

    const messagesSnapshot = await ref.collection("messages")
      .orderBy("createdAt", "desc")
      .limit(10)
      .get();

    return {
      application: {
        applicationId: data.applicationId,
        studentName: data.studentName,
        appliedCampus: data.appliedCampus,
        appliedClass: data.appliedClass,
        status: data.status,
        createdAt: toIso(data.createdAt),
      },
      messages: messagesSnapshot.docs.map((messageDoc) => {
        const message = messageDoc.data();
        return {
          id: messageDoc.id,
          title: message.title,
          body: message.body,
          status: message.status,
          createdAt: toIso(message.createdAt),
        };
      }),
    };
  }
);

exports.listApplications = onCall(
  { enforceAppCheck: true },
  async (request) => {
    requireAdmin(request);
    const snapshot = await db.collection("applications").orderBy("createdAt", "desc").get();
    return {
      applications: snapshot.docs.map((document) => {
        const data = document.data();
        const { trackingCodeHash, ...safeData } = data;
        return {
          ...safeData,
          id: document.id,
          createdAt: toIso(data.createdAt),
          submittedAt: toIso(data.submittedAt),
          updatedAt: toIso(data.updatedAt),
        };
      }),
    };
  }
);

exports.updateApplicationStatus = onCall(
  { enforceAppCheck: true },
  async (request) => {
    requireAdmin(request);
    const applicationId = cleanText(request.data?.applicationId, 40).toUpperCase();
    const status = cleanText(request.data?.status, 20).toLowerCase();
    if (!applicationId || !["pending", "approved", "rejected"].includes(status)) {
      throw new HttpsError("invalid-argument", "A valid application ID and status are required.");
    }

    const ref = db.collection("applications").doc(applicationId);
    const snapshot = await ref.get();
    if (!snapshot.exists) {
      throw new HttpsError("not-found", "Application not found.");
    }
    await ref.update({
      status,
      updatedAt: FieldValue.serverTimestamp(),
    });
    return { success: true, applicationId, status };
  }
);

exports.createStatusMessage = onDocumentUpdated(
  "applications/{applicationId}",
  async (event) => {
    const before = event.data?.before.data();
    const after = event.data?.after.data();
    if (!before || !after || before.status === after.status) return;
    if (!["approved", "rejected"].includes(after.status)) return;

    const approved = after.status === "approved";
    await db.collection("applications")
      .doc(event.params.applicationId)
      .collection("messages")
      .add({
        title: approved ? "Admission application approved" : "Admission application update",
        body: approved
          ? "Congratulations! Your child's admission application has been approved. Please contact the school for the next steps."
          : "Your child's admission application was not approved. Please contact the school for further information.",
        status: after.status,
        createdAt: FieldValue.serverTimestamp(),
      });
  }
);
