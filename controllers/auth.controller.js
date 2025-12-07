const UserService = require('../services/user.service');

exports.loginGoogle = async (req, res) => {
  try {
    const { idToken } = req.body;
    const result = await UserService.authenticateWithFirebase(idToken);
    return res.status(200).json(result);
  } catch (error) {
    return res.status(401).json({ message: error.message });
  }
};