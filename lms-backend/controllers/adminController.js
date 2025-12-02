const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Course = require('../models/Course');

const secret = process.env.JWT_SECRET || 'secret';

// ADMIN LOGIN
const adminLogin = (req, res) => {
  const { email, password } = req.body;

  if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASS) {
    const token = jwt.sign({ role: 'admin', email }, secret, { expiresIn: '7d' });
    return res.status(200).json({ token, role: 'admin' });
  }

  return res.status(401).json({ message: 'invalid credentials' });
};

// ADD USER (by admin)
const addUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: 'Email already exists' });

    const user = await User.create({ name, email, password, role: 'user' });
    res.json({ message: 'user added successfully', user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL USERS
const getUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json({ users });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE USER
const updateUser = async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, { new: true }).select('-password');
    if (!updatedUser) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'user updated successfully', user: updatedUser });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE USER
const deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'user deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ADD COURSE
const addCourse = async (req, res) => {
  try {
    const { title, description, content } = req.body;
    const course = await Course.create({ title, description, content });
    res.json({ message: 'course added successfully', course });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ASSIGN COURSE TO USER
const assignCourse = async (req, res) => {
  try {
    const { userId, courseId } = req.body;
    const user = await User.findById(userId);
    const course = await Course.findById(courseId);
    if (!user) return res.status(404).json({ message: 'User not found' });
    if (!course) return res.status(404).json({ message: 'Course not found' });

    // prevent duplicates
    if (!user.courses.includes(courseId)) {
      user.courses.push(courseId);
      await user.save();
    }

    res.json({ message: 'course assigned successfully', user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  adminLogin,
  addUser,
  getUsers,
  updateUser,
  deleteUser,
  addCourse,
  assignCourse,
};
