const jwt = require('jsonwebtoken');
const User = require('../models/User');

const secret = process.env.JWT_SECRET || 'secret';

// REGISTER
const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: 'Email already registered' });

    const user = await User.create({ name, email, password, role: 'user' });
    const token = jwt.sign({ id: user._id, role: user.role }, secret, { expiresIn: '7d' });
    res.status(201).json({ token, role: user.role });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// LOGIN
const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  if (user.password !== password) return res.status(401).json({ message: 'Invalid credentials' });

  const token = jwt.sign({ id: user._id, role: user.role }, secret, { expiresIn: '7d' });
  res.json({ token, role: user.role });
};

// Get current user info (protected)
const me = async (req, res) => {
  try {
    const id = req.user.id;
    const user = await User.findById(id).populate('courses');
    if (!user) return res.status(404).json({ message: 'User not found' });
    const userSafe = user.toObject();
    delete userSafe.password;
    res.json({ user: userSafe });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  register,
  login,
  me
};
