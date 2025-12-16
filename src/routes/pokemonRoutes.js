const express = require('express');
const router = express.Router();
const pokemonController = require('../controllers/pokemonController');
const authMiddleware = require('../middleware/authMiddleware');

router.use(authMiddleware); // Protect all routes

// Existing Routes
router.post('/from-api', pokemonController.catchPokemon);
router.get('/my', pokemonController.getMyPokemon);
router.delete('/:id', pokemonController.deletePokemon);

// --- NEW ROUTES (Fixes the 404) ---

// 1. Get list of all trainers
router.get('/trainers', pokemonController.listTrainers);

// 2. Get a specific trainer's collection (for trading)
router.get('/trainer/:trainerId', pokemonController.getTrainerPokemon);

module.exports = router;