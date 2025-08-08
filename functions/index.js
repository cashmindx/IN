
const functions = require("firebase-functions");
const admin = require("firebase-admin");
admin.initializeApp();

exports.trackSession = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError("unauthenticated", "Sign in required.");
  }

  const userRef = admin.firestore().collection("users").doc(context.auth.uid);
  const userDoc = await userRef.get();

  if (!userDoc.exists) {
    throw new functions.https.HttpsError("not-found", "User not found.");
  }

  const usage = userDoc.data().usage || { sessionCount: 0 };
  const subscription = userDoc.data().subscription || { plan: "Free" };

  // Block if free plan limit reached
  if (subscription.plan !== "Pro" && usage.sessionCount >= 5) {
    throw new functions.https.HttpsError("permission-denied", "Free tier limit reached.");
  }

  // Increment session count
  await userRef.update({
    "usage.sessionCount": admin.firestore.FieldValue.increment(1),
  });

  return { message: "Session tracked successfully." };
});

// Handle PayPal payment webhook (after payment success)
exports.paypalPaymentSuccess = functions.https.onRequest(async (req, res) => {
  const { uid, plan, expires } = req.body;

  if (!uid || !plan) {
    return res.status(400).send("Invalid request");
  }

  await admin.firestore().collection("users").doc(uid).update({
    subscription: { plan, expires: admin.firestore.Timestamp.fromDate(new Date(expires)) },
    "usage.sessionCount": 0, // Reset usage on upgrade
  });

  return res.status(200).send("User upgraded to Pro");
});
