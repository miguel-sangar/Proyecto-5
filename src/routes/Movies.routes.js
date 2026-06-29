const express = require('express');
const router = express.Router();
const MoviesController = require('../controllers/Movies.controllers');

router.get('/', MoviesController.getMovie);
router.get('/:id', MoviesController.getMovieById);
router.post('/', MoviesController.createMovie);
router.delete('/:id', MoviesController.deleteMovie);
router.put('/:id', MoviesController.updateMovie);

module.exports = router;