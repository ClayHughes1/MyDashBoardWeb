const axios = require('axios');

function createApiClient(token) {
  const client = axios.create({
    baseURL: process.env.DOTNET_API_BASE_URL,
    timeout: 10000,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });

  client.interceptors.response.use(
    res => res,
    err => {
      if (err.response?.status === 401) {
        console.error('Token rejected by .NET API');
      }
      return Promise.reject(err);
    }
  );

  return client;
}

module.exports = { createApiClient };