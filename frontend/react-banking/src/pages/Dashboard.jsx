import React from "react";
import { useAuth } from "../context/AuthContext";
import { formatCurrency } from "../utils/validators";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const { user, countryCfg, accounts } = useAuth();
  if (!user) return <div style={{ padding: 20 }}>Please login to see dashboard.</div>;

  return (
    <div style={{ maxWidth: 900, margin: "20px auto" }}>
      <h2>Welcome, {user.profile.name}</h2>
      <p><strong>Country:</strong> {countryCfg?.name}</p>
      <p><strong>Regulation summary:</strong> {countryCfg?.regulations.privacyNotice}</p>

      <h3>Your accounts</h3>
      {accounts.map(a => (
        <div key={a.acctId} style={{ border:"1px solid #eee", padding:12, marginBottom:8, borderRadius:6 }}>
          <div><strong>{a.type}</strong> — {a.acctId}</div>
          <div>Balance: {formatCurrency(a.balance, countryCfg.code)}</div>
          <details>
            <summary>Recent transactions</summary>
            <ul>
              {a.transactions.map(t => <li key={t.id}>{t.date} — {t.desc} — {t.amount} {t.fee ? `(fee ${t.fee})` : ""}</li>)}
            </ul>
          </details>
        </div>
      ))}

      <div style={{ marginTop: 12 }}>
        <Link to="/transfer"><button>Make a Transfer</button></Link>
      </div>
    </div>
  );
}
