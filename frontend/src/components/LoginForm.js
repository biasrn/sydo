// src/components/LoginForm/LoginForm.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "./LoginForm.module.css";
import { login } from "../services/authService";

const LoginForm = () => {
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const response = await login(formData);
      console.log("Login successful:", response.data);

      // redirect or save token
      localStorage.setItem('token', response.data.token);
      navigate('/pengguna');
    } catch (err) {
      setError("Login gagal. Periksa kembali username dan password.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.loginForm}>
      <h2 className={styles.title}>Silahkan masuk</h2>
      <input
        type="text"
        name="username"
        placeholder="username"
        value={formData.username}
        onChange={handleChange}
        className={styles.input}
        required
      />
      <input
        type="password"
        name="password"
        placeholder="password"
        value={formData.password}
        onChange={handleChange}
        className={styles.input}
        required
      />
      {error && <p className={styles.error}>{error}</p>}
      <Link to="/daftar">
        <p className={styles.registerText}>
          Belum Punya akun?
        </p>
      </Link>
      <button type="submit" className={styles.button}>
        Masuk
      </button>
    </form>
  );
};

export default LoginForm;
