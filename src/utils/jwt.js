const jwt = require('jsonwebtoken');

const SECRET = process.env.JWT_SECRET || 'changeme';

const sign = (payload, opts = { expiresIn: '1d' }) => jwt.sign(payload, SECRET, opts);
const verify = (token) => jwt.verify(token, SECRET);

module.exports = { sign, verify };
