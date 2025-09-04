import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { daftar } from "../services/authService";
import styles from "./DaftarPage.module.css";

const DaftarPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
    nama: "",
    email: "",
    telepon: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await daftar(formData);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Gagal mendaftar.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.formBox}>
        <h2 className={styles.title}>Daftar dulu yuk</h2>
        <form onSubmit={handleSubmit}>
          {["username", "nama", "email", "telepon", "password"].map((field) => (
            <input
              key={field}
              name={field}
              type={field === "password" ? "password" : "text"}
              placeholder={field}
              value={formData[field]}
              onChange={handleChange}
              className={styles.input}
              required
            />
          ))}

          {error && <div className={styles.error}>{error}</div>}

          <button type="submit" className={styles.button} disabled={loading}>
            {loading ? "Mendaftar..." : "Daftar"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default DaftarPage;
