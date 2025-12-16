const express = require('express');
const router = express.Router();
const tradeController = require('../controllers/tradeController');
const authMiddleware = require('../middleware/authMiddleware');

// All routes here require you to be logged in
router.use(authMiddleware);

// POST /trade/offer -> Create a new proposal
router.post('/offer', tradeController.createOffer);

// GET /trade/pending -> See my inbox
router.get('/pending', tradeController.getMyTrades);

// POST /trade/:id/accept -> Execute the ACID transaction
router.post('/:id/accept', tradeController.acceptTrade);

module.exports = router;