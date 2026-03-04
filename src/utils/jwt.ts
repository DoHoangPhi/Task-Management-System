import jwt from "jsonwebtoken";

const accessSecret: string = process.env.ACCESS_TOKEN_SECRET || "access_secret_key";
const refreshSecret: string = process.env.REFRESH_TOKEN_SECRET || "refresh_secret_key";

export function signAccessToken(payload: object): string {
  return jwt.sign(payload, accessSecret, {
    expiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN || "15m",
  } as any);
}

export function signRefreshToken(payload: object): string {
  return jwt.sign(payload, refreshSecret, {
    expiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN || "7d",
  } as any);
}

export function verifyAccessToken(token: string): any {
  return jwt.verify(token, accessSecret);
}

export function verifyRefreshToken(token: string): any {
  return jwt.verify(token, refreshSecret);
}