const jwt = require("jsonwebtoken");
const secret = process.env.JWT_SECRET || "dev_secret";

function sign(payload) {
    return jwt.sign(payload, secret, {expiresIn: '8h'})
};

function verify(token) {
    return jwt.verify(token, secret)
};

module.exports = {sign, verify};