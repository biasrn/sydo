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

const byIdTugas = async (idTugas) => {
    const [rows] = await db.query(
        'SELECT * FROM tugas WHERE id_tugas = ?',
        [idTugas]
    );

    return rows[0];
};

module.exports = {

};