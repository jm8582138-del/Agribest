-- CreateTable
CREATE TABLE "Planting" (
    "id" SERIAL NOT NULL,
    "crop" TEXT NOT NULL,
    "variety" TEXT,
    "plantingDate" TIMESTAMP(3),
    "phenologicalStage" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "parcelId" INTEGER NOT NULL,

    CONSTRAINT "Planting_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Planting" ADD CONSTRAINT "Planting_parcelId_fkey" FOREIGN KEY ("parcelId") REFERENCES "Parcel"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
