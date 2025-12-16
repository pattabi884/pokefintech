/*
  Warnings:

  - Added the required column `name` to the `Professor` table without a default value. This is not possible if the table is not empty.
  - Added the required column `name` to the `Trainer` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Professor" ADD COLUMN     "name" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Trainer" ADD COLUMN     "name" TEXT NOT NULL;
