// routes/borrowRoutes.js

const authMiddleware = require('../middleware/auth-middleware');
const checkRole = require('../middleware/role')


const express = require('express');
const router = express.Router();

const { borrowBook } = require('../controllers/borrowController');
const student = require('../models/student');

router.post('/:id', authMiddleware, checkRole('student'), borrowBook);

module.exports = router;