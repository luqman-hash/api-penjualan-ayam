const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
// Wajib ditambahkan agar Express bisa membaca data JSON dari Postman
app.use(express.json());

// Route root - diperlukan untuk healthcheck Railway/platform deploy
app.get('/', (req, res) => {
    res.json({ status: 'success', message: 'D Kriuk API is running' });
});

// Import file route dan middleware
const kategoriRoutes = require('./routes/kategoriRoutes');
const karyawanRoutes = require('./routes/karyawanRoutes');
const produkRoutes = require('./routes/produkRoutes');
const transaksiRoutes = require('./routes/transaksiRoutes');
const statistikRoutes = require('./routes/statistikRoutes');
const authRoutes = require('./routes/authRoutes');
const verifikasiToken = require('./middleware/authMiddleware');

// Daftar route yang akan digunakan 
app.use('/api/auth', authRoutes);

app.use('/api/kategori', verifikasiToken, kategoriRoutes);
app.use('/api/karyawan', verifikasiToken, karyawanRoutes);
app.use('/api/produk', verifikasiToken, produkRoutes);
app.use('/api/transaksi', verifikasiToken, transaksiRoutes);
app.use('/api/statistik', verifikasiToken, statistikRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server berhasil berjalan di port ${PORT}`);
});