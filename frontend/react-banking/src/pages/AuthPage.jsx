import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { COUNTRIES } from "../config/countries";
import { validateLocalId } from "../utils/validators";
import { useNavigate } from "react-router-dom";

export default function AuthPage() {
  const { login, register } = useAuth();
  const [mode, setMode] = useState("login");
  const [loginForm, setLoginForm] = useState({ username:"", password:"" });
  const [regForm, setRegForm] = useState({ username:"", password:"", country:"SG", profile:{} });
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  async function onLogin(e) {
    e.preventDefault();
    setMsg("");
    const res = login(loginForm);
    if (!res.ok) return setMsg(res.msg);
    navigate("/dashboard");
  }

  async function onRegister(e) {
    e.preventDefault();
    setMsg("");
    // minimal checks
    const { username, password, country, profile } = regForm;
    if (!username || !password) return setMsg("username & password required");
    // validate local id for personal users during registration if provided
    if (profile.localId) {
      const v = validateLocalId(country, profile.localId);
      if (!v.ok) return setMsg(v.msg);
    }
    const res = register({ username, password, country, profile });
    if (!res.ok) return setMsg(res.msg);
    setMsg("Registered successfully. You may login now.");
    setMode("login");
  }

  return (
    <div style={{ maxWidth: 700, margin: "30px auto" }}>
      <h2>Login / Register</h2>
      <div style={{ display: "flex", gap: 12 }}>
        <button onClick={()=>setMode("login")} disabled={mode==="login"}>Login</button>
        <button onClick={()=>setMode("register")} disabled={mode==="register"}>Register</button>
      </div>

      {mode==="login" ? (
        <form onSubmit={onLogin} style={{ marginTop: 16 }}>
          <div><label>Username</label><input value={loginForm.username} onChange={(e)=>setLoginForm({...loginForm, username:e.target.value})} /></div>
          <div><label>Password</label><input type="password" value={loginForm.password} onChange={(e)=>setLoginForm({...loginForm, password:e.target.value})} /></div>
          <div style={{ marginTop: 8 }}><button type="submit">Login</button></div>
        </form>
      ) : (
        <form onSubmit={onRegister} style={{ marginTop: 16 }}>
          <div><label>Username</label><input value={regForm.username} onChange={(e)=>setRegForm({...regForm, username:e.target.value})} /></div>
          <div><label>Password</label><input type="password" value={regForm.password} onChange={(e)=>setRegForm({...regForm, password:e.target.value})} /></div>

          <div>
            <label>Country</label>
            <select value={regForm.country} onChange={(e)=>setRegForm({...regForm, country:e.target.value})}>
              <option value="SG">Singapore</option>
              <option value="HK">Hong Kong</option>
            </select>
          </div>

          <div>
            <label>Full name</label>
            <input value={regForm.profile.name||""} onChange={(e)=>setRegForm({...regForm, profile:{...regForm.profile, name:e.target.value}})} />
          </div>

          <div>
            <label>{COUNTRIES[regForm.country].localIdName} (optional during register)</label>
            <input value={regForm.profile.localId||""} onChange={(e)=>setRegForm({...regForm, profile:{...regForm.profile, localId:e.target.value}})} placeholder={COUNTRIES[regForm.country].localIdName} />
          </div>

          <div style={{ marginTop: 8 }}><button type="submit">Register</button></div>
        </form>
      )}

      {msg && <div style={{ marginTop: 10 }}>{msg}</div>}
    </div>
  );
}
