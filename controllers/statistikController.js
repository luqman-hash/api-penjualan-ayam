const statistikModel = require('../models/statistikModel');

const tampilkanTerlaris = async (req, res) => {
    try {
        const data = await statistikModel.getProdukTerlaris();
        res.status(200).json({ status: 'success', kategori_statistik: 'Top 5 Produk Terlaris', data });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

const tampilkanKinerjaKasir = async (req, res) => {
    try {
        const data = await statistikModel.getKinerjaKasir();
        res.status(200).json({ status: 'success', kategori_statistik: 'Kinerja Omzet Kasir', data });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

module.exports = { tampilkanTerlaris, tampilkanKinerjaKasir };