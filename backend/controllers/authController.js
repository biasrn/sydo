const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Pengguna = require('../models/pengguna');
const { isDbSuccess } = require('../helpers/dbHelper');
require('dotenv').config();

const daftar = async (req, res) => {
    try {
        const { username, password, nama, email, telepon } = req.body;

        // Validasi input
        if (!username || !password || !nama || !email || !telepon) {
            return res.status(400).json({ message: 'Semua field wajib diisi' });
        }

        // Cek ketersediaan username
        const penggunaTersedia = await Pengguna.byUsername(username);

        if (penggunaTersedia) {
            return res.status(409).json({ message: 'Username sudah digunakan' });
        }

        // Hash password
        const passwordHash = await bcrypt.hash(password, 10);

        // Simpan ke database
        const result = await Pengguna.tambah(username, passwordHash, nama, email, telepon);

        if (!isDbSuccess(result)) {
            return res.status(500).json({ message: 'Pendaftaran gagal' });
        }

        return res.status(201).json({ message: 'Pendaftaran berhasi' });
    } catch (error) {
        return res.status(500).json({ message: 'Terjadi kesalahan server' });
    }
};

const login = async (req, res) => {
    try {
        const { username, password } = req.body;

        // Validasi input
        if (!username || !password) {
            return res.status(400).json({ message: 'Username dan password wajib diisi' });
        }

        // Cek ketersediaan username
        const pengguna = await Pengguna.login(username);

        if (!pengguna) {
            return res.status(401).json({ message: 'Username tidak ditemukan' });
        }

        // Validasi password
        const passwordMatch = await bcrypt.compare(password, pengguna.password);

        if (!passwordMatch) {
            return res.status(401).json({ message: 'Password tidak sesuai' });
        }

        // Buat JWT
        const token = jwt.sign(
            { 
                idPengguna: pengguna.id_pengguna,  
            },
            process.env.JWT_SECRET, 
            { expiresIn: '12h' }
        );

        return res.status(200).json({ token: token, message: 'Login berhasil' });
    } catch (error) {
        return res.status(500).json({ message: 'Terjadi kesalahan server' });
    }
};

module.exports = {
    daftar,
    login
};