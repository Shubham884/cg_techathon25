import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import LandingPage from "./pages/LandingPage";
import AccountOpeningPage from "./pages/AccountOpeningPage";
import AuthPage from "./pages/AuthPage";
import Dashboard from "./pages/Dashboard";
import Transfer from "./components/Transfer";
import Header from "./components/Header";
import ConsentModal from "./components/ConsentModal";

function AppInner() {
  const { user, countryCfg, consentGiven, acceptConsent } = useAuth();

  return (
    <>
      <Header />
      {!consentGiven && user && countryCfg ? (
        <ConsentModal countryCfg={countryCfg} onAccept={acceptConsent} />
      ) : null}

      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/open-account" element={<AccountOpeningPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/transfer" element={<Transfer />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppInner />
      </BrowserRouter>
    </AuthProvider>
  );
}
