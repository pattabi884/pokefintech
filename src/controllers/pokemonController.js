const pokemonService = require('../services/pokemonService');

exports.catchPokemon = async (req, res) => {
  try {
    const { name } = req.body;
    const userId = req.user.id; // From token
    const pokemon = await pokemonService.createPokemon(name, userId);
    res.status(201).json(pokemon);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getMyPokemon = async (req, res) => {
  try {
    const userId = req.user.id;
    const pokemon = await pokemonService.getPokemonByTrainer(userId);
    res.json(pokemon);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deletePokemon = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const userRole = req.user.role;
    
    await pokemonService.deletePokemon(id, userId, userRole);
    res.json({ message: "Pokemon released" });
  } catch (error) {
    res.status(403).json({ error: error.message });
  }
};

// --- NEW CONTROLLERS FOR DISCOVERY ---

// 1. List all trainers
exports.listTrainers = async (req, res) => {
  try {
    const trainers = await pokemonService.getAllTrainers();
    res.json(trainers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 2. Get specific trainer's pokemon
exports.getTrainerPokemon = async (req, res) => {
  try {
    const { trainerId } = req.params;
    const pokemon = await pokemonService.getPokemonByTrainerId(trainerId);
    res.json(pokemon);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};