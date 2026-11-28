const { initializeApp, applicationDefault } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");

const email = process.argv[2];
if (!email) {
  console.error("Usage: node functions/scripts/set-admin-claim.js admin@example.com");
  process.exit(1);
}

initializeApp({
  credential: applicationDefault(),
  projectId: "kenfat-schools",
});

async function main() {
  const user = await getAuth().getUserByEmail(email);
  const existingClaims = user.customClaims || {};
  await getAuth().setCustomUserClaims(user.uid, {
    ...existingClaims,
    admin: true,
  });
  console.log(`Admin claim assigned to ${email} (UID: ${user.uid}).`);
  console.log("The user must sign out and sign in again to refresh the ID token.");
}

main().catch((error) => {
  console.error("Could not assign admin claim:", error.message);
  process.exitCode = 1;
});
