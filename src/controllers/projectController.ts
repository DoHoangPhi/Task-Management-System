import { Response } from "express";
import { AuthRequest } from "../middlewares/auth";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export class ProjectController {
  static async create(req: AuthRequest, res: Response) {
    const { title, description } = req.body;
    const userId = req.user.userId;
    const project = await prisma.project.create({
      data: { title, description, userId },
    });
    res.status(201).json(project);
  }

  static async list(req: AuthRequest, res: Response) {
    const userId = req.user.userId;
    const projects = await prisma.project.findMany({
      where: { userId },
    });
    res.json(projects);
  }

  static async getById(req: AuthRequest, res: Response) {
    const { id } = req.params;
    const userId = req.user.userId;
    const project = await prisma.project.findFirst({
      where: { id, userId },
      include: { tasks: true },
    });
    if (!project) return res.status(404).json({ message: "Not found" });
    res.json(project);
  }

  static async update(req: AuthRequest, res: Response) {
    const { id } = req.params;
    const { title, description } = req.body;
    const userId = req.user.userId;
    try {
      const project = await prisma.project.updateMany({
        where: { id, userId },
        data: { title, description },
      });
      if (project.count === 0) return res.status(404).json({ message: "Not found" });
      res.json({ message: "Updated" });
    } catch (err) {
      res.status(500).json({ message: "Update failed" });
    }
  }

  static async delete(req: AuthRequest, res: Response) {
    const { id } = req.params;
    const userId = req.user.userId;
    const result = await prisma.project.deleteMany({ where: { id, userId } });
    if (result.count === 0) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Deleted" });
  }
}