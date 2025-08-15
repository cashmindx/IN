
const admin = require("firebase-admin");
const functions = require("firebase-functions");

// The service account key is expected to be in the same directory.
// Make sure you have downloaded your serviceAccountKey.json from the Firebase console
// and placed it inside the 'functions' folder.
try {
  const serviceAccount = require("./serviceAccountKey.json");

  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });

  console.log("Firebase Admin SDK initialized successfully.");

} catch (error) {
  console.error("Failed to initialize Firebase Admin SDK:", error);
  console.error("Please ensure that 'serviceAccountKey.json' exists in the 'functions' directory and is valid.");
}

// You can define your Cloud Functions here.
// For example:
// exports.myFunction = functions.https.onCall((data, context) => {
//   // ...
//   return { result: `Hello from Firebase!` };
// });
