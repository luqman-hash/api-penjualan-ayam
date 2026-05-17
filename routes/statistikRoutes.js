const express = require('express');
const router = express.Router();
const statistikController = require('../controllers/statistikController');

router.get('/terlaris', statistikController.tampilkanTerlaris);
router.get('/kinerja-kasir', statistikController.tampilkanKinerjaKasir);

module.exports = router;