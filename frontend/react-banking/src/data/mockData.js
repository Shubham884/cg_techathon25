import { COUNTRIES } from "../config/countries";

export const MOCK_USERS = [
  {
    username: "leeSG",
    password: "passSG",
    country: "SG",
    profile: { name: "Lee Wei", nricFin: "S1234567A", dob: "1990-05-12", singpassEligible: true },
    consentGiven: false,
  },
  {
    username: "chanHK",
    password: "passHK",
    country: "HK",
    profile: { name: "Chan Tai Man", hkid: "A123456(3)", dob: "1988-11-03", address: "12 Nathan Road" },
    consentGiven: false,
  },
];

export const MOCK_ACCOUNTS = {
  SG: [
    {
      acctId: "SG-001",
      type: "Savings",
      balance: 120000,
      currency: COUNTRIES.SG.currency,
      currencySymbol: COUNTRIES.SG.currencySymbol,
      transactions: [
        { id: 1, date: "2025-09-20", desc: "Salary", amount: 10000 },
        { id: 2, date: "2025-09-22", desc: "Utilities", amount: -300 },
      ],
    },
  ],
  HK: [
    {
      acctId: "HK-101",
      type: "Current",
      balance: 90000,
      currency: COUNTRIES.HK.currency,
      currencySymbol: COUNTRIES.HK.currencySymbol,
      transactions: [
        { id: 1, date: "2025-09-19", desc: "Client Payment", amount: 20000 },
        { id: 2, date: "2025-09-23", desc: "Dining", amount: -500 },
      ],
    },
  ],
};
