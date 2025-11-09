import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { validateLocalId, formatCurrency } from "../utils/validators";

export default function Transfer() {
  const { user, countryCfg, accounts, transfer } = useAuth();
  const [form, setForm] = useState({ from: "", to: "", amount: "", localId: "" });
  const [msg, setMsg] = useState(null);
  const [otpSent, setOtpSent] = useState(false);
  const [personalDailyLimit, setPersonalDailyLimit] = useState(countryCfg?.transfer?.defaultDailyLimit || 0);

  useEffect(() => {
    if (accounts?.[0]) setForm(f => ({ ...f, from: accounts[0].acctId }));
  }, [accounts]);

  if (!user) return <div style={{ padding: 20 }}>Please log in</div>;

  function onSubmit(e) {
    e.preventDefault();
    setMsg(null);
    const amount = Number(form.amount);
    if (isNaN(amount) || amount <= 0) return setMsg("Enter a valid amount");

    const idValidation = validateLocalId(user.country, form.localId);
    if (!idValidation.ok) return setMsg(idValidation.msg);

    // country rules
    const cfg = countryCfg;
    if (cfg.code === "SG") {
      if (amount > cfg.transfer.fastMaxPerTxn && amount > cfg.transfer.maxPerTxn) {
        return setMsg(`Amount exceeds FAST cap ${cfg.currencySymbol}${cfg.transfer.fastMaxPerTxn} and bank cap ${cfg.currencySymbol}${cfg.transfer.maxPerTxn}`);
      }
      if (amount > personalDailyLimit) return setMsg(`Exceeds your daily limit of ${formatCurrency(personalDailyLimit, cfg.code)}`);
    }
    if (cfg.code === "HK") {
      if (amount > cfg.transfer.maxPerTxn) return setMsg(`Exceeds per-transaction limit of ${formatCurrency(cfg.transfer.maxPerTxn, cfg.code)}`);
      if (amount > personalDailyLimit) return setMsg(`Exceeds your daily limit of ${formatCurrency(personalDailyLimit, cfg.code)}`);
    }

    const needOtp = (cfg.code === "HK" && cfg.transfer.otpPolicy.alwaysRequireOtp) ||
      (cfg.code === "SG" && amount > cfg.transfer.otpPolicy.requireOtpAbove);

    if (needOtp && !otpSent) {
      setOtpSent(true);
      setMsg("OTP sent to registered mobile (simulated). Submit again to confirm.");
      return;
    }

    const res = transfer({ fromAcctId: form.from, toAcctId: form.to, amount });
    if (!res.ok) return setMsg(res.msg);
    setMsg(`Transfer successful. Fee charged: ${res.fee} ${cfg.currencySymbol}`);
    setForm({ ...form, amount: "", to: "" });
    setOtpSent(false);
  }

  return (
    <div style={{ maxWidth: 900, margin: "20px auto" }}>
      <h2>Transfer — {countryCfg.name}</h2>
      <p>Default daily limit: {countryCfg.currencySymbol}{countryCfg.transfer.defaultDailyLimit}. Per-txn caps applied.</p>

      <form onSubmit={onSubmit}>
        <div>
          <label>From Account</label>
          <select value={form.from} onChange={(e)=>setForm({...form, from:e.target.value})}>
            {accounts.map(a => <option key={a.acctId} value={a.acctId}>{a.acctId} — {a.type}</option>)}
          </select>
        </div>

        <div>
          <label>Beneficiary / To</label>
          <input value={form.to} onChange={(e)=>setForm({...form, to:e.target.value})} />
        </div>

        <div>
          <label>Amount ({countryCfg.currencySymbol})</label>
          <input value={form.amount} onChange={(e)=>setForm({...form, amount:e.target.value})} />
        </div>

        <div>
          <label>{countryCfg.localIdName}</label>
          <input value={form.localId} onChange={(e)=>setForm({...form, localId:e.target.value})} placeholder={countryCfg.localIdName} />
        </div>

        <div style={{ marginTop: 10 }}>
          <button type="submit">{otpSent ? "Confirm Transfer" : "Proceed"}</button>
        </div>
      </form>

      {msg && <div style={{ marginTop: 12 }}>{msg}</div>}
    </div>
  );
}
