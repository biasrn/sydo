const express = require('express');
const path = require('path');
const cors = require('cors');
require('dotenv').config();
const authRoutes = require('./routes/auth');
const penggunaRoutes = require('./routes/pengguna');
const tugasRoutes = require('./routes/tugas');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/pengguna', penggunaRoutes);
app.use('/api/tugas', tugasRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server berjalan di port ${PORT}`);
});