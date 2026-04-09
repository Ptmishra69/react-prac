import React from "react";
import { useNavigate } from "react-router-dom";
import "./Welcome.css";

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div className="wrapper">
      <div className="phone">
        <div className="bottom-content">
          <h1>Welcome to PopX</h1>

          <p>
            Lorem ipsum dolor sit amet,<br />
            consectetur adipiscing elit,
          </p>

          <button
            className="btn primary"
            onClick={() => navigate("/signup")}
          >
            Create Account
          </button>

          <button
            className="btn secondary"
            onClick={() => navigate("/login")}
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Welcome;