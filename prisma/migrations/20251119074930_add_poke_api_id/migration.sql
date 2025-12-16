/*
  Warnings:

  - Added the required column `pokeApiId` to the `Pokemon` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Pokemon" ADD COLUMN     "pokeApiId" INTEGER NOT NULL;
