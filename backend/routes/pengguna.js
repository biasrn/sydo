const express = require('express');
const router = express.Router();
const { pengguna, updatePengguna } = require('../controllers/penggunaController');
const { autentikasi } = require('../middleware/authMiddleware');

router.get('/', autentikasi, pengguna);
router.put('/', autentikasi, updatePengguna);

module.exports = router;