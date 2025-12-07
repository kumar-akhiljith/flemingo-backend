// config/firebase.js
const admin = require('firebase-admin');
require('dotenv').config();

/**
 * Scalable approach: Use environment variables to locate the credentials.
 * This allows you to use different keys for staging and production 
 * without changing a single line of code.
 */
const serviceAccount = require(process.env.GOOGLE_APPLICATION_CREDENTIALS);

if (!admin.apps.length) {
    try {
        admin.initializeApp({
            credential: admin.credential.cert(serviceAccount),
        });
        console.log('✅ Firebase Admin SDK initialized');
    } catch (error) {
        console.error('❌ Firebase Admin init error:', error.stack);
    }
}

module.exports = admin;