const express = require("express");
const router = express.Router();
const db = require("./db");
const fetch = require("node-fetch");

// middleware to verify JWT via auth-service public endpoint or shared secret
const jwt = require("jsonwebtoken");
const AUTH_SECRET = process.env.AUTH_SECRET || process.env.JWT_SECRET || null;

// simple authorize middleware: validate token locally if secret provided OR ask auth-service (for demo we support SECRET)
async function authorize(req,res,next){
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ error: "missing auth" });
  const token = auth.split(" ")[1];
  try {
    if (AUTH_SECRET) {
      const payload = jwt.verify(token, AUTH_SECRET);
      req.user = payload;
      return next();
    } else {
      // in production, call auth-service introspect endpoint (not implemented here). We'll accept token as-is for demo.
      req.user = { username: "demo", country_code: "SG" };
      return next();
    }
  } catch (err) {
    return res.status(401).json({ error: "invalid token" });
  }
}

// create new application
router.post("/create", authorize, async (req,res) => {
  const { account_type, country_code, data } = req.body;
  try {
    const { rows } = await db.query(
      "INSERT INTO applications (applicant_username, account_type, country_code, data) VALUES ($1,$2,$3,$4) RETURNING *",
      [req.user.username, account_type, country_code, data || {}]
    );
    res.json({ ok: true, application: rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "could not create" });
  }
});

// update application step (save progress)
router.put("/:id/step", authorize, async (req,res) => {
  const id = req.params.id;
  const { data, current_step, status } = req.body;
  try {
    const { rows } = await db.query(
      "UPDATE applications SET data = $1, current_step = $2, status = COALESCE($3, status) WHERE id = $4 RETURNING *",
      [data, current_step, status, id]
    );
    res.json({ ok: true, application: rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "could not update" });
  }
});

// get application
router.get("/:id", authorize, async (req,res) => {
  const id = req.params.id;
  try {
    const { rows } = await db.query("SELECT * FROM applications WHERE id = $1", [id]);
    if (!rows[0]) return res.status(404).json({ error: "not found" });
    res.json({ ok: true, application: rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "db error" });
  }
});

module.exports = router;
