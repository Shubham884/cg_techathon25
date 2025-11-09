import { COUNTRIES } from "../config/countries";

export function validateLocalId(countryCode, value) {
  const cfg = COUNTRIES[countryCode];
  if (!cfg) return { ok: false, msg: "Unknown country" };
  const ok = cfg.localIdRegex.test((value || "").toString().trim());
  return { ok, msg: ok ? "" : `${cfg.localIdName} invalid for ${cfg.name}` };
}

export function formatCurrency(amount, countryCode) {
  const cfg = COUNTRIES[countryCode];
  if (!cfg) return amount;
  return `${cfg.currencySymbol}${Number(amount).toLocaleString()}`;
}
