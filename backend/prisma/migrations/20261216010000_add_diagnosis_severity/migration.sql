-- Prioridad del diagnóstico (Baja, Media, Alta) que se muestra en la pantalla Diagnóstico.
ALTER TABLE "Diagnosis" ADD COLUMN IF NOT EXISTS "severity" TEXT NOT NULL DEFAULT 'Media';
