const prisma = require('../../prismaClient');
const axios = require('axios');

exports.createPokemon = async (name, trainerId) => {
  // 1. Fetch data from PokeAPI
  // We use a custom User-Agent to avoid 403 errors from Cloudflare
  const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`, {
    headers: { 'User-Agent': 'PokedexApp/1.0' }
  });
  
  const data = response.data;

  // 2. Store in our DB
  return await prisma.pokemon.create({
    data: {
      name: data.name,
      pokeApiId: data.id,
      types: data.types.map(t => t.type.name),
      abilities: data.abilities.map(a => a.ability.name),
      trainerId: trainerId
    }
  });
};

exports.getPokemonByTrainer = async (trainerId) => {
  return await prisma.pokemon.findMany({
    where: { trainerId: trainerId }
  });
};

exports.deletePokemon = async (pokemonId, userId, userRole) => {
  const pokemon = await prisma.pokemon.findUnique({ where: { id: parseInt(pokemonId) } });
  
  if (!pokemon) throw new Error("Pokemon not found");

  // Logic: Trainers can only delete their own. Professors can delete anyone's.
  if (userRole === 'trainer' && pokemon.trainerId !== userId) {
    throw new Error("You can only release your own Pokemon");
  }

  return await prisma.pokemon.delete({
    where: { id: parseInt(pokemonId) }
  });
};

// --- NEW FUNCTIONS FOR DISCOVERY ---

// Get ALL trainers (so we can display the Community list)
exports.getAllTrainers = async () => {
  return await prisma.trainer.findMany({
    select: {
      id: true,
      email: true,
      name: true // We added this field recently!
    }
  });
};

// Get a SPECIFIC trainer's pokemon (so we can browse their inventory)
exports.getPokemonByTrainerId = async (trainerId) => {
  return await prisma.pokemon.findMany({
    where: { trainerId: parseInt(trainerId) }
  });
};