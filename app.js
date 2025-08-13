// app.js
const express = require('express');
const cookieParser = require('cookie-parser');
const path = require('path');
const publicRoutes = require('./routes/publicRoutes');
const authRoutes = require('./routes/authRoutes');
const privateRoutes = require('./routes/privateRoutes');

// Inicializa o Express
const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// Motor de template EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Uso das rotas
app.use('/', publicRoutes);
app.use('/auth', authRoutes);
app.use('/private', privateRoutes);

module.exports = app; // Exporta a instância do app para ser usada nos testes