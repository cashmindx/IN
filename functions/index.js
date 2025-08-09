
const functions = require("firebase-functions");
const admin = require("firebase-admin");
const paypal = require("@paypal/checkout-server-sdk");

admin.initializeApp();

// Configure PayPal client
const environment = new paypal.core.SandboxEnvironment(
  functions.config().paypal.api_key,
  functions.config().paypal.secret_key
);
const client = new paypal.core.PayPalHttpClient(environment);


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

// Handle PayPal payment (callable function from client)
exports.paypalPaymentSuccess = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError("unauthenticated", "Sign in required.");
  }

  const { uid, plan, expires, subscriptionId } = data;

  if (context.auth.uid !== uid) {
    throw new functions.https.HttpsError("permission-denied", "You can only update your own subscription.");
  }

  if (!uid || !plan || !expires || !subscriptionId) {
    throw new functions.https.HttpsError("invalid-argument", "Invalid request data.");
  }

  await admin.firestore().collection("users").doc(uid).set({
    subscription: {
      plan,
      expires: admin.firestore.Timestamp.fromDate(new Date(expires)),
      subscriptionId,
      status: 'active'
    },
    usage: {
      sessionCount: 0
    }
  }, { merge: true });

  return { message: "User upgraded to Pro successfully." };
});


exports.createPaypalCheckout = functions.https.onCall(async (data, context) => {
  const request = new paypal.orders.OrdersCreateRequest();
  request.requestBody({
    intent: "CAPTURE",
    purchase_units: [{
      amount: {
        currency_code: "USD",
        value: data.amount
      }
    }],
    application_context: {
      return_url: data.success_url,
      cancel_url: data.cancel_url
    }
  });

  const order = await client.execute(request);
  return { url: order.result.links.find(link => link.rel === "approve").href };
});
