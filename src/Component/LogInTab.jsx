import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./LogInTab.module.css";

const LogInTab = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      alert("Please enter both email and password.");
      return;
    }

    const role = email.toLowerCase().includes("@admin")
      ? "admin"
      : email.toLowerCase().includes("@authority")
        ? "authority"
        : "citizen";

    localStorage.setItem("role", role);
    console.log("Login success", { email, role });
    alert(`✅ Logged in as ${role}`);
    navigate("/dashboard");
  };

  return (
    <>
      <div className={styles.wrapper}>
        <div className={styles.formcontainer}>
          <h2 className={styles.loginHeading}>Log In</h2>
          <form onSubmit={handleSubmit} className={styles.minimalForm}>
            <div className="form-floating">
              <input
                type="email"
                name="email"
                className="form-control"
                id="userEmail"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <label htmlFor="userEmail">Email</label>
            </div>

            <div className="form-floating">
              <input
                type="password"
                name="password"
                className="form-control"
                id="userPassword"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <label htmlFor="userPassword">Password</label>
            </div>

            <button className={styles.authButton} type="submit">
              Login
            </button>

            <div className={styles.authHelp}>
              Don&apos;t have an account?{" "}
              <a href="/signup" className={styles.authLink}>
                Sign Up
              </a>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default LogInTab;
