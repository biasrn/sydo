const db = require('../config/db');

const tambah = async (username, password, nama, email, telepon) => {
    const [result] = await db.query(
        'INSERT INTO pengguna (username, password, nama, email, telepon) VALUES (?, ?, ?, ?, ?)',
        [username, password, nama, email, telepon]
    );

    return result;
};

const byId = async (idPengguna) => {
    const [rows] = await db.query(
        'SELECT username, nama, email, telepon FROM pengguna WHERE id_pengguna = ?', 
        [idPengguna]
    );

    return rows[0];
};

const byUsername = async (username) => {
    const [rows] = await db.query(
        'SELECT id_pengguna, username FROM pengguna WHERE username = ?',
        [username]
    );

    return rows[0];
};

const login = async (username) => {
    const [rows] = await db.query(
        'SELECT id_pengguna, username, password FROM pengguna WHERE username = ?',
        [username]
    );

    return rows[0];
};

const update = async (username, nama, email, telepon, idPengguna) => {
    const [result] = await db.query(
        'UPDATE pengguna SET username = ?, nama = ?, email = ?, telepon = ? WHERE id_pengguna = ?',
        [username, nama, email, telepon, idPengguna]
    );

    return result;
};

const updatePassword = async (password, idPengguna) => {
    const [result] = await db.query(
        'UPDATE pengguna SET password = ? WHERE id_pengguna = ?',
        [password, idPengguna]
    );

    return result;
};

module.exports = {
    tambah,
    byId,
    byUsername,
    login,
    update,
    updatePassword
};