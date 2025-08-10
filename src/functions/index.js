
const functions = require("firebase-functions");
const admin = require("firebase-admin");
const express = require("express");
const cors = require("cors");
const paypal = require("@paypal/checkout-server-sdk");

require('dotenv').config();
admin.initializeApp();

// Creating an environment
const clientId = process.env.PAYPAL_CLIENT_ID || "AdPrczcDw7Pi_U-InZM8FqupTyyCEXQEdCGii3Jnkxg1wy_ijVqoCzmMsK-vAgNC5Bt3vRNPYPsPSYg4";
const clientSecret = process.env.PAYPAL_CLIENT_SECRET || "EKe-QazJLMrNC8KN_voT2IzC9FfolhelY58DCpq3mM_yEpxPgfSKg9ZjJ0DDftdy20mVwLIJZa1Qw6yp";

const environment = new paypal.core.SandboxEnvironment(clientId, clientSecret);
const client = new paypal.core.PayPalHttpClient(environment);

const app = express();
app.use(cors({ origin: true }));
app.use(express.json());

app.post('/createOrder', async (req, res) => {
    const { planName, price } = req.body;

    if (!planName || !price) {
        return res.status(400).json({ error: 'The function must be called with "planName" and "price" arguments.' });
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
        res.status(200).json({ orderID: order.result.id });
    } catch (err) {
        console.error('Error creating PayPal order:', err.message);
        const errorDetails = err.response ? err.response.data : { message: err.message };
        console.error('PayPal Error Details:', JSON.stringify(errorDetails.details, null, 2));
        const errorMessage = errorDetails.details?.[0]?.description || 'Failed to create PayPal order.';
        return res.status(500).json({ error: errorMessage });
    }
});


app.post('/captureOrder', async (req, res) => {
    const { orderID, planName } = req.body;
    if (!orderID) {
        return res.status(400).json({ error: 'The function must be called with "orderID".' });
    }

    const request = new paypal.orders.OrdersCaptureRequest(orderID);
    request.requestBody({});

    try {
        const capture = await client.execute(request);
        const captureDetails = capture.result;
        
        const finalPlanName = planName || 'Unknown Plan';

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
                 if (paymentSourceKey === 'paypal' && paymentSourceDetails) {
                    paymentMethod = 'PayPal';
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

        res.status(200).json({ success: true, message: "Payment successful and recorded.", captureDetails: purchaseData });

    } catch (err) {
        console.error('Error capturing payment:', err);
        const errorDetails = err.response ? err.response.data : { message: err.message };

        if (err.statusCode === 422 && errorDetails.details?.[0]?.issue === 'INSTRUMENT_DECLINED') {
            return res.status(422).json({ error: 'Your card was declined. Please try a different payment method.'});
        }
        
        const errorMessage = errorDetails.details?.[0]?.description || 'Failed to capture payment.';
        return res.status(err.statusCode || 500).json({ error: errorMessage });
    }
});


exports.paypal = functions.https.onRequest(app);
