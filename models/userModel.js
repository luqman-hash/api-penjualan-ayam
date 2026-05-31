const db = require('../config/database');

// Mencari user berdasarkan username (dipakai saat login)
const findByUsername = async (username) => {
    const [rows] = await db.query('SELECT * FROM users WHERE username = ?', [username]);
    return rows[0]; // Mengembalikan 1 baris data jika ketemu, atau undefined jika tidak
};

// Membuat user baru (dipakai saat registrasi akun pertama)
const create = async (username, hashedPassword) => {
    const [result] = await db.query(
        'INSERT INTO users (username, password) VALUES (?, ?)',
        [username, hashedPassword]
    );
    return result;
};

module.exports = { findByUsername, create };