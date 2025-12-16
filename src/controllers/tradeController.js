const tradeService = require('../services/tradeService');

exports.createOffer = async (req, res) => {
  try {
    // Security: Sender is ALWAYS the person logged in (from token)
    const senderId = req.user.id;
    
    // Inputs from the frontend form
    const { receiverId, senderPokemonId, receiverPokemonId } = req.body;

    const trade = await tradeService.proposeTrade(
      parseInt(senderId), 
      parseInt(receiverId), 
      parseInt(senderPokemonId), 
      parseInt(receiverPokemonId)
    );

    res.status(201).json(trade);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getMyTrades = async (req, res) => {
  try {
    const userId = req.user.id;
    const trades = await tradeService.getPendingTrades(parseInt(userId));
    res.json(trades);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.acceptTrade = async (req, res) => {
  try {
    // Security: We need to know who is clicking "Accept"
    const executorId = req.user.id;
    const { id } = req.params; // Trade ID from URL

    const result = await tradeService.executeTrade(id, parseInt(executorId));
    
    res.json({ message: "Trade successful!", trade: result });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};