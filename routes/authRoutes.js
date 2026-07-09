const express = require('express');
const rateLimit = require('express-rate-limit');
const router = express.Router();

const { login, refresh, logout } = require('../controllers/authController');
const { requireAuth } = require('../middleware/authMiddleware');
const { getProtectedResource } = require('../controllers/proxyController');

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { error: 'Too many login attempts, please try again later' },
});

router.post('/login', loginLimiter, login);
// router.post('/logout', logout);
router.post('/refresh', refresh);
router.get('/me', requireAuth, (req, res) => res.json({ user: req.user }));
router.get('/protected-resource', requireAuth, getProtectedResource);

module.exports = router;