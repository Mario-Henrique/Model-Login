const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
    let token;
    
    // Verifica se o token existe no cookie
    if (req.cookies.token) {
        try {
            token = req.cookies.token;
            
            // Decodifica o token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            
            // Busca o usuário no banco de dados e anexa ao objeto req
            req.user = await User.findById(decoded.id).select('-password');
            
            next(); // Prossegue para a próxima função (o controlador da rota)
        } catch (error) {
            console.error(error);
            res.redirect('/auth/login'); // Redireciona em caso de token inválido
        }
    } else {
        res.redirect('/auth/login'); // Redireciona se não houver token
    }
};

module.exports = protect;