import { Response } from "express";
import { AuthRequest } from "../middlewares/auth";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

export class UserController {
  static async getProfile(req: AuthRequest, res: Response) {
    const userId = req.user.userId;
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, email: true, name: true, createdAt: true, updatedAt: true },
    });
    res.json(user);
  }

  static async updateProfile(req: AuthRequest, res: Response) {
    const userId = req.user.userId;
    const { name, password } = req.body;
    const data: any = {};
    if (name) data.name = name;
    if (password) data.password = await bcrypt.hash(password, 10);
    const updated = await prisma.user.update({
      where: { id: userId },
      data,
      select: { id: true, email: true, name: true, updatedAt: true },
    });
    res.json(updated);
  }
}
