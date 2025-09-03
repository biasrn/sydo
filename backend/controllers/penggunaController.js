const Pengguna = require('../models/pengguna');
const cache = require('../utils/cache');
const { isDbSucces, isDbSuccess } = require('../helpers/dbHelper');

const pengguna = async (req, res) => {
    try {
        const { idPengguna } = req.pengguna;

        // Validasi idPengguna
        if (!idPengguna) {
            return res.status(400).json({ message: 'ID Pengguna tidak valid' });
        }

        // Mencoba ambil dari cache
        const dataCache = await cache.get(`pengguna:${idPengguna}`);

        if (dataCache) {
            return res.json({ source: 'cache', pengguna: dataCache });
        }

        // Ambil dari database
        const dataPengguna = await Pengguna.byId(idPengguna);

        if (!dataPengguna) {
            return res.status(404).json({ message: 'Pengguna tidak ditemukan' });
        }

        // Simpan ke cache
        cache.set(`pengguna:${idPengguna}`, dataPengguna);
        
        return res.json({ source: 'database', pengguna: dataPengguna });
    } catch (error) {
        return res.status(500).json({ message: 'Terjadi kesalahan server' });
    }
};

const updatePengguna = async (req, res) => {
    try {
        const { idPengguna } = req.pengguna;
        const { username, nama, email, telepon } = req.body;

        // Validasi input
        if (!idPengguna || !username || !nama || !email || !telepon) {
            return res.status(400).json({ message: 'Semua field wajib diisi' });
        }

        // Cek ketersediaan username
        const usernameTersedia = await Pengguna.byUsername(username);

        if (usernameTersedia && usernameTersedia.id_pengguna !== idPengguna) {
            return res.status(409).json({ message: 'Username sudah digunakan' });
        }

        // Update database
        const result = await Pengguna.update(username, nama, email, telepon, idPengguna);
        
        if (!isDbSuccess(result)) {
            return res.status(404).json({ message: 'Pengguna gagal diupdate' });
        }

        // Hapus cache
        cache.del(`pengguna:${idPengguna}`);

        return res.status(200).json({ message: 'Pengguna berhasil diupdate' });
    } catch (error) {
        return res.status(500).json({ message: 'Terjadi kesalahan server' });
    }
};

module.exports = {
    pengguna,
    updatePengguna
};