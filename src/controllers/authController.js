
const authService = require('../services/authService');

// REGISTER
exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password || !role) {
      return res.status(400).json({ error: "All fields (name, email, password, role) are required" });
    }

    const user = await authService.register({ name, email, password, role });

    return res.status(201).json({
      message: "Registered successfully",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: role
      }
    });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

// LOGIN
exports.login = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password || !role) {
      return res.status(400).json({ error: "email, password, role are required" });
    }

    const result = await authService.login({ email, password, role });

    return res.status(200).json(result);
  } catch (err) {
    return res.status(401).json({ error: err.message });
  }
};

// REFRESH TOKEN
exports.refresh = async (req, res) => {
  try {
    const { refreshToken, role } = req.body;

    if (!refreshToken || !role) {
      return res.status(400).json({ error: "refreshToken and role required" });
    }

    const tokens = await authService.refresh({ refreshToken, role });

    return res.status(200).json(tokens);
  } catch (err) {
    return res.status(403).json({ error: err.message });
  }
};
