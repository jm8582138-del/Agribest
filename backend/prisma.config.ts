import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    // Se lee directo de process.env para que "npm install" (prisma generate)
    // funcione en el servidor aunque DATABASE_URL todavía no esté disponible.
    url: process.env.DATABASE_URL ?? "",
  },
});
