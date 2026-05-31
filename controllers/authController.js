require('dotenv').config();

const userModel = require('../models/userModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Kunci Rahasia untuk membuat dan mengecek Token (Sangat penting!)
const SECRET_KEY = process.env.SECRET_KEY;

// 1. Fungsi Registrasi (Hanya untuk membuat akun kasir pertama kali)
const register = async (req, res) => {
    try {
        const { username, password } = req.body;

        // Cek apakah username sudah dipakai
        const userAda = await userModel.findByUsername(username);
        if (userAda) {
            return res.status(400).json({ status: 'error', message: 'Username sudah terdaftar!' });
        }

        // Acak password menggunakan bcrypt (Salt: 10 putaran)
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Simpan ke database
        await userModel.create(username, hashedPassword);

        res.status(201).json({ status: 'success', message: 'Akun kasir berhasil dibuat!' });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

// 2. Fungsi Login
const login = async (req, res) => {
    try {
        const { username, password } = req.body;

        // Cari user di database
        const user = await userModel.findByUsername(username);
        if (!user) {
            return res.status(401).json({ status: 'error', message: 'Username atau Password salah!' });
        }

        // Cocokkan password yang diketik dengan password acak di database
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ status: 'error', message: 'Username atau Password salah!' });
        }

        // Jika lolos, buatkan Token JWT! (Berlaku 1 Hari)
        const token = jwt.sign({ id_user: user.id_user, username: user.username }, SECRET_KEY, { expiresIn: '1d' });

        // Kirim response beserta Token-nya
        res.status(200).json({
            status: 'success',
            message: 'Login Berhasil!',
            token: token
        });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

module.exports = { register, login, SECRET_KEY };