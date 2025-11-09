const express = require("express");
const router = express.Router();
const db = require("./db");
const { validateSingaporeNRIC, validateHKID } = require("./validation");

// POST /kyc/validate
// body: { application_id, country_code, id_type, id_value }
router.post("/validate", async (req, res) => {
  const { application_id, country_code, id_type, id_value } = req.body;
  if (!country_code || !id_value) return res.status(400).json({ error: "missing" });

  let result = { valid: false, reason: null };
  if (country_code === "SG") {
    result.valid = validateSingaporeNRIC(id_value);
    result.reason = result.valid ? "valid nric" : "invalid nric checksum";
  } else if (country_code === "HK") {
    result.valid = validateHKID(id_value);
    result.reason = result.valid ? "valid hkid" : "invalid hkid checksum";
  } else {
    result.reason = "unsupported country";
  }

  // persist
  try {
    const { rows } = await db.query(
      "INSERT INTO kyc_requests (application_id, country_code, id_type, id_value, validation_result) VALUES ($1,$2,$3,$4,$5) RETURNING *",
      [application_id || null, country_code, id_type || null, id_value, result]
    );
    res.json({ ok: true, kyc: rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "db" });
  }
});

module.exports = router;
