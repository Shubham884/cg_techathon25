import React, { useState } from "react";
import { COUNTRIES } from "../config/countries";
import { useNavigate } from "react-router-dom";
import { validateLocalId } from "../utils/validators";
import { useAuth } from "../context/AuthContext";

export default function AccountOpeningPage() {
  const [accountType, setAccountType] = useState(null);
  const [country, setCountry] = useState("SG");
  const [form, setForm] = useState({});
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();
  const { createAccountForCountry } = useAuth();

  const cfg = COUNTRIES[country];

  function onSubmit(e) {
    e.preventDefault();
    setMsg("");
    // basic validations
    if (!form.name || !form.email) return setMsg("Name and email required");

    if (accountType === "Personal") {
      const idVal = form.localId || "";
      const v = validateLocalId(country, idVal);
      if (!v.ok) return setMsg(v.msg);
      // mock account creation
      const accountId = `${country}-${Math.floor(Math.random()*900)+100}`;
      createAccountForCountry(country, {
        acctId: accountId,
        type: "Savings",
        balance: 0,
        currency: cfg.currency,
        currencySymbol: cfg.currencySymbol,
        transactions: [],
      });
      setMsg(`Personal account created (mock). Account ID: ${accountId}. You can now login.`);
      setTimeout(()=> navigate("/auth"), 1200);
    } else {
      // SME: require business reg no.
      if (!form.bizReg) return setMsg("Business registration number required");
      const accountId = `${country}-SME-${Math.floor(Math.random()*900)+100}`;
      createAccountForCountry(country, {
        acctId: accountId,
        type: "SME Current",
        balance: 0,
        currency: cfg.currency,
        currencySymbol: cfg.currencySymbol,
        transactions: [],
      });
      setMsg(`SME account created (mock). Account ID: ${accountId}. You can now login.`);
      setTimeout(()=> navigate("/auth"), 1200);
    }
  }

  return (
    <div style={{ maxWidth: 900, margin: "30px auto" }}>
      <h2>Open a Bank Account</h2>

      {!accountType ? (
        <div style={{ display: "flex", gap: 12 }}>
          <button onClick={() => setAccountType("Personal")}>Personal Account</button>
          <button onClick={() => setAccountType("SME")}>SME Account</button>
        </div>
      ) : (
        <form onSubmit={onSubmit} style={{ marginTop: 20 }}>
          <div>
            <label>Country</label>
            <select value={country} onChange={(e)=>{setCountry(e.target.value); setForm({});}}>
              <option value="SG">Singapore</option>
              <option value="HK">Hong Kong</option>
            </select>
          </div>

          <div>
            <label>Name</label>
            <input required value={form.name||""} onChange={(e)=>setForm({...form, name:e.target.value})} />
          </div>

          {accountType === "Personal" ? (
            <>
              <div>
                <label>{COUNTRIES[country].localIdName}</label>
                <input required value={form.localId||""} onChange={(e)=>setForm({...form, localId:e.target.value})} placeholder={COUNTRIES[country].localIdName} />
              </div>
              <div>
                <label>Date of birth</label>
                <input type="date" value={form.dob||""} onChange={(e)=>setForm({...form, dob:e.target.value})} />
              </div>
            </>
          ) : (
            <>
              <div>
                <label>{country==="SG" ? "UEN (Business Reg No.)" : "CR No. (Business Reg No.)"}</label>
                <input required value={form.bizReg||""} onChange={(e)=>setForm({...form, bizReg:e.target.value})} />
              </div>
              <div>
                <label>Owner {COUNTRIES[country].localIdName}</label>
                <input required value={form.ownerId||""} onChange={(e)=>setForm({...form, ownerId:e.target.value})} />
              </div>
            </>
          )}

          <div>
            <label>Email</label>
            <input type="email" required value={form.email||""} onChange={(e)=>setForm({...form, email:e.target.value})} />
          </div>

          <div style={{ marginTop: 12 }}>
            <button type="submit">Submit Application</button>
            <button type="button" onClick={()=>setAccountType(null)} style={{ marginLeft:10 }}>Back</button>
          </div>

          {msg && <div style={{ marginTop: 10 }}>{msg}</div>}
        </form>
      )}
    </div>
  );
}
