// Signs AI check results so a student cannot send a made-up grade.
import { createHmac, timingSafeEqual } from "node:crypto";
import { openStore } from "./store.mjs";
import { getSecret } from "./auth.mjs";

const mac = (secret, raw) => createHmac("sha256", secret).update("check:" + JSON.stringify(raw)).digest("base64url");

export async function signResult(raw) {
  return mac(await getSecret(await openStore("config")), raw);
}

export function verifyResult(raw, signature, secret) {
  if (!raw || typeof signature !== "string") return false;
  const a = Buffer.from(signature), b = Buffer.from(mac(secret, raw));
  return a.length === b.length && timingSafeEqual(a, b);
}
