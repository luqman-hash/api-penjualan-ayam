const express = require('express');
const app = express();

// Wajib ditambahkan agar Express bisa membaca data JSON dari Postman
app.use(express.json());

// Import file route kategori
const kategoriRoutes = require('./routes/kategoriRoutes');
const karyawanRoutes = require('./routes/karyawanRoutes');
const produkRoutes = require('./routes/produkRoutes');
const transaksiRoutes = require('./routes/transaksiRoutes');
const statistikRoutes = require('./routes/statistikRoutes');

// Daftar route yang akan digunakan 
app.use('/api/kategori', kategoriRoutes);
app.use('/api/karyawan', karyawanRoutes);
app.use('/api/produk', produkRoutes);
app.use('/api/transaksi', transaksiRoutes);
app.use('/api/statistik', statistikRoutes);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server API berjalan di http://localhost:${PORT}`);
});