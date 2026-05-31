require('dotenv').config();

const jwt = require('jsonwebtoken');
const SECRET_KEY = process.env.SECRET_KEY;

const verifikasiToken = (req, res, next) => {
    // 1. Tangkap header 'Authorization' dari Postman
    const authHeader = req.header('Authorization');

    // Jika sama sekali tidak bawa header
    if (!authHeader) {
        return res.status(401).json({ status: 'error', message: 'Akses Ditolak: Token tidak ditemukan!' });
    }

    // 2. Format standar token adalah "Bearer <isi_token_panjang>". Dipisahkan dan ambil tokennya saja.
    const token = authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ status: 'error', message: 'Akses Ditolak: Format token salah!' });
    }

    try {
        // 3. Verifikasi keaslian token dengan Kunci Rahasia
        const decoded = jwt.verify(token, SECRET_KEY);

        // Simpan data user ke dalam request (siapa tahu nanti controllernya butuh info siapa yang login)
        req.user = decoded;

        // 4. Lolos pengecekan! Silakan lanjut ke Controller tujuan (next)
        next();
    } catch (error) {
        // Jika token palsu, diubah isinya, atau sudah expired
        return res.status(401).json({ status: 'error', message: 'Akses Ditolak: Token tidak valid atau kedaluwarsa!' });
    }
};

module.exports = verifikasiToken;