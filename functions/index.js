
const functions = require("firebase-functions");
const admin = require("firebase-admin");
const paypal = require("@paypal/checkout-server-sdk");

require('dotenv').config();

admin.initializeApp();

const environment = new paypal.core.SandboxEnvironment(
    process.env.PAYPAL_CLIENT_ID,
    process.env.PAYPAL_CLIENT_SECRET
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


exports.createPaypalCheckout = functions.https.onCall(async (data, context) => {
    if (!context.auth) {
        throw new functions.https.HttpsError('unauthenticated', 'You must be logged in to make a purchase.');
    }

    const { planName, price } = data;

    if (!planName || !price) {
        throw new functions.https.HttpsError('invalid-argument', 'The function must be called with "planName" and "price" arguments.');
    }

    const request = new paypal.orders.OrdersCreateRequest();
    request.prefer("return=representation");
    request.requestBody({
        intent: 'CAPTURE',
        purchase_units: [{
            amount: {
                currency_code: 'USD',
                value: parseFloat(price).toFixed(2), // Ensure price is a string with 2 decimal places, but it's parsed from a float
            },
            description: `InFlowCash - ${planName}`,
            custom_id: context.auth.uid,
        }],
        application_context: {
            return_url: `${context.rawRequest.headers.origin}/payment-success`,
            cancel_url: `${context.rawRequest.headers.origin}/#pricing`,
            brand_name: 'InFlowCash',
            user_action: 'PAY_NOW',
        },
    });

    try {
        const order = await client.execute(request);
        return { orderID: order.result.id };
    } catch (err) {
        console.error(err);
        throw new functions.https.HttpsError('internal', 'Failed to create PayPal order.');
    }
});

exports.paypalPaymentSuccess = functions.https.onCall(async (data, context) => {
    if (!context.auth) {
        throw new functions.https.HttpsError('unauthenticated', 'You must be logged in.');
    }

    const { orderID, planName } = data;
    if (!orderID || !planName) {
        throw new functions.https.HttpsError('invalid-argument', 'The function must be called with "orderID" and "planName".');
    }

    const request = new paypal.orders.OrdersCaptureRequest(orderID);
    request.requestBody({});

    try {
        const capture = await client.execute(request);
        const userRef = admin.firestore().collection('users').doc(context.auth.uid);
        
        await userRef.set({
            subscription: {
                plan: planName,
                status: 'active',
                orderId: orderID,
                purchaseDate: admin.firestore.FieldValue.serverTimestamp(),
            },
        }, { merge: true });

        return { success: true, message: "Payment successful and subscription updated." };

    } catch (err) {
        console.error('Error capturing payment:', err.message);
        throw new functions.https.HttpsError('internal', 'Failed to capture payment.');
    }
});
