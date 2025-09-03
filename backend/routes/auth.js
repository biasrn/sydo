const express = require('express');
const router = express.Router();
const { daftar, login } = require('../controllers/authController');

router.post('/daftar', daftar);
router.post('/login', login);

module.exports = router;