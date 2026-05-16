import { randomBytes, scryptSync } from "node:crypto";

const password = process.argv[2];

if (!password) {
  console.error("Usage: node scripts/generate-password-hash.mjs <password>");
  process.exit(1);
}

const salt = randomBytes(16).toString("hex");
const keyLength = 64;
const hash = scryptSync(password, salt, keyLength).toString("hex");

console.log(`scrypt:${salt}:${keyLength}:${hash}`);
