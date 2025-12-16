/*
  Warnings:

  - You are about to drop the column `name` on the `Professor` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Professor" DROP COLUMN "name";

-- AlterTable
ALTER TABLE "Trainer" ADD COLUMN     "refreshToken" TEXT;
