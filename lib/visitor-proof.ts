// Web Crypto is available in both Next middleware and server route handlers.
export const visitorCookie = "bwp_visit_verified";
export const verificationSeconds = 30 * 24 * 60 * 60;
export const challengeSeconds = 5 * 60;
const encoder = new TextEncoder();
let signingKey: Promise<CryptoKey> | undefined;

function key() {
  const secret = process.env.ENCRYPTION_KEY;
  if (!secret) throw new Error("Visitor verification key is missing");
  return signingKey ??= crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}
function message(purpose: string, value: string) {
  return encoder.encode(`bwp-visitor-v1/${purpose}/${value}`);
}
async function sign(purpose: string, value: string) {
  const bytes = new Uint8Array(await crypto.subtle.sign("HMAC", await key(), message(purpose, value)));
  return Array.from(bytes, n => n.toString(16).padStart(2, "0")).join("");
}
async function authentic(purpose: string, value: string, signature = "") {
  if (!/^[a-f0-9]{64}$/.test(signature)) return false;
  const bytes = Uint8Array.from(signature.match(/../g)!, hex => parseInt(hex, 16));
  return crypto.subtle.verify("HMAC", await key(), bytes, message(purpose, value));
}
const now = () => Math.floor(Date.now() / 1000);
function current(expiry: string, lifetime: number) {
  return /^\d{10}$/.test(expiry) && Number(expiry) > now() && Number(expiry) <= now() + lifetime;
}
export async function issueVisitorProof() {
  // Visitors verified in the same minute share the same proof. There is no visitor ID.
  const expiry = String(Math.floor(now() / 60) * 60 + verificationSeconds);
  return expiry + "." + await sign("pass", expiry);
}
export async function hasVisitorProof(token?: string) {
  if (!token || token.length > 80) return false;
  const [expiry, signature, extra] = token.split(".");
  return extra === undefined && current(expiry, verificationSeconds) && await authentic("pass", expiry, signature);
}
export async function newChallenge() {
  const value = crypto.randomUUID() + "." + (now() + challengeSeconds);
  return value + "." + await sign("challenge", value);
}
export async function readChallenge(token: string) {
  if (token.length > 115) return null;
  const [id, expiry, signature, extra] = token.split(".");
  if (extra !== undefined || !/^[a-f0-9-]{36}$/.test(id) || !current(expiry, challengeSeconds)) return null;
  if (!await authentic("challenge", id + "." + expiry, signature)) return null;
  const digest = await sign("digits", id);
  const digits = String(parseInt(digest.slice(0, 10), 16) % 100000).padStart(5, "0");
  return { id, expires: Number(expiry), digits, seed: digest.slice(10) };
}

export function localDestination(input?: string | null) {
  if (!input || !input.startsWith("/") || input.startsWith("//") || /[\\\r\n]/.test(input)) return "/";
  const url = new URL(input, "https://bwp.invalid");
  if (url.origin !== "https://bwp.invalid" || url.pathname === "/verificacion" || url.pathname.startsWith("/api/")) return "/";
  return url.pathname + url.search + url.hash;
}
