import React from "react";
import { useAuth } from "../context/AuthContext";
import { formatCurrency } from "../utils/validators";

export default function Dashboard() {
  const { user, countryCfg, accounts } = useAuth();

  if (!user) return <div>Please log in</div>;

  return (
    <div>
      <h2>Welcome, {user.profile.name}</h2>
      <p><strong>Country:</strong> {countryCfg.name}</p>
      <p><strong>Regulations:</strong> {countryCfg.regulations.privacyNotice}</p>

      <h3>Your accounts</h3>
      {accounts.map((a) => (
        <div key={a.acctId} className="acctCard">
          <div><strong>{a.type}</strong> — {a.acctId}</div>
          <div>Balance: {formatCurrency(a.balance, countryCfg.code)}</div>
          <details>
            <summary>Recent transactions</summary>
            <ul>
              {a.transactions.map((t) => (
                <li key={t.id}>
                  {t.date} — {t.desc} — {t.amount} {t.fee ? `(fee ${t.fee})` : ""}
                </li>
              ))}
            </ul>
          </details>
        </div>
      ))}
    </div>
  );
}
