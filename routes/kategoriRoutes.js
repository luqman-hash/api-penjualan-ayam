const express = require('express');
const router = express.Router();
const kategoriController = require('../controllers/kategoriController');

// Jika ada request GET ke /api/kategori, arahkan ke fungsi getKategori
router.get('/', kategoriController.getKategori);

// Jika ada request POST ke /api/kategori, arahkan ke fungsi createKategori
router.post('/', kategoriController.createKategori);

// Jika ada request PUT ke /api/kategori/:id, arahkan ke fungsi updateKategori
router.put('/:id', kategoriController.updateKategori);

// Jika ada request DELETE ke /api/kategori/:id, arahkan ke fungsi deleteKategori
router.delete('/:id', kategoriController.deleteKategori);

module.exports = router;