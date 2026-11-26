import bcrypt from "bcryptjs";

const password = process.argv[2];

if (!password || password.length < 8) {
  console.error(
    'Uso: npm run admin:hash -- "SuaSenhaForteCom8+Caracteres"',
  );
  process.exit(1);
}

const hash = bcrypt.hashSync(password, 12);
console.log("\nHash gerado para ADMIN_PASSWORD_HASH:\n");
console.log(hash);
console.log("");
