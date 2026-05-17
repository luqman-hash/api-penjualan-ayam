const db = require('../config/database');

// Mengambil semua data produk
const getAll = async () => {
    const [rows] = await db.query('SELECT * FROM produk');
    return rows;
};

// Menambah data produk baru
const create = async (id_kategori, nama_produk, harga, stok) => {
    const [result] = await db.query(
        'INSERT INTO produk (id_kategori, nama_produk, harga, stok) VALUES (?, ?, ?, ?)',
        [id_kategori, nama_produk, harga, stok]
    );
    return result;
};

// Fungsi Update
const update = async (id, id_kategori, nama_produk, harga, stok) => {
    const [result] = await db.query(
        'UPDATE produk SET id_kategori = ?, nama_produk = ?, harga = ?, stok = ? WHERE id_produk = ?',
        [id_kategori, nama_produk, harga, stok, id]
    );
    return result;
};

// Fungsi Delete
const remove = async (id) => {
    const [result] = await db.query('DELETE FROM produk WHERE id_produk = ?', [id]);
    return result;
};

module.exports = { getAll, create, update, remove };