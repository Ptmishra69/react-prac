import React from "react";
import { useLocation } from "react-router-dom";
import "./Account.css";

const Account = () => {
  const { state } = useLocation();

  return (
    <div className="container">
      <div className="card account-card">
        
        <h2>Account Settings</h2>
        <hr />

        <div className="profile">
          <div className="avatar">
            <img
              src="https://randomuser.me/api/portraits/women/44.jpg"
              alt="profile"
            />
            <div className="camera">📷</div>
          </div>

          <div>
            <h3>{state?.name || "User Name"}</h3>
            <p>{state?.email || "user@email.com"}</p>
          </div>
        </div>

        <p className="description">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat,
          Sed Diam
        </p>

      </div>
    </div>
  );
};

export default Account;