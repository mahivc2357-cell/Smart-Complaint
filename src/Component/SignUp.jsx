import { useState } from "react";
import styles from "./SignUpTab.module.css";
const SignUp = () => {
  const [role, setRole] = useState("citizen");

  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    role: "citizen",

    // Citizen
    address: "",
    city: "",
    ward: "",
    idProof: "",

    // Authority
    department: "",
    designation: "",
    employeeId: "",

    // Admin
    adminLevel: "",
    adminCode: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRoleChange = (e) => {
    setRole(e.target.value);
    setForm({ ...form, role: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Signup Data:", form);
  };

  return (
    <div class={`container d-flex justify-content-center `}>
      <div className={`max-w-md mx-auto p-6 shadow rounded ${styles.forms}`}>
        <h2 className="text-xl font-bold mb-4 text-center">
          Smart Civic Complaint – Signup
        </h2>

        <form onSubmit={handleSubmit}>
          {/* Common Fields */}
          <Input label="Full Name" name="name" onChange={handleChange} />
          <Input
            label="Email"
            type="email"
            name="email"
            onChange={handleChange}
          />
          <Input label="Mobile Number" name="mobile" onChange={handleChange} />
          <Input
            label="Password"
            type="password"
            name="password"
            onChange={handleChange}
          />

          {/* Role Selection */}
          <div className="mb-4">
            <label className="block mb-1 font-medium">Select Role</label>
            <select
              name="role"
              value={role}
              onChange={handleRoleChange}
              className="w-full border px-3 py-2 rounded"
            >
              <option value="citizen">Citizen</option>
              <option value="authority">Authority</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          {/* Citizen Fields */}
          {role === "citizen" && (
            <>
              <Input label="Address" name="address" onChange={handleChange} />
              <Input label="City" name="city" onChange={handleChange} />
              <Input label="Ward / Zone" name="ward" onChange={handleChange} />
              <Input
                label="ID Proof Number"
                name="idProof"
                onChange={handleChange}
              />
            </>
          )}

          {/* Authority Fields */}
          {role === "authority" && (
            <>
              <Input
                label="Department"
                name="department"
                onChange={handleChange}
              />
              <Input
                label="Designation"
                name="designation"
                onChange={handleChange}
              />
              <Input
                label="Employee ID"
                name="employeeId"
                onChange={handleChange}
              />
            </>
          )}

          {/* Admin Fields */}
          {role === "admin" && (
            <>
              <Input
                label="Employee ID"
                name="employeeId"
                onChange={handleChange}
              />

              <div className="mb-4">
                <label className="block mb-1 font-medium">Admin Level</label>
                <select
                  name="adminLevel"
                  onChange={handleChange}
                  className="w-full border px-3 py-2 rounded"
                >
                  <option value="">Select Level</option>
                  <option value="super">Super Admin</option>
                  <option value="sub">Sub Admin</option>
                </select>
              </div>

              <Input
                label="Admin Secret Code"
                name="adminCode"
                onChange={handleChange}
              />
            </>
          )}
          <div className="d-flex justify-content-center">
            <button class="btn btn-success w-50 py-2">Create Account</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const Input = ({ label, type = "text", name, onChange }) => (
  <div className="mb-4">
    <label className="block mb-1 font-medium">{label}</label>
    <input
      type={type}
      name={name}
      required
      onChange={onChange}
      className={`form-control ${styles.inputs}`}
    />
  </div>
);

export default SignUp;
