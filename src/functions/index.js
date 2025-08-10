
const functions = require("firebase-functions");
const admin = require("firebase-admin");
const express = require("express");
const cors = require("cors");
const paypal = require("@paypal/checkout-server-sdk");

// Initialize Firebase Admin
if (admin.apps.length === 0) {
  admin.initializeApp();
}

// --- PayPal Configuration ---
// Using the provided Sandbox credentials.
// In production, these should be stored securely in environment variables.
const clientId = "AdPrczcDw7Pi_U-InZM8FqupTyyCEXQEdCGii3Jnkxg1wy_ijVqoCzmMsK-vAgNC5Bt3vRNPYPsPSYg4";
const clientSecret = "EKe-QazJLMrNC8KN_voT2IzC9FfolhelY58DCpq3mM_yEpxPgfSKg9ZjJ0DDftdy20mVwLIJZa1Qw6yp";

const environment = new paypal.core.SandboxEnvironment(clientId, clientSecret);
const client = new paypal.core.PayPalHttpClient(environment);

// --- Express App Setup ---
const app = express();
// Use CORS middleware to allow requests from your web app's origin.
app.use(cors({ origin: true })); 
app.use(express.json());

/**
 * Endpoint to create a PayPal order.
 * This is called by the frontend when the PayPal buttons are rendered.
 */
app.post('/createOrder', async (req, res) => {
    const { planName, price } = req.body;

    if (!planName || !price) {
        functions.logger.error("Missing planName or price in request body");
        return res.status(400).json({ error: 'Plan name and price are required.' });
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
        }],
        application_context: {
            brand_name: 'InFlowCash',
            user_action: 'PAY_NOW',
            shipping_preference: 'NO_SHIPPING',
        },
    });

    try {
        const order = await client.execute(request);
        functions.logger.info(`Order created successfully: ${order.result.id}`);
        res.status(200).json({ orderID: order.result.id });
    } catch (err) {
        functions.logger.error('Error creating PayPal order:', err.response ? err.response.data : err.message);
        const errorDetails = err.response ? err.response.data.details : [{ issue: err.message }];
        res.status(500).json({ error: 'Failed to create PayPal order.', details: errorDetails });
    }
});

/**
 * Endpoint to capture the payment for a PayPal order.
 * This is called by the frontend after the user approves the payment.
 */
app.post('/captureOrder', async (req, res) => {
    const { orderID, planName } = req.body;
    if (!orderID || !planName) {
        functions.logger.error("Missing orderID or planName in capture request");
        return res.status(400).json({ error: 'Order ID and plan name are required.' });
    }

    const request = new paypal.orders.OrdersCaptureRequest(orderID);
    request.requestBody({});

    try {
        const capture = await client.execute(request);
        const captureDetails = capture.result;
        
        functions.logger.info(`Payment captured for order: ${orderID}`);

        const amount = captureDetails.purchase_units?.[0]?.payments?.captures?.[0]?.amount;
        const payer = captureDetails.payer;
        
        // --- Extract Payment Method Details ---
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
                if (paymentSourceKey === 'paypal' && paymentSourceDetails) {
                    paymentMethod = 'PayPal';
                }
            }
        }

        // --- Save to Firestore ---
        const purchaseData = {
            plan: planName,
            status: captureDetails.status,
            orderId: orderID,
            purchaseDate: admin.firestore.FieldValue.serverTimestamp(),
            amount: amount ? `${amount.value} ${amount.currency_code}` : 'N/A',
            payerEmail: payer?.email_address,
            payerName: payer ? `${payer.name?.given_name} ${payer.name?.surname}` : 'N/A',
            paymentMethod: paymentMethod,
            cardLast4: cardLast4,
            cardBrand: cardBrand,
            fullDetails: captureDetails, // Store the full response for auditing
        };
        
        const purchasesRef = admin.firestore().collection('purchases').doc(orderID);
        await purchasesRef.set(purchaseData);

        functions.logger.info(`Purchase ${orderID} saved to Firestore.`);

        res.status(200).json({ success: true, message: "Payment successful and recorded.", captureDetails: purchaseData });

    } catch (err) {
        functions.logger.error(`Error capturing payment for ${orderID}:`, err.response ? err.response.data : err.message);
        
        if (err.statusCode === 422) { // Unprocessable Entity
            const errorDetail = err.result && err.result.details && err.result.details[0];
            if (errorDetail && errorDetail.issue === 'INSTRUMENT_DECLINED') {
                return res.status(422).json({ error: 'Your payment method was declined. Please try again or use a different one.'});
            }
        }
        
        const errorMessage = err.response?.data?.details?.[0]?.description || 'Failed to capture payment. Please contact support.';
        return res.status(err.statusCode || 500).json({ error: errorMessage });
    }
});


// Export the Express app as a single Firebase Function
exports.paypal = functions.https.onRequest(app);
