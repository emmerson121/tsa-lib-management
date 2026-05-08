// routes/borrowRoutes.js

const authMiddleware = require('../middleware/auth-middleware');
const checkRole = require('../middleware/role')


const express = require('express');
const router = express.Router();

const { returnBook } = require('../controllers/returnController');
const student = require('../models/student');

router.patch('/:id', authMiddleware, checkRole('student'), returnBook);

module.exports = router;