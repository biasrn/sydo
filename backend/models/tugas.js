const db = require('../config/db');

const tambah = async (idPengguna, judul, status) => {
    const [result] = await db.query(
        'INSERT INTO tugas (id_pengguna, judul, status) VALUES (?, ?, ?)',
        [idPengguna, judul, status]
    );

    return result;
};

const byIdPengguna = async (idPengguna) => {
    const [rows] = await db.query(
        'SELECT * FROM tugas WHERE id_pengguna = ?',
        [idPengguna]
    );

    return rows;
};

const byIdTugas = async (idPengguna, idTugas) => {
    const [rows] = await db.query(
        'SELECT * FROM tugas WHERE id_pengguna = ? AND id_tugas = ?',
        [idPengguna, idTugas]
    );

    return rows[0];
};

const byIdPenggunaStatus = async (idPengguna, status) => {
    const [rows] = await db.query(
        'SELECT * FROM tugas WHERE id_pengguna = ? AND status = ?',
        [idPengguna, status]
    );

    return rows;
};

const update = async (judul, deskripsi, tenggat_waktu, status, idPengguna, idTugas) => {
    const [result] = await db.query(
        'UPDATE tugas SET judul = ?, deskripsi = ?, tenggat_waktu = ?, status = ? WHERE id_pengguna = ? AND id_tugas = ?',
        [judul, deskripsi, tenggat_waktu, status, idPengguna, idTugas]
    );

    return result;
};

const hapus = async (idPengguna, idTugas) => {
    const [result] = await db.query(
        'DELETE FROM tugas WHERE id_pengguna = ? AND id_tugas = ?',
        [idPengguna, idTugas]
    );

    return result;
};

module.exports = {
    tambah,
    byIdPengguna,
    byIdTugas,
    byIdPenggunaStatus,
    update,
    hapus
};