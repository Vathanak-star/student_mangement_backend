const { Router } = require('express');
const { validateRegister, ValidateLogin, validateUpdateUser } = require('../middleware/userValidation');
const { register, login, user, validateToken, updateUser, deleteUser } = require('../controllers/authController');
const authenticateJWT = require('../middleware/authenticateJWT');
const router = Router();

router.post('/register', validateRegister, register);
router.post('/login', ValidateLogin, login);

router.get('/user',user);
router.patch('/user/:id', authenticateJWT, validateUpdateUser, updateUser);
router.put('/user/:id', authenticateJWT, validateUpdateUser, updateUser);
router.delete('/user/:id', authenticateJWT, deleteUser);
//Validate client side token
router.get('/token',authenticateJWT,validateToken);

module.exports = router;