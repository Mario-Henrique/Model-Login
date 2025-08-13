const express = require('express');
const router = express.Router();
const protect = require('../middlewares/authMiddleware');

// Esta rota só será acessível se o middleware 'protect' permitir
router.get('/dashboard', protect, (req, res) => {
    // req.user contém os dados do usuário logado (exceto a senha)
    res.render('private/dashboard', { user: req.user });
});

module.exports = router;