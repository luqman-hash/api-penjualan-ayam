const db = require('../config/database');

// Mengambil semua data kategori
const getAll = async () => {
    const [rows] = await db.query('SELECT * FROM kategori');
    return rows;
};

// Menambah data kategori baru
const create = async (nama_kategori) => {
    const [result] = await db.query('INSERT INTO kategori (nama_kategori) VALUES (?)', [nama_kategori]);
    return result;
};

// Fungsi Update Kategori
const update = async (id, nama_kategori) => {
    const [result] = await db.query(
        'UPDATE kategori SET nama_kategori = ? WHERE id_kategori = ?',
        [nama_kategori, id]
    );
    return result;
};

// Fungsi Delete Kategori
const remove = async (id) => {
    const [result] = await db.query('DELETE FROM kategori WHERE id_kategori = ?', [id]);
    return result;
};

module.exports = { getAll, create, update, remove };