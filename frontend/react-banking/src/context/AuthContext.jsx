import React, { createContext, useContext, useState } from "react";
import { MOCK_USERS, MOCK_ACCOUNTS } from "../data/mockData";
import { COUNTRIES } from "../config/countries";

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  // in-memory copies to simulate persistence within session
  const [users, setUsers] = useState([...MOCK_USERS]);
  const [accountsByCountry, setAccountsByCountry] = useState({ ...MOCK_ACCOUNTS });

  const [user, setUser] = useState(null); // authenticated user object
  const [countryCfg, setCountryCfg] = useState(null);
  const [accounts, setAccounts] = useState([]);
  const [consentGiven, setConsentGiven] = useState(false);

  function login({ username, password }) {
    const found = users.find((u) => u.username === username && u.password === password);
    if (!found) return { ok: false, msg: "Invalid credentials" };
    const cfg = COUNTRIES[found.country];
    setUser({ username: found.username, country: found.country, profile: found.profile, consentGiven: found.consentGiven });
    setCountryCfg(cfg);
    setAccounts(accountsByCountry[found.country] ? JSON.parse(JSON.stringify(accountsByCountry[found.country])) : []);
    setConsentGiven(Boolean(found.consentGiven));
    return { ok: true };
  }

  function logout() {
    setUser(null);
    setCountryCfg(null);
    setAccounts([]);
    setConsentGiven(false);
  }

  function register({ username, password, country, profile }) {
    if (users.find((u) => u.username === username)) {
      return { ok: false, msg: "Username already exists" };
    }
    const newUser = { username, password, country, profile, consentGiven:false };
    setUsers((prev) => [...prev, newUser]);
    return { ok: true };
  }

  function createAccountForCountry(country, account) {
    setAccountsByCountry((prev) => {
      const copy = { ...prev };
      copy[country] = copy[country] ? [...copy[country], account] : [account];
      // if current logged in user is of this country, refresh accounts
      if (user && user.country === country) {
        setAccounts(copy[country].map((a) => JSON.parse(JSON.stringify(a))));
      }
      return copy;
    });
  }

  // perform transfer (mock). Returns {ok, fee, msg}
  function transfer({ fromAcctId, toAcctId, amount }) {
    if (!user) return { ok: false, msg: "Not authenticated" };
    const cfg = countryCfg;
    if (!cfg) return { ok: false, msg: "Country config missing" };
    if (amount <= 0) return { ok: false, msg: "Amount must be positive" };

    const acctIndex = accounts.findIndex((a) => a.acctId === fromAcctId);
    if (acctIndex < 0) return { ok: false, msg: "Source account not found" };
    if (accounts[acctIndex].balance < amount) return { ok: false, msg: "Insufficient funds" };

    // check per transaction max
    const perTxnMax = cfg.transfer.maxPerTxn || cfg.transfer.fastMaxPerTxn || 999999999;
    if (amount > perTxnMax) {
      return { ok: false, msg: `Amount exceeds per-transaction limit of ${cfg.currencySymbol}${perTxnMax}` };
    }

    // fee
    const fee = Math.ceil(amount * cfg.transfer.feePercent);
    const totalDebit = amount + fee;

    const newAccounts = JSON.parse(JSON.stringify(accounts));
    newAccounts[acctIndex].balance -= totalDebit;
    newAccounts[acctIndex].transactions.unshift({
      id: Date.now(),
      date: new Date().toISOString().slice(0, 10),
      desc: `Transfer to ${toAcctId}`,
      amount: -amount,
      fee,
    });

    setAccounts(newAccounts);
    // also update global accountsByCountry so changes persist for this session
    setAccountsByCountry((prev) => ({ ...prev, [user.country]: newAccounts }));
    return { ok: true, fee };
  }

  function acceptConsent() {
    setConsentGiven(true);
    // also persist on user entry
    setUsers((prev) =>
      prev.map((u) => (u.username === user.username ? { ...u, consentGiven: true } : u))
    );
    setUser((u) => ({ ...u, consentGiven: true }));
  }

  return (
    <AuthContext.Provider value={{
      user, countryCfg, accounts, users,
      login, logout, register, createAccountForCountry, transfer, acceptConsent,
      consentGiven, setConsentGiven
    }}>
      {children}
    </AuthContext.Provider>
  );
}
