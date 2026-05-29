/*
  Warnings:

  - The `status` column on the `Driver` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- CreateEnum
CREATE TYPE "StatusDriver" AS ENUM ('vacaciones', 'franco', 'trabajando en la ciudad', 'interior', 'disponible', 'otro');

-- AlterTable
ALTER TABLE "Driver" DROP COLUMN "status",
ADD COLUMN     "status" "StatusDriver" NOT NULL DEFAULT 'disponible';
