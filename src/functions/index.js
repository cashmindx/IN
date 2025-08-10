
const functions = require("firebase-functions");
const admin = require("firebase-admin");
const paypal = require("@paypal/checkout-server-sdk");

// Use dotenv to load environment variables from a .env file
require('dotenv').config();

admin.initializeApp();

// Creating an environment
const clientId = process.env.PAYPAL_CLIENT_ID || "AdPrczcDw7Pi_U-InZM8FqupTyyCEXQEdCGii3Jnkxg1wy_ijVqoCzmMsK-vAgNC5Bt3vRNPYPsPSYg4";
const clientSecret = process.env.PAYPAL_CLIENT_SECRET || "EKe-QazJLMrNC8KN_voT2IzC9FfolhelY58DCpq3mM_yEpxPgfSKg9ZjJ0DDftdy20mVwLIJZa1Qw6yp";

// This will be true if the functions are deployed with paypal config set
const isProduction = !!functions.config().paypal;
const environment = isProduction 
    ? new paypal.core.LiveEnvironment(functions.config().paypal.client_id, functions.config().paypal.client_secret)
    : new paypal.core.SandboxEnvironment(clientId, clientSecret);
const client = new paypal.core.PayPalHttpClient(environment);


exports.createOrder = functions.https.onCall(async (data, context) => {
    const { planName, price, paymentSource } = data;

    if (!planName || !price) {
        throw new functions.https.HttpsError('invalid-argument', 'The function must be called with "planName" and "price" arguments.');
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
            return_url: `${context.rawRequest.headers.origin}/payment-success`,
            cancel_url: `${context.rawRequest.headers.origin}/#pricing`,
            brand_name: 'InFlowCash',
            user_action: 'PAY_NOW',
            shipping_preference: 'NO_SHIPPING',
        },
    };
    
    // Conditionally add payment_source if it exists.
    // This allows PayPal to optimize the checkout experience.
    if (paymentSource) {
        requestBody.payment_source = {
            [paymentSource]: {}
        };
    }


    request.requestBody(requestBody);

    try {
        const order = await client.execute(request);
        return { orderID: order.result.id };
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
    if (!orderID) {
        throw new functions.https.HttpsError('invalid-argument', 'The function must be called with "orderID".');
    }

    const request = new paypal.orders.OrdersCaptureRequest(orderID);
    request.requestBody({});

    try {
        const capture = await client.execute(request);
        const captureDetails = capture.result;
        
        const finalPlanName = planName || 'Unknown Plan';

        // Ensure purchase unit and payments details exist
        const amount = captureDetails.purchase_units?.[0]?.payments?.captures?.[0]?.amount;
        const payer = captureDetails.payer;
        
        let paymentMethod = 'N/A';
        let cardLast4 = null;
        let cardBrand = null;

        if (captureDetails.payment_source) {
            const paymentSourceKey = Object.keys(captureDetails.payment_source)[0];
            if (paymentSourceKey) {
                const paymentSourceDetails = captureDetails.payment_source[paymentSourceKey];
                paymentMethod = paymentSourceKey.charAt(0).toUpperCase() + paymentSourceKey.slice(1);

                if (paymentSourceKey === 'card' && paymentSourceDetails) {
                    cardLast4 = paymentSourceDetails.last_digits;
                    cardBrand = paymentSourceDetails.brand;
                }
            }
        }


        const purchaseData = {
            plan: finalPlanName,
            status: captureDetails.status,
            orderId: orderID,
            purchaseDate: admin.firestore.FieldValue.serverTimestamp(),
            amount: amount ? `${amount.value} ${amount.currency_code}` : 'N/A',
            payerEmail: payer?.email_address,
            payerName: payer ? `${payer.name?.given_name} ${payer.name?.surname}` : 'N/A',
            paymentMethod: paymentMethod,
            cardLast4: cardLast4,
            cardBrand: cardBrand,
            fullDetails: captureDetails,
        };
        
        const purchasesRef = admin.firestore().collection('purchases').doc(orderID);
        await purchasesRef.set(purchaseData);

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

    