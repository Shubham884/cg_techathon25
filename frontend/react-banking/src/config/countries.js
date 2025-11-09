export const COUNTRIES = {
  SG: {
    code: "SG",
    name: "Singapore (Standard Chartered style)",
    localIdName: "NRIC / FIN",
    localIdRegex: /^[STFG]\d{7}[A-Z]$/,
    currency: "SGD",
    currencySymbol: "S$",
    transfer: {
      fastMaxPerTxn: 50000,
      maxPerTxn: 200000,
      defaultDailyLimit: 5000,
      personalDailyLimitCap: 200000,
      feePercent: 0.001,
      otpPolicy: { requireOtpAbove: 50000, alwaysRequireOtp: false },
    },
    regulations: {
      kycRequiredFields: ["name", "nricFin", "dob"],
      privacyNotice:
        "PDPA (Singapore) applies. SingPass/MyInfo may be used for identity verification for Citizens/PRs.",
      singpassAvailable: true,
    },
  },

  HK: {
    code: "HK",
    name: "Hong Kong (Standard Chartered style)",
    localIdName: "HKID",
    localIdRegex: /^[A-Z]{1,2}\d{6}\([0-9A]\)$/,
    currency: "HKD",
    currencySymbol: "HK$",
    transfer: {
      maxPerTxn: 100000,
      defaultDailyLimit: 300000,
      personalDailyLimitCap: 2000000,
      feePercent: 0.0015,
      otpPolicy: { alwaysRequireOtp: true },
    },
    regulations: {
      kycRequiredFields: ["name", "hkid", "address", "dob"],
      privacyNotice: "PDPO (HK) applies. HKID recommended for mobile account opening.",
      mobileAccountOpening: true,
    },
  },
};
