const express = require('express');

//create route
const router = express.Router();
const authorController = require('../controllers/authorController')


//all the routes related to author
router.get('/', authorController.getAuthors);
router.get('/:id', authorController.getAuthor);
router.post('/add', authorController.createAuthor);
router.put('/:id', authorController.updateAuthor);
router.delete('/:id', authorController.deleteAuthor);

module.exports = router;