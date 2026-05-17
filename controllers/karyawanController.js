const karyawanModel = require('../models/karyawanModel');

// Logika Read
const getKaryawan = async (req, res) => {
    try {
        const data = await karyawanModel.getAll();
        res.status(200).json({ status: 'success', data });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

// Logika Create
const createKaryawan = async (req, res) => {
    try {
        const { nama_karyawan, shift_kerja } = req.body;
        await karyawanModel.create(nama_karyawan, shift_kerja);
        res.status(201).json({ status: 'success', message: 'Karyawan berhasil ditambahkan' });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

// Logika Update
const updateKaryawan = async (req, res) => {
    try {
        const { id } = req.params;
        const { nama_karyawan, shift_kerja } = req.body;

        await karyawanModel.update(id, nama_karyawan, shift_kerja);

        res.status(200).json({ status: 'success', message: `Data karyawan dengan ID ${id} berhasil diubah` });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

// Logika Delete
const deleteKaryawan = async (req, res) => {
    try {
        const { id } = req.params;

        await karyawanModel.remove(id);

        res.status(200).json({ status: 'success', message: `Data karyawan dengan ID ${id} berhasil dihapus` });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

module.exports = { getKaryawan, createKaryawan, updateKaryawan, deleteKaryawan };