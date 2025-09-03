// src/pages/LoginPage.jsx
import React from "react";
import LoginForm from "../components/LoginForm";
import styles from "./LoginPage.module.css";

const LoginPage = () => {
  return (
    <div className={styles.container}>
      <div className={styles.logoSection}>
        <div className={styles.logo}>
          <img src="/assets/logo-sydo.png" alt="SYDO Logo" />
        </div>
      </div>
      <div className={styles.formSection}>
        <LoginForm />
      </div>
    </div>
  );
};

export default LoginPage;
