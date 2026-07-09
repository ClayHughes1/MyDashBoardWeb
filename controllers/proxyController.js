const { createApiClient } = require('../services/dotnetApiClient');

async function getProtectedResource(req, res) {
  // req.user populated by requireAuth middleware; original raw token also needed
  const token = req.headers.authorization.split(' ')[1];
  const client = createApiClient(token);

  try {
    const response = await client.get('/resource');
    return res.status(200).json(response.data);
  } catch (err) {
    const status = err.response?.status || 502;
    return res.status(status).json({ error: 'Failed to reach downstream API' });
  }
}

module.exports = { getProtectedResource };