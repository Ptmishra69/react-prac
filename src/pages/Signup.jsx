import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

const Signup = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "yes",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    // redirect with data
    navigate("/account", { state: form });
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Create your PopX account</h2>

        <input name="name" placeholder="Full Name*" onChange={handleChange} />
        <input name="phone" placeholder="Phone number*" onChange={handleChange} />
        <input name="email" placeholder="Email address*" onChange={handleChange} />
        <input name="password" type="password" placeholder="Password*" onChange={handleChange} />
        <input name="company" placeholder="Company name" onChange={handleChange} />

        <div className="radio-group">
          <p>Are you an Agency?*</p>
          <label>
            <input
              type="radio"
              name="agency"
              value="yes"
              checked={form.agency === "yes"}
              onChange={handleChange}
            />
            Yes
          </label>
          <label>
            <input
              type="radio"
              name="agency"
              value="no"
              checked={form.agency === "no"}
              onChange={handleChange}
            />
            No
          </label>
        </div>

        <button className="btn primary" onClick={handleSubmit}>
          Create Account
        </button>
      </div>
    </div>
  );
};

export default Signup;