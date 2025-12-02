require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const adminRoutes = require('./routes/admin');
const userRoutes = require('./routes/user');
const batchRoutes = require('./routes/batch');
const courseRoutes = require('./routes/course');

const app = express();
app.use(cors());
app.use(express.json());

// Connect DB
const mongoUri = process.env.MONGO_URL || process.env.MONGO_URI;
mongoose.connect(mongoUri, { })
  .then(() => console.log('mongodb connected'))
  .catch(err => console.error('mongodb error', err));

app.use('/api/admin', adminRoutes);
app.use('/api/auth', userRoutes); // register/login
app.use('/api/users', userRoutes); // protected user routes (same file)
app.use('/api/batches', batchRoutes);
app.use('/api/courses', courseRoutes);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log('server started at', PORT));
