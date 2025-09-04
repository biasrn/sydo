// src/pages/LoginPage.jsx
import React from "react";
import LoginForm from "../components/LoginForm";
import styles from "./LoginPage.module.css";
import logoSydo from "../assets/logo-sydo.png";

const LoginPage = () => {
  return (
    <div className={styles.container}>
      <div className={styles.logoSection}>
        <div className={styles.logo}>
          <img src={logoSydo} alt="SYDO Logo" />
        </div>
      </div>
      <div className={styles.formSection}>
        <LoginForm />
      </div>
    </div>
  );
};

export default LoginPage;
