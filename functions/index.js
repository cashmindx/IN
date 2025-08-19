
import admin from 'firebase-admin';
import { onCall } from 'firebase-functions/v2/https';

// When deployed to Firebase, the Admin SDK is automatically initialized.
// For local development, you would use a service account key.
// See: https://firebase.google.com/docs/functions/local-emulator#set_up_admin_credentials_optional
admin.initializeApp();

// You can define your Cloud Functions here.
export const myFunction = onCall((request) => {
  const data = request.data;
  console.log('myFunction called with data:', data);

  // You can access authentication information if the user is logged in
  // const uid = request.auth.uid;

  // You can perform backend tasks here, like reading/writing to Firestore
  // using the admin SDK.

  return { result: `Hello from Firebase! You sent: "${data.text}"` };
});
