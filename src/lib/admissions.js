import { auth, db } from "../config/firebase";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  writeBatch,
} from "firebase/firestore";

const allowedStatuses = ["pending", "approved", "rejected"];
const cleanText = (value, maxLength = 200) =>
  typeof value === "string" ? value.trim().slice(0, maxLength) : "";

function randomHex(byteLength = 32) {
  const bytes = new Uint8Array(byteLength);
  globalThis.crypto.getRandomValues(bytes);
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

// New tracking codes are short, case-insensitive, and generated with browser crypto.
function randomTrackingCode(length = 8) {
  const alphabet = "0123456789abcdefghijklmnopqrstuvwxyz";
  const bytes = new Uint8Array(length);
  globalThis.crypto.getRandomValues(bytes);
  return Array.from(bytes, (byte) => alphabet[byte % alphabet.length]).join("");
}

function randomApplicationNumber(length = 8) {
  const bytes = new Uint8Array(length);
  globalThis.crypto.getRandomValues(bytes);
  return Array.from(bytes, (byte) => String(byte % 10)).join("");
}

async function createTrackingLookupId(applicationId, trackingCode) {
  const input = new TextEncoder().encode(
    `${applicationId}:${trackingCode.toLowerCase()}`
  );
  const digest = await globalThis.crypto.subtle.digest("SHA-256", input);
  return Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0")
  ).join("");
}

function toIso(value) {
  if (value && typeof value.toDate === "function") return value.toDate().toISOString();
  if (value instanceof Date) return value.toISOString();
  return typeof value === "string" ? value : null;
}

function toMillis(value) {
  if (value && typeof value.toMillis === "function") return value.toMillis();
  const parsed = value instanceof Date ? value.getTime() : Date.parse(value || "");
  return Number.isFinite(parsed) ? parsed : 0;
}

/**
 * Public parent submission for the Firebase Spark plan.
 * A short, easy-to-read ID and an 8-character private code are issued.
 * Both application and tracker records are committed atomically.
 */
export async function submitAdmissionApplication(input) {
  const application = {
    studentName: cleanText(input?.studentName, 120),
    dob: cleanText(input?.dob, 20),
    gender: cleanText(input?.gender, 20),
    appliedCampus: cleanText(input?.appliedCampus, 80),
    appliedClass: cleanText(input?.appliedClass, 80),
    parentName: cleanText(input?.parentName, 120),
    parentEmail: cleanText(input?.parentEmail, 160).toLowerCase(),
    parentPhone: cleanText(input?.parentPhone, 30),
    address: cleanText(input?.address, 300),
  };

  const required = [
    "studentName", "dob", "gender", "appliedCampus",
    "appliedClass", "parentName", "parentEmail", "parentPhone",
  ];

  if (required.some((field) => !application[field])) {
    throw new Error("Please complete all required application fields.");
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(application.parentEmail)) {
    throw new Error("Enter a valid parent email address.");
  }
  if (application.parentPhone.replace(/\D/g, "").length < 7) {
    throw new Error("Enter a valid parent phone number.");
  }

  const year = new Date().getFullYear();
  const applicationId = `KNF-${year}-${randomApplicationNumber(8)}`;
  const trackingCode = randomTrackingCode(8);
  const trackingLookupId = await createTrackingLookupId(applicationId, trackingCode);

  const createdAt = serverTimestamp();
  const applicationRef = doc(db, "applications", applicationId);
  const trackerRef = doc(db, "applicationTrackers", trackingLookupId);

  const applicationRecord = {
    ...application,
    applicationId,
    trackingLookupId,
    status: "pending",
    createdAt,
    submittedAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const trackerRecord = {
    applicationId,
    studentName: application.studentName,
    appliedCampus: application.appliedCampus,
    appliedClass: application.appliedClass,
    status: "pending",
    createdAt,
    updatedAt: serverTimestamp(),
    messages: [],
  };

  const batch = writeBatch(db);
  batch.set(applicationRef, applicationRecord);
  batch.set(trackerRef, trackerRecord);
  await batch.commit();

  return { applicationId, trackingCode };
}

/**
 * Accept both new short credentials and older long credentials already issued.
 */
export async function trackAdmissionApplication(applicationId, trackingCode) {
  const cleanId = cleanText(applicationId, 40).toUpperCase();
  const cleanCode = cleanText(trackingCode, 100).toLowerCase();
  const validNewId = /^KNF-[0-9]{4}-[0-9]{8}$/.test(cleanId);
  const validLegacyId = /^KNF-[0-9]{4}-[A-F0-9]{16}$/.test(cleanId);
  const validNewCode = /^[a-z0-9]{8}$/.test(cleanCode);
  const validLegacyCode = /^[a-f0-9]{64}$/.test(cleanCode);

  if (!(validNewId || validLegacyId) || !(validNewCode || validLegacyCode)) {
    throw new Error("Enter the application ID and private tracking code provided by the school.");
  }

  const trackingLookupId = await createTrackingLookupId(cleanId, cleanCode);
  const trackerSnapshot = await getDoc(doc(db, "applicationTrackers", trackingLookupId));

  if (!trackerSnapshot.exists()) {
    throw new Error("We could not verify those tracking details. Check the ID and private code.");
  }

  const data = trackerSnapshot.data();
  if (data.applicationId !== cleanId) {
    throw new Error("We could not verify those tracking details. Check the ID and private code.");
  }

  const messages = Array.isArray(data.messages) ? [...data.messages] : [];
  messages.sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt));

  return {
    application: {
      applicationId: data.applicationId,
      studentName: data.studentName,
      appliedCampus: data.appliedCampus,
      appliedClass: data.appliedClass,
      status: data.status,
      createdAt: toIso(data.createdAt),
    },
    messages: messages.map((message) => ({
      ...message,
      createdAt: toIso(message.createdAt),
    })),
  };
}

