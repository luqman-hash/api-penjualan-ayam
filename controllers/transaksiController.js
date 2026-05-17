const transaksiModel = require('../models/transaksiModel');

const getTransaksi = async (req, res) => {
    try {
        // Menangkap query Paging dari URL (contoh: ?page=1&limit=5)
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const offset = (page - 1) * limit;

        const data = await transaksiModel.getAllPaging(limit, offset);

        res.status(200).json({
            status: 'success',
            halaman_sekarang: page,
            limit_data: limit,
            data: data
        });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

const buatPesanan = async (req, res) => {
    try {
        const { id_karyawan, total_bayar, items } = req.body;

        // Memanggil model transaksi
        const idBaru = await transaksiModel.createTransaksi(id_karyawan, total_bayar, items);

        res.status(201).json({
            status: 'success',
            message: `Pesanan berhasil diproses. Nomor Struk: #${idBaru}`
        });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

// Logika Immutable (Penguncian Data)
const tolakPerubahan = (req, res) => {
    res.status(403).json({
        status: 'error',
        message: 'Akses Ditolak: Transaksi yang sudah dicetak tidak dapat diubah (Update) atau dihapus (Delete).'
    });
};

module.exports = { getTransaksi, buatPesanan, tolakPerubahan };