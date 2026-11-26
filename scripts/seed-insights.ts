import { seedInsightsIntoDb } from "../src/lib/content/insights";
import { isDatabaseConfigured } from "../src/lib/db";

async function main() {
  if (!isDatabaseConfigured()) {
    console.error(
      "Erro: TURSO_DATABASE_URL não está definida. Crie .env.local com base em .env.example.",
    );
    process.exit(1);
  }

  const result = await seedInsightsIntoDb();
  console.log(
    `Seed concluído: ${result.inserted} artigo(s) inserido(s), ${result.skipped} já existente(s).`,
  );
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Erro ao executar seed dos insights:", error);
    process.exit(1);
  });
