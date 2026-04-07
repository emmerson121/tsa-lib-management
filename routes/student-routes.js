const express = require('express');

//create route
const router = express.Router();
const studentController = require('../controllers/studentController')


//all the routes related to student
router.get('/', studentController.getStudents);
router.get('/:id', studentController.getStudent);
router.post('/add', studentController.createStudent);

module.exports = router;