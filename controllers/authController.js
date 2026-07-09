const bcrypt = require('bcrypt');
const { findByUsername, recordFailedAttempt, resetFailedAttempts } = require('../models/userStore');
const { generateAccessToken, generateRefreshToken, verifyToken } = require('../services/tokenService');


async function login(req, res) {
console.log("login");
    const { username, password } = req.body;

    if (!username || !password) {
        return res.json({
            success: false,
            error: "Username and password are required."
        });
    }

    try {

        const response = await fetch(
            `${process.env.DOTNET_API_BASE_URL}/api/authenticate`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username,
                    password
                })
            }
        );

        console.log("Response:",response);

        const result = await response.json();
        console.log("Results:",result);

        if (!response.ok) {
            return res.json({
                success: false,
                error: result.error
            });
        }

        req.session.accessToken = result.accessToken;
        req.session.user = result.user;

        return res.json({
            success: true,
            username: result.user.username
        });

    }
    catch (err) {

        console.error(err);

        return res.json({
            success: false,
            error: "Authentication service unavailable."
        });

    }
}

async function refresh(req, res) {
  const token = req.cookies?.refreshToken;
  if (!token) return res.status(401).json({ error: 'No refresh token provided' });

  try {
    const decoded = verifyToken(token);
    if (decoded.type !== 'refresh') throw new Error('Not a refresh token');

    const user = await findByUsername(decoded.sub); // adapt to lookup by id in real DB
    if (!user || !user.isActive) return res.status(401).json({ error: 'User no longer valid' });

    const accessToken = generateAccessToken(user);
    return res.status(200).json({ accessToken, expiresIn: 900 });
  } catch {
    return res.status(401).json({ error: 'Invalid or expired refresh token' });
  }
}

// function logout(req, res) {
//     console.log("In the authRoute controller logout function");
//   res.clearCookie('refreshToken');
//     console.log("logging out");
//     delete req.session.user;
//     req.session.user = "";
//     res.json({ success: true });
//   return res.status(200).json({ message: 'Logged out' });
// }
//, logout 

module.exports = { login, refresh };