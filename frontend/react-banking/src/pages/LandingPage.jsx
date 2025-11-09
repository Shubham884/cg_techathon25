import React from "react";
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();
  return (
    <div style={{ maxWidth: 900, margin: "40px auto", textAlign: "center" }}>
      <h1>Welcome to Multi-Country Banking</h1>
      <p>Choose an option to continue</p>

      <div style={{ display: "flex", gap: 20, justifyContent: "center", marginTop: 30 }}>
        <div style={{ padding: 20, width: 300, border: "1px solid #ddd", borderRadius: 8 }}>
          <h3>🏦 Open a bank account</h3>
          <p>Personal or SME accounts for Singapore & Hong Kong</p>
          <button onClick={() => navigate("/open-account")}>Open Account</button>
        </div>

        <div style={{ padding: 20, width: 300, border: "1px solid #ddd", borderRadius: 8 }}>
          <h3>🔑 Login / Register</h3>
          <p>Access your accounts, transfer funds</p>
          <button onClick={() => navigate("/auth")}>Login / Register</button>
        </div>
      </div>
    </div>
  );
}
