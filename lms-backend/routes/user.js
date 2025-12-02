const express = require('express');
const router = express.Router();
const {login,register,me} = require('../controllers/userController');
const auth = require('../middleware/auth');
const Course = require('../models/Course');

// register and login
router.post('/register', register);
router.post('/login', login);

// user protected routes
router.get('/me', auth, me);

router.get('/courses', async (req, res) => {
  const courses = await Course.find();
  res.json({ courses });
});


module.exports = router;
