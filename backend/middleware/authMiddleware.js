const jwt = require('jsonwebtoken');
require('dotenv').config();

const autentikasi = (req, res, next) => {
    const token = req.headers['authorization'];

    if (!token) {
        return res.status(401).json({ message: 'Akses ditolak, tidak ada token' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.pengguna = decoded;
        next();
    } catch (error) {
        return res.status(400).json({ message: 'Token tidak valid' });
    }
};

module.exports = {
    autentikasi
};