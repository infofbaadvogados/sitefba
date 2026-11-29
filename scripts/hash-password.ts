import bcrypt from "bcryptjs";

const password = process.argv[2];

if (!password || password.length < 8) {
  console.error(
    'Uso: npm run admin:hash -- "SuaSenhaForteCom8+Caracteres"',
  );
  process.exit(1);
}

const hash = bcrypt.hashSync(password, 12);
const escapedForDotEnv = hash.replace(/\$/g, "\\$");
const base64Format = `base64:${Buffer.from(hash, "utf8").toString("base64")}`;

console.log("\nHash gerado para ADMIN_PASSWORD_HASH:");
console.log("\n1) Para Vercel (Environment Variables):");
console.log(hash);
console.log("\n2) Para .env.local (escapando '$' para o @next/env não expandir):");
console.log(`ADMIN_PASSWORD_HASH="${escapedForDotEnv}"`);
console.log("\n3) Alternativa universal (sem cifrões, funciona em .env.local e Vercel):");
console.log(`ADMIN_PASSWORD_HASH="${base64Format}"`);
console.log("");
