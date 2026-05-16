import test from "node:test";
import assert from "node:assert/strict";
import { scryptSync } from "node:crypto";
import { verifyPassword } from "../src/lib/auth/password-core.mjs";

test("verifyPassword accepts valid scrypt hash", () => {
  const salt = "unit-test-salt";
  const keyLength = 64;
  const password = "super-secret";
  const digest = scryptSync(password, salt, keyLength).toString("hex");
  const storedHash = `scrypt:${salt}:${keyLength}:${digest}`;

  assert.equal(verifyPassword(password, storedHash), true);
  assert.equal(verifyPassword("wrong-password", storedHash), false);
});
