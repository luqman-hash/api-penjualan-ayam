const db = require('../config/database');

// 1. Mengambil Top 5 Produk Terlaris
const getProdukTerlaris = async () => {
    const [rows] = await db.query(`
        SELECT p.nama_produk, SUM(dt.jumlah_beli) as total_terjual 
        FROM detail_transaksi dt
        JOIN produk p ON dt.id_produk = p.id_produk
        GROUP BY dt.id_produk
        ORDER BY total_terjual DESC 
        LIMIT 5
    `);
    return rows;
};

// 2. Mengambil Omzet per Karyawan (Kinerja Kasir)
const getKinerjaKasir = async () => {
    const [rows] = await db.query(`
        SELECT k.nama_karyawan, k.shift_kerja, COUNT(t.id_transaksi) as total_melayani, SUM(t.total_bayar) as total_omzet
        FROM transaksi t
        JOIN karyawan k ON t.id_karyawan = k.id_karyawan
        GROUP BY t.id_karyawan
        ORDER BY total_omzet DESC
    `);
    return rows;
};

module.exports = { getProdukTerlaris, getKinerjaKasir };