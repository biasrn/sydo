import React from 'react';
import { Navigate } from 'react-router-dom';

export default function RedirectRole({ children }) {
    const token = localStorage.getItem('token');

    // Jika sudah login, arahkan ke halaman sesuai role
    if (token) {
        return <Navigate to={'/pengerjaan'} replace />;
    }

    // Kalau belum login, tetap render halaman asli (Login, Registrasi, dsb)
    return children;
}
