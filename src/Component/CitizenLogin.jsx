import React from "react";
import styles from "./VerticalTabs.module.css";

function CitizenLogin() {
  return (
    <div className={`tab-pane fade show active`} id="home" role="tabpanel">
      <form>
        <h1 class="h3 mb-3 fw-normal" style={{ textAlign: "center" }}>
          Citizen Log in{" "}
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

        <button class="btn  w-100 py-2 btn btn-success" type="submit">
          Login
        </button>
      </form>
    </div>
  );
}

export default CitizenLogin;
