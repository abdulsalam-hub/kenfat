const { initializeApp, applicationDefault } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");

const projectId = "kenfat-schools";
const emails = [...new Set(process.argv.slice(2).map((email) => email.trim().toLowerCase()).filter(Boolean))];

if (emails.length < 1 || emails.length > 4) {
  console.error("Usage: node scripts/set-admin-claim.js admin1@example.com [admin2@example.com] [admin3@example.com] [admin4@example.com]");
  console.error("Supply 1 to 4 existing Firebase Authentication email accounts.");
  process.exit(1);
}

if (emails.some((email) => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
  console.error("One or more email addresses are invalid.");
  process.exit(1);
}

initializeApp({
  credential: applicationDefault(),
  projectId,
});

async function main() {
  const auth = getAuth();
  const users = [];

  for (const email of emails) {
    const user = await auth.getUserByEmail(email);
    if (user.disabled) {
      throw new Error(`The account ${email} is disabled. Enable it before granting management access.`);
    }
    users.push(user);
  }

  for (const user of users) {
    await auth.setCustomUserClaims(user.uid, {
      ...(user.customClaims || {}),
      admin: true,
    });
    console.log(`Management access granted: ${user.email}`);
  }

  console.log(`Done. ${users.length} separate account(s) now have management access in ${projectId}.`);
  console.log("Each manager must sign out and sign in again before opening the dashboard.");
}

main().catch((error) => {
  console.error("Could not assign management access:", error.message);
  process.exitCode = 1;
});
