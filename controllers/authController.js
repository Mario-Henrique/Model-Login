const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Função auxiliar para gerar JWT
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '1h',
    });
};

// Lógica de Registro de Usuário
exports.registerUser = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).render('auth/register', { error: 'Usuário já existe' });
        }

        const user = await User.create({ name, email, password });
        res.status(201).render('auth/login', { message: 'Cadastro realizado com sucesso!' });
    } catch (error) {
        res.status(500).render('auth/register', { error: 'Erro no servidor.' });
    }
};

// Lógica de Login de Usuário
exports.loginUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (user && (await user.matchPassword(password))) {
            const token = generateToken(user._id);
            res.cookie('token', token, { httpOnly: true, maxAge: 3600000 }); // Expira em 1 hora
            res.redirect('/private/dashboard'); // Redireciona para uma página privada
        } else {
            res.status(401).render('auth/login', { error: 'E-mail ou senha inválidos' });
        }
    } catch (error) {
        res.status(500).render('auth/login', { error: 'Erro no servidor.' });
    }
};

// Lógica de Logout
exports.logoutUser = (req, res) => {
    res.clearCookie('token');
    res.redirect('/');
};

// Renderiza a página de login
exports.getLoginPage = (req, res) => {
    res.render('auth/login');
};

// Renderiza a página de registro
exports.getRegisterPage = (req, res) => {
    res.render('auth/register');
};