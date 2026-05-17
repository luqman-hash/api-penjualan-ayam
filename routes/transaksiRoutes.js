const express = require('express');
const router = express.Router();
const transaksiController = require('../controllers/transaksiController');

router.get('/', transaksiController.getTransaksi);
router.post('/', transaksiController.buatPesanan);

// Rute Update dan Delete langsung diarahkan ke fungsi satpam penolak
router.put('/:id', transaksiController.tolakPerubahan);
router.delete('/:id', transaksiController.tolakPerubahan);

module.exports = router;