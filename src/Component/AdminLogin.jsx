import React, { useState } from "react";
import styles from "./VerticalTabs.module.css";

const AdminLogin = () => {
  const [data, setData] = useState({
    username: "",
    password: "",
    secretCode: "",
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    console.log("Admin Login Data:", data);

    // Dummy validation (replace with backend)
    if (data.secretCode !== "ADMIN@123") {
      alert("Invalid Admin Secret Code");
      return;
    }

    alert("Admin Authenticated Successfully");
  };

  return (
    <div className="tab-pane fade" id="settings" role="tabpanel">
      <form onSubmit={handleLogin}>
        <h1 class="h3 mb-3 fw-normal" style={{ textAlign: "center" }}>
          Admin Log in
        </h1>
        <div class="form-floating">
          <input
            type="email"
            class={`form-control ${styles.inputs}`}
            id="floatingInput"
            placeholder="name@example.com"
          />
          <label for="floatingInput">Email address</label>
        </div>
        <div class="form-floating">
          <input
            type="password"
            class={`form-control ${styles.inputs}`}
            id="floatingPassword"
            placeholder="Password"
          />
          <label for="floatingPassword">Password</label>
        </div>
        <div class="form-floating">
          <input
            type="password"
            name="secretCode"
            id="secretCode"
            placeholder="Admin Secret Code"
            required
            onChange={handleChange}
            class={`form-control ${styles.inputs}`}
          />
          <label for="secretcode">Admin Secret Code</label>
        </div>
        <button class="btn btn-success w-100 py-2" type="submit">
          Login
        </button>
      </form>
    </div>
  );
};

export default AdminLogin;
