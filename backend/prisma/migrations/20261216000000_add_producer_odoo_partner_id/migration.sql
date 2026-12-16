-- El campo odooPartnerId estaba en schema.prisma pero no tenía migración.
-- Se usa IF NOT EXISTS para que no falle en bases donde ya se agregó con "prisma db push".

-- AlterTable
ALTER TABLE "Producer" ADD COLUMN IF NOT EXISTS "odooPartnerId" INTEGER;

-- CreateIndex
CREATE UNIQUE INDEX IF NOT EXISTS "Producer_odooPartnerId_key" ON "Producer"("odooPartnerId");
