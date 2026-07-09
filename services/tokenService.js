const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const config = require('../config/jwtConfig');

function generateAccessToken(user) {
  const payload = {
    sub: user.id,
    username: user.username,
    email: user.email,
    roles: user.roles, // .NET will read this as claims
  };

  return jwt.sign(payload, config.signingKey, {
    algorithm: config.algorithm,
    expiresIn: config.expiresIn,
    issuer: config.issuer,
    audience: config.audience,
    jwtid: crypto.randomUUID(),
  });
}

function generateRefreshToken(user) {
  return jwt.sign(
    { sub: user.id, type: 'refresh' },
    config.signingKey,
    {
      algorithm: config.algorithm,
      expiresIn: config.refreshExpiresIn,
      issuer: config.issuer,
      audience: config.audience,
    }
  );
}

function verifyToken(token) {
  return jwt.verify(token, config.publicKey, {
    algorithms: [config.algorithm],
    issuer: config.issuer,
    audience: config.audience,
  });
}

module.exports = { generateAccessToken, generateRefreshToken, verifyToken };