import { seedInsightsIntoDb } from "../src/lib/content/insights";
import { isDatabaseConfigured } from "../src/lib/db";

async function main() {
  if (!isDatabaseConfigured()) {
    console.error(
      "Erro: TURSO_DATABASE_URL não está definida. Crie .env.local com base em .env.example.",
    );
    process.exit(1);
  }

  const updateExisting = process.argv.includes("--sync");
  const result = await seedInsightsIntoDb({ updateExisting });
  console.log(
    `Seed concluído: ${result.inserted} inserido(s), ${result.updated} atualizado(s), ${result.skipped} mantido(s).`,
  );
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Erro ao executar seed dos insights:", error);
    process.exit(1);
  });
