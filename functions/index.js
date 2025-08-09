
const functions = require("firebase-functions");
const admin = require("firebase-admin");
const paypal = require("@paypal/checkout-server-sdk");

admin.initializeApp();

// Configure PayPal client
const environment = new paypal.core.SandboxEnvironment(
  "AdPrczcDw7Pi_U-InZM8FqupTyyCEXQEdCGii3Jnkxg1wy_ijVqoCzmMsK-vAgNC5Bt3vRNPYPsPSYg4",
  "EKe-QazJLMrNC8KN_voT2IzC9FfolhelY58DCpq3mM_yEpxPgfSKg9ZjJ0DDftdy20mVwLIJZa1Qw6yp"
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

  const { uid, plan, expires, paymentId, payerId, amount } = data;

  if (context.auth.uid !== uid) {
    throw new functions.https.HttpsError("permission-denied", "You can only update your own subscription.");
  }

  if (!uid || !plan || !expires || !paymentId || !payerId || !amount) {
    throw new functions.https.HttpsError("invalid-argument", "Invalid request data. Missing required fields.");
  }

  // Optional: Verify payment with PayPal
  const request = new paypal.orders.OrdersGetRequest(paymentId);
  try {
    const order = await client.execute(request);
    // You can add more checks here, e.g., verify amount, currency, status
    if (order.result.status !== 'COMPLETED' && order.result.status !== 'APPROVED') {
       throw new functions.https.HttpsError("failed-precondition", "Payment not completed with PayPal.");
    }
  } catch (err) {
    console.error("PayPal verification failed:", err);
    throw new functions.https.HttpsError("internal", "Could not verify PayPal payment.");
  }


  await admin.firestore().collection("users").doc(uid).set({
    subscription: {
      plan,
      expires: admin.firestore.Timestamp.fromDate(new Date(expires)),
      paymentId: paymentId,
      status: 'active'
    },
    usage: {
      sessionCount: 0
    }
  }, { merge: true });

  // Log the payment to a separate collection
  await admin.firestore().collection("payments").add({
    userId: context.auth.uid,
    method: "paypal",
    amount: amount,
    plan: plan,
    paymentId: paymentId,
    timestamp: admin.firestore.FieldValue.serverTimestamp()
  });


  return { message: "User upgraded successfully." };
});


/**
 * Cloud Function: createPaypalCheckout
 * Description: Creates a PayPal checkout session and returns the approval URL.
 * Usage: Call from frontend with amount, success_url, and cancel_url.
 */
exports.createPaypalCheckout = functions.https.onCall(async (data, context) => {
  try {
    // Validate input
    if (!context.auth) {
      throw new functions.https.HttpsError("unauthenticated", "User must be signed in.");
    }
    if (!data.amount || !data.success_url || !data.cancel_url) {
      throw new functions.https.HttpsError("invalid-argument", "Missing required parameters.");
    }

    // Create PayPal order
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
    const approvalUrl = order.result.links.find(link => link.rel === "approve").href;

    // Optionally log to Firestore
    await admin.firestore().collection("payments").add({
      userId: context.auth.uid,
      method: "paypal",
      amount: data.amount,
      orderId: order.result.id,
      status: "pending",
      createdAt: admin.firestore.FieldValue.serverTimestamp()
    });

    return { url: approvalUrl };
  } catch (error) {
    console.error("PayPal Checkout Error:", error);
    throw new functions.https.HttpsError("internal", "Failed to create PayPal checkout.");
  }
});
