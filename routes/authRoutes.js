const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Rotas para as páginas de formulário
router.get('/login', authController.getLoginPage);
router.get('/register', authController.getRegisterPage);

// Rotas para processar os formulários
router.post('/login', authController.loginUser);
router.post('/register', authController.registerUser);
router.get('/logout', authController.logoutUser);

module.exports = router;