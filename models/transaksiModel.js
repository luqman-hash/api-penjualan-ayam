const db = require('../config/database');

// GET dengan Pagination (Limit & Offset)
const getAllPaging = async (limit, offset) => {
    const [rows] = await db.query(
        'SELECT * FROM transaksi ORDER BY tanggal_waktu DESC LIMIT ? OFFSET ?',
        [limit, offset]
    );
    return rows;
};

// INSERT Transaksi Induk dan Anak (SQL Transaction)
const createTransaksi = async (id_karyawan, total_bayar, items) => {
    // Kita ambil 1 koneksi khusus dari pool untuk melakukan proses berantai ini
    const connection = await db.getConnection();

    try {
        await connection.beginTransaction(); // Memulai mode kebal error

        // 1. Insert ke tabel transaksi (Induk)
        const [transResult] = await connection.query(
            'INSERT INTO transaksi (id_karyawan, tanggal_waktu, total_bayar) VALUES (?, NOW(), ?)',
            [id_karyawan, total_bayar]
        );
        const idTransaksiBaru = transResult.insertId;

        // 2. Loop insert ke detail_transaksi (Anak) & Kurangi Stok Produk
        for (let item of items) {
            await connection.query(
                'INSERT INTO detail_transaksi (id_transaksi, id_produk, jumlah_beli, subtotal) VALUES (?, ?, ?, ?)',
                [idTransaksiBaru, item.id_produk, item.jumlah_beli, item.subtotal]
            );

            // Mengurangi stok secara dinamis
            await connection.query(
                'UPDATE produk SET stok = stok - ? WHERE id_produk = ?',
                [item.jumlah_beli, item.id_produk]
            );
        }

        await connection.commit(); // Simpan permanen ke database!
        return idTransaksiBaru;
    } catch (error) {
        await connection.rollback(); // Batalkan SEMUA jika ada 1 saja proses yang gagal
        throw error;
    } finally {
        connection.release(); // Kembalikan koneksi agar bisa dipakai orang lain
    }
};

module.exports = { getAllPaging, createTransaksi };