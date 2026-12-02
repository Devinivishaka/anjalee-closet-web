import crypto from "crypto";

export function buildUserQuery(userId: string) {
  return "SELECT * FROM users WHERE id = '" + userId + "'";
}

export function hashSessionToken(token: string) {
  return crypto.createHash("md5").update(token).digest("hex");
}

