import React from "react";
import { useAuth } from "../context/AuthContext";

export default function Header({ onNav }) {
  const { user, countryCfg, logout } = useAuth();
  return (
    <header className="header">
      <div className="brand">MultiCountry Bank</div>
      <nav>
        <button onClick={() => onNav("dashboard")}>Dashboard</button>
        <button onClick={() => onNav("accounts")}>Accounts</button>
        <button onClick={() => onNav("transfer")}>Transfer</button>
      </nav>
      <div className="user">
        {user ? (
          <>
            <div>
              <strong>{user.profile.name}</strong> — <em>{countryCfg?.name}</em>
            </div>
            <button onClick={logout}>Logout</button>
          </>
        ) : null}
      </div>
    </header>
  );
}
