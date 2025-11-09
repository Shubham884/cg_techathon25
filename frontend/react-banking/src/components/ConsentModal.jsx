import React from "react";

export default function ConsentModal({ countryCfg, onAccept }) {
  if (!countryCfg) return null;
  return (
    <div style={{
      position:"fixed", inset:0, background:"rgba(0,0,0,0.4)", display:"flex", alignItems:"center", justifyContent:"center"
    }}>
      <div style={{ background:"#fff", padding:20, borderRadius:8, width:500 }}>
        <h3>Data Consent — {countryCfg.name}</h3>
        <p>{countryCfg.regulations.privacyNotice}</p>
        <p>Please consent to allow your data to be used for banking services (demo only).</p>
        <div style={{ marginTop: 12 }}>
          <button onClick={() => onAccept(true)}>I Consent</button>
        </div>
      </div>
    </div>
  );
}
