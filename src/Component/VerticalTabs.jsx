import React from "react";
import styles from "./VerticalTabs.module.css";
import CitizenLogin from "./CitizenLogin";
import AdminLogin from "./AdminLogin";
import AuthorityLogin from "./AuthorityLogin";
const VerticalTabs = () => {
  return (
    <div className={`d-flex justify-content-center mt-5 `}>
      <div className={`d-flex align-items-start ${styles.formcontainer}`}>
        {/* Left Nav */}
        <div
          className={`nav flex-column nav-pills me-4 gap-3 ${styles.navContainer}`}
          role="tablist"
        >
          <button
            className={`nav-link active ${styles.tabButton}`}
            data-bs-toggle="pill"
            data-bs-target="#home"
            type="button"
            role="tab"
          >
            Citizen
          </button>

          <button
            className={`nav-link ${styles.tabButton}`}
            data-bs-toggle="pill"
            data-bs-target="#profile"
            type="button"
            role="tab"
          >
            Authority
          </button>

          <button
            className={`nav-link ${styles.tabButton}`}
            data-bs-toggle="pill"
            data-bs-target="#settings"
            type="button"
            role="tab"
          >
            Admin
          </button>
        </div>

        {/* Right Content */}
        <div className={`tab-content ${styles.tabcontainer}`}>
          <CitizenLogin></CitizenLogin>
          <AuthorityLogin></AuthorityLogin>
          <AdminLogin></AdminLogin>
        </div>
      </div>
    </div>
  );
};

export default VerticalTabs;
