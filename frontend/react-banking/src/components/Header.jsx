import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Header() {
  const { user, countryCfg, logout } = useAuth();
  return (
    <header style={{ background:"#fff", padding:10, borderBottom:"1px solid #eee", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
      <div style={{ fontWeight:700 }}>Multi-Country Demo</div>
      <nav style={{ display:"flex", gap:10 }}>
        <Link to="/">Home</Link>
        {user && <Link to="/dashboard">Dashboard</Link>}
        {!user && <Link to="/auth">Login</Link>}
        {user ? <button onClick={logout}>Logout</button> : null}
      </nav>
      <div>{user ? `${user.profile?.name || user.username} — ${countryCfg?.name}` : ""}</div>
    </header>
  );
}
