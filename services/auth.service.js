const admin = require('../config/firebase');
const jwt = require('jsonwebtoken');
const User = require('../models/user.model');

const AuthService = {
    async verifyAndExchangeToken(idToken) {
        const decodedToken = await admin.auth().verifyIdToken(idToken);
        const { uid, email, name, picture } = decodedToken;

        const user = await User.findOrCreate({
            firebaseUid: uid,
            email,
            name,
            avatar: picture
        });

        const flemingoToken = jwt.sign(
            { id: user.id, role: user.role }, 
            process.env.JWT_SECRET, 
            { expiresIn: '7d' }
        );

        return { token: flemingoToken, user };
    },
    async verifyFirebaseToken(idToken) {
        try {
            // Verify token locally using the public keys retrieved by Admin SDK
            const decodedToken = await admin.auth().verifyIdToken(idToken);
            return decodedToken;
        } catch (error) {
            throw new Error('Invalid Firebase Token');
        }
    }
};

module.exports = AuthService;