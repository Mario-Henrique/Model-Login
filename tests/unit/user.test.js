// tests/unit/user.test.js
const test = require('node:test');
const assert = require('node:assert');
const bcrypt = require('bcryptjs');
const User = require('../../models/User'); // Ajuste o caminho se necessário

// Mock de um usuário para os testes
const mockUser = {
    name: 'Test User',
    email: 'test@example.com',
    password: 'securepassword123'
};

// Criptografa a senha para simular como ela seria salva no banco
const HASHED_PASSWORD = bcrypt.hashSync(mockUser.password, 10);

test('User Model Tests', async (t) => {
    // 1. Testa o método matchPassword com a senha correta
    await t.test('should return true for a correct password', async () => {
        // Simula um objeto de usuário com a senha já criptografada
        const userInstance = {
            password: HASHED_PASSWORD,
            matchPassword: User.schema.methods.matchPassword
        };
        
        // Verifica se a senha corresponde
        const isMatch = await userInstance.matchPassword(mockUser.password);
        assert.strictEqual(isMatch, true);
    });

    // 2. Testa o método matchPassword com uma senha incorreta
    await t.test('should return false for an incorrect password', async () => {
        const userInstance = {
            password: HASHED_PASSWORD,
            matchPassword: User.schema.methods.matchPassword
        };
        
        // Verifica se a senha não corresponde
        const isMatch = await userInstance.matchPassword('wrongpassword');
        assert.strictEqual(isMatch, false);
    });
});