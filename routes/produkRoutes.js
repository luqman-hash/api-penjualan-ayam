const express = require('express');
const router = express.Router();
const produkController = require('../controllers/produkController');

// Jika ada request GET ke /api/produk
router.get('/', produkController.getProduk);

// Jika ada request POST ke /api/produk
router.post('/', produkController.createProduk);

// Jika ada request PUT ke /api/produk/:id
router.put('/:id', produkController.updateProduk);

// Jika ada request DELETE ke /api/produk/:id
router.delete('/:id', produkController.deleteProduk);

module.exports = router;