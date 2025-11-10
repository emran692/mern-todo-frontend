import React from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar({ email }) {
  const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };
  return (
    <div className="top-row" style={{marginBottom:12}}>
      <div style={{fontFamily:"VT323, monospace", color:"var(--accent)", letterSpacing:1}}>TASK LOG</div>
      <div className="top-right">
        <div className="email-pill">{email}</div>
        <button className="small-red" onClick={logout}>LOGOUT</button>
      </div>
    </div>
  );
}
