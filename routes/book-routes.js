const express = require('express');
const authMiddleware = require('../middleware/auth-middleware');
const checkRole = require('../middleware/role')


//create route
const router = express.Router();
const bookController = require('../controllers/bookControllers')

//all the routes related to book
router.get('/', bookController.getAllBooks);
router.get('/:id', bookController.getSingleBook);
router.post('/add', authMiddleware, checkRole('libraryAttendant'), bookController.createBook);
router.put('/:id', authMiddleware, checkRole('libraryAttendant'), bookController.updateBook);
router.delete('/:id', authMiddleware, checkRole('libraryAttendant'), bookController.deleteBook);

// borrow and return book
router.patch('/borrow/:id', authMiddleware, checkRole('student'), bookController.borrowBook);
router.post('/return/:id', authMiddleware, checkRole('student'), bookController.returnBook);

module.exports = router;