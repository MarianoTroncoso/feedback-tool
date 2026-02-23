import pako from "pako";
import type { QuestionnairePayload } from "./types";

// Version prefix lets us evolve the encoding format without breaking old links.
const VERSION_PREFIX = "1";

/**
 * Encode a questionnaire payload into a URL-safe string.
 *
 * Pipeline: JSON → deflateRaw → base64url → version prefix
 *
 * Uses deflateRaw (no zlib header/checksum) because for small payloads
 * (<1KB) the 6-byte overhead is significant. A corrupted URL will fail
 * JSON.parse anyway, so the built-in checksum isn't needed.
 */
export function encodePayload(payload: QuestionnairePayload): string {
  const json = JSON.stringify(payload);
  const compressed = pako.deflateRaw(json);
  const base64 = uint8ToBase64Url(compressed);
  return VERSION_PREFIX + base64;
}

/**
 * Decode a URL-safe string back into a questionnaire payload.
 * Throws if the data is corrupted, wrong version, or invalid JSON.
 */
export function decodePayload(encoded: string): QuestionnairePayload {
  if (!encoded || encoded.length < 2) {
    throw new Error("Encoded data is too short");
  }

  const version = encoded[0];
  if (version !== VERSION_PREFIX) {
    throw new Error(`Unsupported payload version: ${version}`);
  }

  const base64 = encoded.slice(1);
  const compressed = base64UrlToUint8(base64);
  const json = pako.inflateRaw(compressed, { to: "string" });
  return JSON.parse(json) as QuestionnairePayload;
}

/**
 * Convert Uint8Array to base64url (RFC 4648 §5, no padding).
 *
 * Uses btoa which is available in both browser and Node.js (since v16).
 * Avoids Buffer so this module works on both client and server.
 */
function uint8ToBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  const b64 = btoa(binary);
  // base64 → base64url: replace URL-unsafe chars, strip padding
  return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

/** Convert base64url string back to Uint8Array */
function base64UrlToUint8(b64url: string): Uint8Array {
  // Restore standard base64 characters
  let b64 = b64url.replace(/-/g, "+").replace(/_/g, "/");
  // Restore padding (base64 requires length divisible by 4)
  while (b64.length % 4 !== 0) {
    b64 += "=";
  }
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}
