const express = require('express');
const router = express.Router();
const SuratjalanController = require('../controllers/SuratjalanController');
// import { exportMultiplePdf } from '../controllers/suratJalanController.js'


router.get('/export_multiplepdf', SuratjalanController.exportMultiplePdf)
// routes/suratjalan.js
router.get('/all_nomor', SuratjalanController.allNomor);
router.get('/search_nomor', SuratjalanController.searchNomor);




router.get('/', SuratjalanController.index);
router.get('/:id', SuratjalanController.show);
router.post('/', SuratjalanController.create);
router.put('/:id', SuratjalanController.update);
router.delete('/:id', SuratjalanController.destroy);

module.exports = router;
