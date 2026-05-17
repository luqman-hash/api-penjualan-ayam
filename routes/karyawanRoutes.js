const express = require('express');
const router = express.Router();
const karyawanController = require('../controllers/karyawanController');

// Jika ada request GET ke /api/karyawan, arahkan ke fungsi getKaryawan
router.get('/', karyawanController.getKaryawan);

// Jika ada request POST ke /api/karyawan, arahkan ke fungsi createKaryawan
router.post('/', karyawanController.createKaryawan);

// Jika ada request PUT ke /api/karyawan/:id, arahkan ke fungsi updateKaryawan
router.put('/:id', karyawanController.updateKaryawan);

// Jika ada request DELETE ke /api/karyawan/:id, arahkan ke fungsi deleteKaryawan
router.delete('/:id', karyawanController.deleteKaryawan);

module.exports = router;