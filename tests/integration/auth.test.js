// tests/integration/auth.test.js
const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../../app.js.old'); // Importa a instância do nosso app.js
const User = require('../../models/User');
const dotenv = require('dotenv');

// Carrega as variáveis de ambiente para o arquivo de teste
dotenv.config();

// Usa a variável do .env
const MONGO_URI_TEST = process.env.MONGO_URI_TEST; 

// Conecta ao banco de dados de testes antes de rodar os testes
beforeAll(async () => {
    // Verifica se a variável de ambiente existe
    if (!MONGO_URI_TEST) {
        throw new Error('MONGO_URI_TEST not defined in .env file');
    }
    await mongoose.connect(MONGO_URI_TEST);
});

// Limpa o banco de dados entre cada teste
afterEach(async () => {
    await User.deleteMany({});
});

// Desconecta o banco de dados após todos os testes
afterAll(async () => {
    await mongoose.disconnect();
});

describe('Authentication Flow', () => {

    test('should register a new user successfully', async () => {
        const response = await request(app)
            .post('/auth/register')
            .send({
                name: 'Test User',
                email: 'test@example.com',
                password: 'password123'
            });

        expect(response.status).toBe(201);
        expect(response.text).toContain('Cadastro realizado com sucesso!');
        
        // Verifica se o usuário foi realmente salvo no banco de dados
        const user = await User.findOne({ email: 'test@example.com' });
        expect(user).not.toBeNull();
    });

    test('should not register a user with an existing email', async () => {
        // Primeiro, cria um usuário no banco
        await User.create({
            name: 'Existing User',
            email: 'existing@example.com',
            password: 'password123'
        });

        const response = await request(app)
            .post('/auth/register')
            .send({
                name: 'New User',
                email: 'existing@example.com', // Tenta usar um email que já existe
                password: 'password456'
            });

        expect(response.status).toBe(400);
        expect(response.text).toContain('Usuário já existe');
    });
    
    test('should login a user successfully and receive a token cookie', async () => {
        // Primeiro, cria um usuário para logar
        await request(app)
            .post('/auth/register')
            .send({
                name: 'Login User',
                email: 'login@example.com',
                password: 'password123'
            });

        const response = await request(app)
            .post('/auth/login')
            .send({
                email: 'login@example.com',
                password: 'password123'
            });

        expect(response.status).toBe(302); // Redirecionamento
        expect(response.headers['set-cookie'][0]).toContain('token=');
    });

    test('should not login with incorrect credentials', async () => {
        await request(app)
            .post('/auth/register')
            .send({
                name: 'Wrong User',
                email: 'wrong@example.com',
                password: 'password123'
            });

        const response = await request(app)
            .post('/auth/login')
            .send({
                email: 'wrong@example.com',
                password: 'wrong-password'
            });

        expect(response.status).toBe(401);
        expect(response.text).toContain('E-mail ou senha inválidos');
        expect(response.headers['set-cookie']).toBeUndefined(); // Verifica se nenhum cookie foi enviado
    });

});