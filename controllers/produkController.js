const produkModel = require('../models/produkModel');

// Logika Read
const getProduk = async (req, res) => {
    try {
        const data = await produkModel.getAll();
        res.status(200).json({ status: 'success', data });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

// Logika Create
const createProduk = async (req, res) => {
    try {
        // Menangkap 4 data dari body Postman
        const { id_kategori, nama_produk, harga, stok } = req.body;

        await produkModel.create(id_kategori, nama_produk, harga, stok);

        res.status(201).json({ status: 'success', message: 'Produk berhasil ditambahkan' });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

// Logika Update
const updateProduk = async (req, res) => {
    try {
        const { id } = req.params; // Menangkap ID dari URL
        const { id_kategori, nama_produk, harga, stok } = req.body; // Menangkap data baru dari Body

        await produkModel.update(id, id_kategori, nama_produk, harga, stok);

        res.status(200).json({ status: 'success', message: `Produk dengan ID ${id} berhasil diupdate` });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

// Logika Delete
const deleteProduk = async (req, res) => {
    try {
        const { id } = req.params; // Cukup tangkap ID dari URL, tidak butuh body

        await produkModel.remove(id);

        res.status(200).json({ status: 'success', message: `Produk dengan ID ${id} berhasil dihapus` });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

module.exports = { getProduk, createProduk, updateProduk, deleteProduk };