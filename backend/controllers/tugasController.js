const Tugas = require('../models/tugas');
const cache = require('../utils/cache');
const { isDbSuccess } = require('../helpers/dbHelper');

const tambah = async (req, res) => {
    try {
        const { idPengguna, judul } = req.body;

        // Vallidasi input
        if (!idPengguna || !judul) {
            return res.status(400).json({ message: 'Semua field wajib diisi' });
        }

        // Deklarasi status tugas
        const status = 'pengerjaan';

        // Simpan ke database
        const result = await Tugas.tambah(idPengguna, judul, status);

        if (!isDbSuccess(result)) {
            return res.status(500).json({ message: 'Tugas gagal ditambahkan' });
        }

        return res.status(201).json({ message: 'Tugas berhasil ditambahkan' });
    } catch (error) {
        return res.status(500).json({ message: 'Terjadi kesalahan server' });
    }
}