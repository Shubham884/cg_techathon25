import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const [form, setForm] = useState({ username: "", password: "" });
  const [err, setErr] = useState(null);

  function onSubmit(e) {
    e.preventDefault();
    const res = login(form);
    if (!res.ok) {
      setErr(res.msg);
      return;
    }
    setErr(null);
  }

  return (
    <div className="card">
      <h2>Bank Login</h2>
      <form onSubmit={onSubmit}>
        <label>
          Username
          <input value={form.username} onChange={(e) => setForm({...form, username: e.target.value})} />
        </label>
        <label>
          Password
          <input type="password" value={form.password} onChange={(e) => setForm({...form, password: e.target.value})} />
        </label>
        <button type="submit">Login</button>
      </form>
      <div style={{marginTop:10}}>
        <strong>Test users:</strong>
        <ul>
          <li>Country SG: <code>leeSG / passHK</code></li>
          <li>Local Id Example: <code>S1234567A</code></li>
        </ul>
        <ul>
          <li>Country HK: <code>chanHK / passHK</code></li>
          <li>Local Id Example: <code>A123456(3)</code></li>
        </ul>
      </div>
      {err && <div className="error">{err}</div>}
    </div>
  );
}
