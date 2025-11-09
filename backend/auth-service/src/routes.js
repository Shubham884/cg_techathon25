const express = require("express");
const router = express.Router();
const db = require("./db");
const bcrypt = require("bcrypt");
const { sign } = require("./jwt");

// register
router.post("/register", async (req, res) => {
    const { username, password, country_code, profile} = req.body;
    if(!username || !password)
        return res.status(400).json({ error: "username/password required" });
    const hash = await bcrypt.hash(password, 10);
    try{
        const { rows } = await db.query(
            "INSERT INTO users (username, password_hash, country_code, profile) VALUES ($1 $2 $3 $4) RETURNING id, username, country_code, profile",
            [username, hash, country_code, profile || null]
        );
        res.json({ok: true, user: rows[0]});
    }catch(err){
        console.error(err);
        res.status(400).json({error: "username already exists"});
    }
})