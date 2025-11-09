import React from "react";
import { useAuth } from "../context/AuthContext";
import { formatCurrency } from "../utils/validators";

export default function Accounts() {
  const { accounts, countryCfg } = useAuth();
  if (!accounts) return null;
  return (
    <div>
      <h2>Accounts</h2>
      {accounts.map((acc) => (
        <div key={acc.acctId} className="acctCard">
          <div>{acc.acctId} — {acc.type}</div>
          <div>Balance: {formatCurrency(acc.balance, countryCfg.code)}</div>
        </div>
      ))}
    </div>
  );
}
