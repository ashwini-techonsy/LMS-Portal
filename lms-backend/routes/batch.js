const express = require('express');
const router = express.Router();
const {
  createBatch,
  getBatches,
  getBatch,
  assignStudentToBatch,
  assignCourseToBatch
} = require('../controllers/batchController');
const auth = require("../middleware/auth");

router.post('/', auth, (req, res, next) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: "Access denied" });
  return createBatch(req, res, next);
});

router.get('/', auth, (req, res, next) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: "Access denied" });
  return getBatches(req, res, next);
});

router.get('/:id', auth, (req, res, next) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: "Access denied" });
  return getBatch(req, res, next);
});

router.post('/:batchId/add-student', auth, (req, res, next) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: "Access denied" });
  return assignStudentToBatch(req, res, next);
});

router.post('/:batchId/assign-course', auth, (req, res, next) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: "Access denied" });
  return assignCourseToBatch(req, res, next);
});

module.exports = router;
