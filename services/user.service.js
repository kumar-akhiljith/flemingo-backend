const jwt = require('jsonwebtoken');

async function findOrCreateUserInYourDB(firebaseUID, email, name) {
    // 1. Query your database by firebaseUID or email.
    // 2. If user exists, return user record.
    // 3. If not, create a new record.
    
    console.log(`[DB] Finding/Creating user: ${email}`);
    // MOCKING a successful DB return:
    return { 
        id: 1, 
        uid: firebaseUID, 
        email: email, 
        name: name, 
        role: 'user' 
    };
}

const UserService = {
    async authenticateWithFirebase(decodedToken) {
        const { uid: firebaseUID, email, name } = decodedToken;

        const user = await findOrCreateUserInYourDB(firebaseUID, email, name);

        //  Generate the custom JWT for the client
        const customPayload = {
            id: user.id, 
            uid: firebaseUID,
            role: user.role
        };
        const customJWT = jwt.sign(
            customPayload, 
            process.env.JWT_SECRET, 
            { expiresIn: '7d' }
        );

        return {
            token: customJWT,
            user: { id: user.id, name: user.name, email: user.email },
        };
    }
};

module.exports = UserService;