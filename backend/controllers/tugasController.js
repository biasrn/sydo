const Tugas = require('../models/tugas');
const cache = require('../utils/cache');
const { isDbSuccess } = require('../helpers/dbHelper');

const tambah = async (req, res) => {
    try {
        const { idPengguna } = req.pengguna;
        const { judul } = req.body;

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

        // Hapus cache terkait
        cache.del(`tugas:idPengguna:${idPengguna}:status:pengerjaan`);
        cache.del(`tugas:idPengguna:${idPengguna}:status:selesai`);

        return res.status(201).json({ message: 'Tugas berhasil ditambahkan' });
    } catch (error) {
        return res.status(500).json({ message: 'Terjadi kesalahan server' });
    }
};

const byIdTugas = async (req, res) => {
    try {
        const { idPengguna } = req.pengguna;
        const idTugas = req.params.id;

        // Validasi input
        if (!idPengguna || !idTugas) {
            return res.status(400).json({ message: 'Semua field wajib diisi' });
        }

        // Mencoba ambil dari cache
        const dataCache = await cache.get(`tugas:${idTugas}`);

        if (dataCache) {
            return res.json({ source: 'cache', tugas: dataCache });
        }

        // Ambil dari database
        const dataTugas = await Tugas.byIdTugas(idPengguna, idTugas);

        if (!dataTugas) {
            return res.status(404).json({ message: 'Tugas tidak ditemukan' });
        }

        // Simpan ke cache
        cache.set(`tugas:${idTugas}`, dataTugas);

        return res.json({ source: 'database', tugas: dataTugas });
    } catch (error) {
        return res.status(500).json({ message: 'Terjadi kesalahan server' });
    }
};

const byIdPenggunaStatusPengerjaan = async (req, res) => {
    try {
        const { idPengguna } = req.pengguna;
        const status = 'pengerjaan';

        // Mencoba ambil dari cache
        const dataCache = await cache.get(`tugas:idPengguna:${idPengguna}:status:${status}`);

        if (dataCache) {
            return res.json({ source: 'cache', tugas: dataCache });
        }

        // Ambil dari database
        const dataTugas = await Tugas.byIdPenggunaStatus(idPengguna, status);

        if (!dataTugas) {
            return res.status(404).json({ message: 'Tugas tidak ditemukan' });
        }

        // Simpan ke cache
        cache.set(`tugas:idPengguna:${idPengguna}:status:${status}`, dataTugas);

        return res.json({ source: 'database', tugas: dataTugas });
    } catch (error) {
        return res.status(500).json({ message: 'Terjadi kesalahan server' });
    }
};

const byIdPenggunaStatusSelesai = async (req, res) => {
    try {
        const { idPengguna } = req.pengguna;
        const status = 'selesai';

        // Mencoba ambil dari cache
        const dataCache = await cache.get(`tugas:idPengguna:${idPengguna}:status:${status}`);

        if (dataCache) {
            return res.json({ source: 'cache', tugas: dataCache });
        }

        // Ambil dari database
        const dataTugas = await Tugas.byIdPenggunaStatus(idPengguna, status);

        if (!dataTugas) {
            return res.status(404).json({ message: 'Tugas tidak ditemukan' });
        }

        // Simpan ke cache
        cache.set(`tugas:idPengguna:${idPengguna}:status:${status}`, dataTugas);

        return res.json({ source: 'database', tugas: dataTugas });
    } catch (error) {
        return res.status(500).json({ message: 'Terjadi kesalahan server' });
    }
};

const update = async (req, res) => {
    try {
        const { idPengguna } = req.pengguna;
        const { judul, deskripsi, tenggat_waktu, status, idTugas } = req.body;

        if (!judul || !idTugas) {
            return res.status(400).json({ message: 'Field judul & idTugas wajib diisi' });
        }

        // Ambil data lama
        const tugasLama = await Tugas.byIdTugas(idPengguna, idTugas);
        if (!tugasLama) {
            return res.status(404).json({ message: 'Tugas tidak ditemukan' });
        }

        // Gabungkan data lama + data baru
        const judulUpdate = judul ?? tugasLama.judul;
        const deskripsiUpdate = deskripsi ?? tugasLama.deskripsi;
        const tenggatWaktuUpdate = tenggat_waktu ?? tugasLama.tenggatWaktu;
        const statusUpdate = status ?? tugasLama.status;

        // Update ke database
        const result = await Tugas.update(judulUpdate, deskripsiUpdate, tenggatWaktuUpdate, statusUpdate, idPengguna, idTugas);

        if (!isDbSuccess(result)) {
            return res.status(404).json({ message: 'Tugas gagal diupdate' });
        }

        // Hapus cache terkait
        cache.del(`tugas:${idTugas}`);
        cache.del(`tugas:idPengguna:${idPengguna}:status:pengerjaan`);
        cache.del(`tugas:idPengguna:${idPengguna}:status:selesai`);

        return res.status(200).json({ message: 'Tugas berhasil diupdate' });
    } catch (error) {
        return res.status(500).json({ message: 'Terjadi kesalahan server' });
    }
};

const hapus = async (req, res) => {
    try {
        const { idPengguna } = req.pengguna;
        const idTugas = req.params.id;

        if (!idPengguna || !idTugas) {
            return res.status(400).json({ message: 'Semua field wajib diisi' });
        }

        // Hapus ke database
        const result = await Tugas.hapus(idPengguna, idTugas);

        if (!isDbSuccess(result)) {
            return res.status(404).json({ message: 'Tugas gagal dihapus' });
        }

        // Hapus cache terkait
        cache.del(`tugas:${idTugas}`);
        cache.del(`tugas:idPengguna:${idPengguna}:status:pengerjaan`);
        cache.del(`tugas:idPengguna:${idPengguna}:status:selesai`);

        return res.status(200).json({ message: 'Tugas berhasil dihapus' });
    } catch (error) {
        return res.status(500).json({ message: 'Terjadi kesalahan server' });
    }
};

module.exports = {
    tambah,
    byIdTugas,
    byIdPenggunaStatusPengerjaan,
    byIdPenggunaStatusSelesai,
    update,
    hapus
};