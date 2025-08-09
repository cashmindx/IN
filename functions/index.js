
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
  // This function is now open, but does nothing without a user.
  // Kept for potential future use or can be removed.
  return { message: "Session tracking is disabled for anonymous users." };
});


exports.createPaypalCheckout = functions.https.onCall(async (data, context) => {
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
                value: parseFloat(price).toFixed(2),
            },
            description: `InFlowCash - ${planName}`,
            // custom_id can be used for anonymous tracking if needed, e.g., session ID.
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
    const { orderID, planName } = data;
    if (!orderID || !planName) {
        throw new functions.https.HttpsError('invalid-argument', 'The function must be called with "orderID" and "planName".');
    }

    const request = new paypal.orders.OrdersCaptureRequest(orderID);
    request.requestBody({});

    try {
        const capture = await client.execute(request);
        
        // Since there's no logged-in user, we can log the purchase
        // in a separate collection for administrative purposes.
        const purchasesRef = admin.firestore().collection('purchases').doc(orderID);
        await purchasesRef.set({
            plan: planName,
            status: 'active',
            orderId: orderID,
            purchaseDate: admin.firestore.FieldValue.serverTimestamp(),
            captureDetails: capture.result,
        });

        return { success: true, message: "Payment successful and recorded." };

    } catch (err) {
        console.error('Error capturing payment:', err.message);
        throw new functions.https.HttpsError('internal', 'Failed to capture payment.');
    }
});
