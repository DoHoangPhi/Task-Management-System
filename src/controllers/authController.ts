import { Request, Response } from "express";
import bcrypt from "bcrypt";
import { PrismaClient } from "@prisma/client";
import { signAccessToken, signRefreshToken } from "../utils/jwt";

const prisma = new PrismaClient();

export class AuthController {
  static async register(req: Request, res: Response) {
    try {
      const { email, password, name } = req.body;
      const hashed = await bcrypt.hash(password, 10);
      const user = await prisma.user.create({
        data: { email, password: hashed, name },
      });
      res.status(201).json({ id: user.id, email: user.email, name: user.name });
    } catch (err: any) {
      if (err.code === "P2002") {
        return res.status(400).json({ message: "Email already in use" });
      }
      res.status(500).json({ message: "Registration failed" });
    }
  }

  static async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;
      const user = await prisma.user.findUnique({ where: { email } });
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
      }
      const valid = await bcrypt.compare(password, user.password);
      if (!valid) {
        return res.status(401).json({ message: "Invalid credentials" });
      }
      const accessToken = signAccessToken({ userId: user.id });
      const refreshToken = signRefreshToken({ userId: user.id });
      res.json({ accessToken, refreshToken });
    } catch (err) {
      res.status(500).json({ message: "Login failed" });
    }
  }
}
