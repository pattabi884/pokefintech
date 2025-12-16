/*
  Warnings:

  - You are about to drop the column `name` on the `Trainer` table. All the data in the column will be lost.
  - You are about to drop the column `refreshToken` on the `Trainer` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Trainer" DROP COLUMN "name",
DROP COLUMN "refreshToken";

-- CreateTable
CREATE TABLE "Trade" (
    "id" SERIAL NOT NULL,
    "senderId" INTEGER NOT NULL,
    "receiverId" INTEGER NOT NULL,
    "senderPokemonId" INTEGER NOT NULL,
    "receiverPokemonId" INTEGER NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'PENDING',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Trade_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Trade" ADD CONSTRAINT "Trade_senderId_fkey" FOREIGN KEY ("senderId") REFERENCES "Trainer"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Trade" ADD CONSTRAINT "Trade_receiverId_fkey" FOREIGN KEY ("receiverId") REFERENCES "Trainer"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
