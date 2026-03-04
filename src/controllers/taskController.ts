import { Response } from "express";
import { AuthRequest } from "../middlewares/auth";
import { PrismaClient, TaskStatus } from "@prisma/client";

const prisma = new PrismaClient();

export class TaskController {
  static async create(req: AuthRequest, res: Response) {
    const { projectId, title, description } = req.body;
    const userId = req.user.userId;
    // ensure project belongs to user
    const project = await prisma.project.findFirst({ where: { id: projectId, userId } });
    if (!project) return res.status(404).json({ message: "Project not found" });
    const task = await prisma.task.create({
      data: { projectId, title, description },
    });
    res.status(201).json(task);
  }

  static async listByProject(req: AuthRequest, res: Response) {
    const { projectId } = req.params;
    const { page = "1", limit = "10", status } = req.query as any;
    const userId = req.user.userId;
    const project = await prisma.project.findFirst({ where: { id: projectId, userId } });
    if (!project) return res.status(404).json({ message: "Project not found" });
    const where: any = { projectId };
    if (status && Object.values(TaskStatus).includes(status as TaskStatus)) where.status = status;
    const pageNum = parseInt(page);
    const limNum = parseInt(limit);
    const tasks = await prisma.task.findMany({
      where,
      skip: (pageNum - 1) * limNum,
      take: limNum,
    });
    res.json(tasks);
  }

  static async getOne(req: AuthRequest, res: Response) {
    const { id } = req.params;
    const userId = req.user.userId;
    const task = await prisma.task.findFirst({
      where: { id, project: { userId } },
    });
    if (!task) return res.status(404).json({ message: "Not found" });
    res.json(task);
  }

  static async update(req: AuthRequest, res: Response) {
    const { id } = req.params;
    const { title, description } = req.body;
    const userId = req.user.userId;
    const updated = await prisma.task.updateMany({
      where: { id, project: { userId } },
      data: { title, description },
    });
    if (updated.count === 0) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Updated" });
  }

  static async updateStatus(req: AuthRequest, res: Response) {
    const { id } = req.params;
    const { status } = req.body;
    const userId = req.user.userId;
    if (!Object.values(TaskStatus).includes(status as TaskStatus)) return res.status(400).json({ message: "Invalid status" });
    const updated = await prisma.task.updateMany({
      where: { id, project: { userId } },
      data: { status },
    });
    if (updated.count === 0) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Status updated" });
  }

  static async delete(req: AuthRequest, res: Response) {
    const { id } = req.params;
    const userId = req.user.userId;
    const result = await prisma.task.deleteMany({ where: { id, project: { userId } } });
    if (result.count === 0) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Deleted" });
  }
}