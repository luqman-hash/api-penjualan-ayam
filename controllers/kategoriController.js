const kategoriModel = require('../models/kategoriModel');

// Logika Read
const getKategori = async (req, res) => {
    try {
        const data = await kategoriModel.getAll();
        res.status(200).json({ status: 'success', data });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

// Logika Create
const createKategori = async (req, res) => {
    try {
        const { nama_kategori } = req.body;
        await kategoriModel.create(nama_kategori);
        res.status(201).json({ status: 'success', message: 'Kategori berhasil ditambahkan' });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

// Logika Update
const updateKategori = async (req, res) => {
    try {
        const { id } = req.params;
        const { nama_kategori } = req.body;

        await kategoriModel.update(id, nama_kategori);

        res.status(200).json({ status: 'success', message: `Kategori dengan ID ${id} berhasil diubah` });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

// Logika Delete
const deleteKategori = async (req, res) => {
    try {
        const { id } = req.params;

        await kategoriModel.remove(id);

        res.status(200).json({ status: 'success', message: `Kategori dengan ID ${id} berhasil dihapus` });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

module.exports = { getKategori, createKategori, updateKategori, deleteKategori };