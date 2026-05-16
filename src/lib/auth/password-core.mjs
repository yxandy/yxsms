import { scryptSync, timingSafeEqual } from "node:crypto";

function parseScryptHash(input) {
  const [scheme, salt, keyLengthValue, digest] = input.split(":");

  if (scheme !== "scrypt" || !salt || !keyLengthValue || !digest) {
    throw new Error("Invalid password hash format");
  }

  const keyLength = Number.parseInt(keyLengthValue, 10);

  if (!Number.isFinite(keyLength) || keyLength <= 0) {
    throw new Error("Invalid scrypt key length");
  }

  return {
    salt,
    keyLength,
    hash: Buffer.from(digest, "hex"),
  };
}

export function verifyPassword(password, storedHash) {
  const parsed = parseScryptHash(storedHash);
  const derived = scryptSync(password, parsed.salt, parsed.keyLength);

  if (derived.length !== parsed.hash.length) {
    return false;
  }

  return timingSafeEqual(derived, parsed.hash);
}
