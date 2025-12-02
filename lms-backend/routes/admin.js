const express = require('express');
const router = express.Router();
const {addCourse,adminLogin,deleteUser,updateUser,addUser,assignCourse,getUsers} = require('../controllers/adminController');
const auth = require('../middleware/auth');

// public admin login
router.post('/login', adminLogin);

// admin-protected routes below - require token and role === admin
router.post('/add-user', auth, async (req, res, next) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
  return addUser(req, res, next);
});

router.get('/users', auth, async (req, res, next) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
  return getUsers(req, res, next);
});

router.put('/user/:id', auth, async (req, res, next) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
  return updateUser(req, res, next);
});

router.delete('/user/:id', auth, async (req, res, next) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
  return deleteUser(req, res, next);
});

router.post('/add-course', auth, async (req, res, next) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
  return addCourse(req, res, next);
});

router.post('/assign-course', auth, async (req, res, next) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
  return assignCourse(req, res, next);
});

router.get('/courses', auth, async (req, res) => {
  if (req.user.role !== 'admin')
    return res.status(403).json({ message: 'Forbidden' });

  const Course = require('../models/Course');
  const courses = await Course.find();
  res.json({ courses });
});

module.exports = router;
