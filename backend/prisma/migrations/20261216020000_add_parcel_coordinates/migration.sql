-- Coordenadas de la parcela (latitud y longitud) para mostrarla en el mapa del Panel.
ALTER TABLE "Parcel" ADD COLUMN IF NOT EXISTS "latitude" DOUBLE PRECISION;
ALTER TABLE "Parcel" ADD COLUMN IF NOT EXISTS "longitude" DOUBLE PRECISION;

-- Si la ubicación ya estaba escrita como "latitud,longitud", se copian las coordenadas.
UPDATE "Parcel"
SET "latitude" = split_part(regexp_replace("location", '\s', '', 'g'), ',', 1)::DOUBLE PRECISION,
    "longitude" = split_part(regexp_replace("location", '\s', '', 'g'), ',', 2)::DOUBLE PRECISION
WHERE "latitude" IS NULL
  AND "location" ~ '^\s*-?\d+(\.\d+)?\s*,\s*-?\d+(\.\d+)?\s*$';