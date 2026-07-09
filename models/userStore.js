const bcrypt = require('bcrypt');

// Demo in-memory store — replace with a real database (Postgres, MongoDB, etc.)
const users = [
  {
    id: '1',
    username: 'admin',
    email: 'jdoe@example.com',
    passwordHash: bcrypt.hashSync('password123', 10),
    roles: ['User'],
    isActive: true,
    failedLoginAttempts: 0,
    lockedUntil: null,
  },
];

async function findByUsername(username) {
  return users.find(u => u.username.toLowerCase() === username.toLowerCase()) || null;
}

async function recordFailedAttempt(userId) {
  const user = users.find(u => u.id === userId);
  if (!user) return;
  user.failedLoginAttempts += 1;
  if (user.failedLoginAttempts >= 5) {
    user.lockedUntil = Date.now() + 15 * 60 * 1000; // lock 15 min
  }
}

async function resetFailedAttempts(userId) {
  const user = users.find(u => u.id === userId);
  if (!user) return;
  user.failedLoginAttempts = 0;
  user.lockedUntil = null;
}

module.exports = { findByUsername, recordFailedAttempt, resetFailedAttempts };