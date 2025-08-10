
const functions = require("firebase-functions");
const admin = require("firebase-admin");
const paypal = require("@paypal/checkout-server-sdk");

// Use dotenv to load environment variables from a .env file
require('dotenv').config();

admin.initializeApp();

// Creating an environment
const clientId = process.env.PAYPAL_CLIENT_ID || "AdPrczcDw7Pi_U-InZM8FqupTyyCEXQEdCGii3Jnkxg1wy_ijVqoCzmMsK-vAgNC5Bt3vRNPYPsPSYg4";
const clientSecret = process.env.PAYPAL_CLIENT_SECRET || "EKe-QazJLMrNC8KN_voT2IzC9FfolhelY58DCpq3mM_yEpxPgfSKg9ZjJ0DDftdy20mVwLIJZa1Qw6yp";

const environment = new paypal.core.SandboxEnvironment(clientId, clientSecret);
const client = new paypal.core.PayPalHttpClient(environment);


exports.createOrder = functions.https.onCall(async (data, context) => {
    const { planName, price, paymentSource, success_url, cancel_url } = data;

    if (!planName || !price || !paymentSource) {
        throw new functions.https.HttpsError('invalid-argument', 'The function must be called with "planName", "price", and "paymentSource" arguments.');
    }

    const request = new paypal.orders.OrdersCreateRequest();
    request.prefer("return=representation");

    const requestBody = {
        intent: 'CAPTURE',
        purchase_units: [{
            amount: {
                currency_code: 'USD',
                value: parseFloat(price).toFixed(2),
            },
            description: `InFlowCash - ${planName}`,
        }],
        application_context: {
            return_url: success_url,
            cancel_url: cancel_url,
            brand_name: 'InFlowCash',
            user_action: 'PAY_NOW',
            shipping_preference: 'NO_SHIPPING',
        },
        payment_source: {
            [paymentSource]: {}
        }
    };

    request.requestBody(requestBody);

    try {
        const order = await client.execute(request);
        
        // Find the approval URL for redirect flow
        const approvalUrl = order.result.links.find(link => link.rel === "approve")?.href;

        // Store pending payment
        await admin.firestore().collection('purchases').doc(order.result.id).set({
            plan: planName,
            status: 'PENDING',
            orderId: order.result.id,
            createTime: order.result.create_time,
            userId: context.auth ? context.auth.uid : null, // Store user ID if authenticated
        });

        return { orderID: order.result.id, approvalUrl };

    } catch (err) {
        console.error('Error creating PayPal order:', err.message);
        if (err.statusCode && err.result) {
             console.error('PayPal Error Details:', JSON.stringify(err.result, null, 2));
             const errorDetail = err.result.details && err.result.details[0];
             const errorMessage = errorDetail ? `${errorDetail.issue}: ${errorDetail.description}` : 'Failed to create PayPal order.';
             throw new functions.https.HttpsError('internal', errorMessage);
        }
        throw new functions.https.HttpsError('internal', 'Failed to create PayPal order.');
    }
});

exports.captureOrder = functions.https.onCall(async (data, context) => {
    const { orderID, planName } = data;
    if (!orderID || !planName) {
        throw new functions.https.HttpsError('invalid-argument', 'The function must be called with "orderID" and "planName".');
    }

    const request = new paypal.orders.OrdersCaptureRequest(orderID);
    request.requestBody({});

    try {
        const capture = await client.execute(request);
        const captureDetails = capture.result;
        
        const amount = captureDetails.purchase_units?.[0]?.payments?.captures?.[0]?.amount;
        const payer = captureDetails.payer;
        const paymentSource = Object.keys(captureDetails.payment_source)[0];
        const paymentSourceDetails = captureDetails.payment_source[paymentSource];


        const purchaseData = {
            plan: planName,
            status: captureDetails.status, // Should be 'COMPLETED'
            orderId: orderID,
            purchaseDate: admin.firestore.FieldValue.serverTimestamp(),
            amount: amount ? `${amount.value} ${amount.currency_code}` : 'N/A',
            payerEmail: payer?.email_address,
            payerName: payer ? `${payer.name?.given_name} ${payer.name?.surname}` : 'N/A',
            paymentMethod: paymentSource,
            cardLast4: paymentSource === 'card' ? paymentSourceDetails?.last_digits : null,
            cardBrand: paymentSource === 'card' ? paymentSourceDetails?.brand : null,
            fullDetails: captureDetails,
        };
        
        const purchasesRef = admin.firestore().collection('purchases').doc(orderID);
        await purchasesRef.update(purchaseData);

        return { success: true, message: "Payment successful and recorded.", captureDetails: purchaseData };

    } catch (err) {
        console.error('Error capturing payment:', err.message);
        
        if (err.statusCode === 422) { // Unprocessable Entity
            const errorDetail = err.result && err.result.details && err.result.details[0];
            if (errorDetail && errorDetail.issue === 'INSTRUMENT_DECLINED') {
                throw new functions.https.HttpsError('failed-precondition', 'Your card was declined. Please try a different payment method.');
            }
             const errorMessage = errorDetail ? `${errorDetail.issue}: ${errorDetail.description}` : 'Failed to capture payment.';
             throw new functions.https.HttpsError('internal', errorMessage);
        }
        throw new functions.https.HttpsError('internal', 'Failed to capture payment. Please contact support.');
    }
});
