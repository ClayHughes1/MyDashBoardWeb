const fs = require('fs');
const path = require('path');

const isRS256 = process.env.JWT_ALGORITHM === 'RS256';

let privateKey, publicKey;

if (isRS256) {
  privateKey = fs.readFileSync(path.join(__dirname, '../keys/private.pem'), 'utf8');
  publicKey = fs.readFileSync(path.join(__dirname, '../keys/public.pem'), 'utf8');
}

module.exports = {
  algorithm: isRS256 ? 'RS256' : 'HS256',
  signingKey: isRS256 ? privateKey : process.env.JWT_SECRET,
  publicKey: isRS256 ? publicKey : process.env.JWT_SECRET, // same value for HS256
  issuer: process.env.JWT_ISSUER,
  audience: process.env.JWT_AUDIENCE,
  expiresIn: process.env.JWT_EXPIRES_IN || '15m',
  refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
};