/** Rotate a parent's private tracking code; the application ID remains unchanged. */
export async function resetAdmissionTrackingCredentials(applicationId) {
  const currentUser = auth.currentUser;
  if (!currentUser) throw new Error("Please sign in to the management account again.");
  const token = await currentUser.getIdTokenResult(true);
  if (token.claims.admin !== true) throw new Error("Management access is required.");
  const cleanId = cleanText(applicationId, 40).toUpperCase();
  const applicationRef = doc(db, "applications", cleanId);
  const applicationSnapshot = await getDoc(applicationRef);
  if (!applicationSnapshot.exists()) throw new Error("Application not found.");
  const application = applicationSnapshot.data();
  const oldLookupId = application.trackingLookupId;
  if (typeof oldLookupId !== "string" || !/^[a-f0-9]{64}$/.test(oldLookupId)) {
    throw new Error("This application does not have a resettable tracking record.");
  }
  const oldTrackerRef = doc(db, "applicationTrackers", oldLookupId);
  const oldTrackerSnapshot = await getDoc(oldTrackerRef);
  if (!oldTrackerSnapshot.exists()) throw new Error("The existing tracking record could not be found.");
  const trackingCode = randomTrackingCode(8);
  const newLookupId = await createTrackingLookupId(cleanId, trackingCode);
  const newTrackerRef = doc(db, "applicationTrackers", newLookupId);
  const updatedAt = serverTimestamp();
  const tracker = oldTrackerSnapshot.data();
  const batch = writeBatch(db);
  batch.delete(oldTrackerRef);
  batch.set(newTrackerRef, {
    applicationId: cleanId,
    studentName: tracker.studentName || application.studentName || "",
    appliedCampus: tracker.appliedCampus || application.appliedCampus || "",
    appliedClass: tracker.appliedClass || application.appliedClass || "",
    status: tracker.status || application.status || "pending",
    createdAt: tracker.createdAt || updatedAt,
    updatedAt,
    messages: Array.isArray(tracker.messages) ? tracker.messages : [],
  });
  batch.update(applicationRef, { trackingLookupId: newLookupId, updatedAt });
  await batch.commit();
  return { applicationId: cleanId, trackingCode };
}

/** Only Firebase users carrying the admin custom claim can list private records. */
export async function fetchAdmissionApplications() {
  const currentUser = auth.currentUser;
  if (!currentUser) {
    throw new Error("Your management session has expired. Please sign in again.");
  }

  // Refresh the Firebase ID token so recently assigned admin claims are recognised.
  const token = await currentUser.getIdTokenResult(true);
  if (token.claims.admin !== true) {
    throw new Error("This account does not currently have management access. Please sign out and contact the school administrator.");
  }

  const snapshot = await getDocs(collection(db, "applications"));
  const applications = snapshot.docs.map((document) => {
    const data = document.data();
    const safeData = { ...data };
    delete safeData.trackingCodeHash;

    return {
      ...safeData,
      id: document.id,
      createdAt: toIso(data.createdAt),
      submittedAt: toIso(data.submittedAt),
      updatedAt: toIso(data.updatedAt),
    };
  });

  applications.sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt));
  return applications;
}

/** Admin-only status update; Firestore rules independently enforce the claim. */
export async function changeAdmissionStatus(applicationId, nextStatus) {
  if (!allowedStatuses.includes(nextStatus)) {
    throw new Error("Select a valid application status.");
  }

  const currentUser = auth.currentUser;
  if (!currentUser) throw new Error("Please sign in to the management account again.");

  const token = await currentUser.getIdTokenResult();
  if (token.claims.admin !== true) throw new Error("Management access is required.");

  const cleanId = cleanText(applicationId, 40).toUpperCase();
  const applicationRef = doc(db, "applications", cleanId);
  const applicationSnapshot = await getDoc(applicationRef);
  if (!applicationSnapshot.exists()) throw new Error("Application not found.");

  const application = applicationSnapshot.data();
  if (application.status === nextStatus) return;

  const updatedAt = serverTimestamp();
  const batch = writeBatch(db);
  batch.update(applicationRef, { status: nextStatus, updatedAt });

  if (typeof application.trackingLookupId === "string") {
    const trackerRef = doc(db, "applicationTrackers", application.trackingLookupId);
    const trackerSnapshot = await getDoc(trackerRef);

    if (trackerSnapshot.exists()) {
      const tracker = trackerSnapshot.data();
      const updates = { status: nextStatus, updatedAt };

      if (nextStatus === "approved" || nextStatus === "rejected") {
        const approved = nextStatus === "approved";
        const message = {
          id: randomHex(8),
          title: approved ? "Admission application approved" : "Admission application update",
          body: approved
            ? "Congratulations! Your child's admission application has been approved. Please contact the school for the next steps."
            : "Your child's admission application was not approved. Please contact the school for further information.",
          status: nextStatus,
          createdAt: new Date().toISOString(),
        };
        updates.messages = [
          ...(Array.isArray(tracker.messages) ? tracker.messages : []),
          message,
        ].slice(-20);
      }

      batch.update(trackerRef, updates);
    }
  }

  await batch.commit();
}
