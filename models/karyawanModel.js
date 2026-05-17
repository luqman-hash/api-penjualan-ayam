const db = require('../config/database');

// Mengambil semua data karyawan
const getAll = async () => {
    const [rows] = await db.query('SELECT * FROM karyawan');
    return rows;
};

// Menambah data karyawan baru
const create = async (nama_karyawan, shift_kerja) => {
    const [result] = await db.query('INSERT INTO karyawan (nama_karyawan, shift_kerja) VALUES (?, ?)', [nama_karyawan, shift_kerja]);
    return result;
};

// Fungsi Update Karyawan
const update = async (id, nama_karyawan, shift_kerja) => {
    const [result] = await db.query(
        'UPDATE karyawan SET nama_karyawan = ?, shift_kerja = ? WHERE id_karyawan = ?',
        [nama_karyawan, shift_kerja, id]
    );
    return result;
};

// Fungsi Delete Karyawan
const remove = async (id) => {
    const [result] = await db.query('DELETE FROM karyawan WHERE id_karyawan = ?', [id]);
    return result;
};

module.exports = { getAll, create, update, remove };