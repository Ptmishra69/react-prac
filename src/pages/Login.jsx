import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = () => {
    // simulate login success → redirect to account page
    navigate("/account", {
      state: {
        name: "Marry Doe", // you can replace later with backend data
        email: form.email,
      },
    });
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Signin to your PopX account</h2>

        <p className="subtext">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>

        <input
          name="email"
          placeholder="Email Address"
          onChange={handleChange}
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <button className="btn primary" onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  );
};

export default Login;