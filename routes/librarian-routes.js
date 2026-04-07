const express = require('express');

// create route
const router = express.Router();
const librarianController = require('../controllers/librarianController');

// all the routes related to liberian
router.get('/', librarianController.getLibrarians);
router.post('//add', librarianController.createLibrarian);

module.exports = router;