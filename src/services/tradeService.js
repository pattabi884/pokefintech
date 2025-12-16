const prisma = require('../../prismaClient');

// 1. PROPOSE A TRADE (The "Contract")
exports.proposeTrade = async (senderId, receiverId, senderPokemonId, receiverPokemonId) => {
  // Logic Check: Cannot trade with yourself
  if (parseInt(senderId) === parseInt(receiverId)) {
    throw new Error("Cannot trade with yourself");
  }

  // Logic Check: Verify Sender owns the Pokémon
  const senderPokemon = await prisma.pokemon.findUnique({ where: { id: senderPokemonId } });
  if (!senderPokemon || senderPokemon.trainerId !== senderId) {
    throw new Error("You don't own this Pokémon!");
  }

  // Logic Check: Verify Receiver owns the Pokémon
  const receiverPokemon = await prisma.pokemon.findUnique({ where: { id: receiverPokemonId } });
  if (!receiverPokemon || receiverPokemon.trainerId !== receiverId) {
    throw new Error("The other trainer doesn't own that Pokémon anymore.");
  }

  // Create the Pending Trade
  return await prisma.trade.create({
    data: {
      senderId,
      receiverId,
      senderPokemonId,
      receiverPokemonId,
      status: 'PENDING'
    },
    include: {
      sender: { select: { email: true } },
      receiver: { select: { email: true } }
    }
  });
};

// 2. GET PENDING TRADES (The "Inbox")
exports.getPendingTrades = async (userId) => {
  return await prisma.trade.findMany({
    where: {
      OR: [
        { senderId: userId },
        { receiverId: userId }
      ],
      status: 'PENDING'
    },
    include: {
      sender: { select: { email: true } },
      receiver: { select: { email: true } },
      // Optional: If you want details about the Pokemon being traded
      // senderPokemon: true,
      // receiverPokemon: true
    }
  });
};

// 3. EXECUTE TRADE (The "Atomic Transaction")
exports.executeTrade = async (tradeId, executorId) => {
  // Start a Transaction (ACID)
  return await prisma.$transaction(async (tx) => {
    
    // A. Get the Trade
    const trade = await tx.trade.findUnique({ where: { id: parseInt(tradeId) } });

    if (!trade) throw new Error("Trade not found");
    if (trade.status !== 'PENDING') throw new Error("Trade is already finished");

    // B. Security: Only Receiver can accept
    if (trade.receiverId !== executorId) {
      throw new Error("Only the receiver can accept this trade");
    }

    // C. Verify Ownership Again (Locking Phase)
    const senderMon = await tx.pokemon.findUnique({ where: { id: trade.senderPokemonId } });
    const receiverMon = await tx.pokemon.findUnique({ where: { id: trade.receiverPokemonId } });

    if (senderMon.trainerId !== trade.senderId) throw new Error("Sender no longer owns the Pokémon.");
    if (receiverMon.trainerId !== trade.receiverId) throw new Error("Receiver no longer owns the Pokémon.");

    // D. THE SWAP
    // Move Sender's Mon -> Receiver
    await tx.pokemon.update({
      where: { id: trade.senderPokemonId },
      data: { trainerId: trade.receiverId }
    });

    // Move Receiver's Mon -> Sender
    await tx.pokemon.update({
      where: { id: trade.receiverPokemonId },
      data: { trainerId: trade.senderId }
    });

    // E. Close the Contract
    const completedTrade = await tx.trade.update({
      where: { id: trade.id },
      data: { status: 'COMPLETED' }
    });

    return completedTrade;
  });
};