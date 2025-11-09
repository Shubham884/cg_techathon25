function validateSingaporeNRIC(nric) {
    if (!nric) return false;
    nric = nric.toUpperCase();
    const regex = /^[STFGM]\d{7}[A-Z]$/;
    if (!regex.test(nric)) return false;
    const prefix = nric[0];
    const digits = nric.slice(1, 8).split("").map(Number);
    const checkChar = nric[8];
    const weights = [2,7,6,5,4,3,2];
    const sum = digits.reduce((acc,d,i)=>acc + d*weights[i], 0);
    let offset = 0;
    if (prefix === "T" || prefix === "G") offset = 4;
    else if (prefix === "M") offset = 3;
    const total = sum + offset;
    const remainder = total % 11;
    const ST = ["J","Z","I","H","G","F","E","D","C","B","A"];
    const FG = ["X","W","U","T","R","Q","P","N","M","L","K"];
    const expected = (prefix === "S" || prefix === "T" || prefix === "M") ? ST[remainder] : FG[remainder];
    return checkChar === expected;
  }
  
  function validateHKID(hkid) {
    if (!hkid) return false;
    hkid = hkid.toUpperCase().replace(/\(|\)/g,"");
    const regex = /^[A-Z]{1,2}\d{6}[0-9A]$/;
    if (!regex.test(hkid)) return false;
    let prefix, digits, checkChar;
    if (hkid.length === 8) {
      prefix = " " + hkid[0];
      digits = hkid.slice(1,7).split("").map(Number);
      checkChar = hkid[7];
    } else {
      prefix = hkid.slice(0,2);
      digits = hkid.slice(2,8).split("").map(Number);
      checkChar = hkid[8];
    }
    const prefixVals = prefix.split("").map(ch => ch === " " ? 36 : ch.charCodeAt(0)-55);
    const values = [...prefixVals, ...digits];
    let sum = 0;
    for (let i = 0; i < values.length; i++) sum += values[i] * (values.length + 1 - i);
    let remainder = sum % 11;
    let checkDigit = 11 - remainder;
    if (checkDigit === 11) checkDigit = 0;
    else if (checkDigit === 10) checkDigit = "A";
    return checkChar == checkDigit;
  }
  
  module.exports = { validateSingaporeNRIC, validateHKID };
  