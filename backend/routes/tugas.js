const express = require('express');
const router = express.Router();
const { 
    tambah, 
    byIdTugas, 
    byIdPenggunaStatusPengerjaan, 
    byIdPenggunaStatusSelesai, 
    update, 
    hapus 
} = require('../controllers/tugasController');
const { autentikasi } = require('../middleware/authMiddleware');

router.post('/', autentikasi, tambah);
router.get('/pengerjaan/', autentikasi, byIdPenggunaStatusPengerjaan);
router.get('/selesai/', autentikasi, byIdPenggunaStatusSelesai);
router.get('/:id', autentikasi, byIdTugas);
router.put('/', autentikasi, update);
router.delete('/:id', autentikasi, hapus);

module.exports = router;