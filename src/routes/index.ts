import { Router } from "express";
import authRouter from "./auth";
import userRouter from "./user";
import projectRouter from "./project";
import taskRouter from "./task";

const router = Router();

router.use("/auth", authRouter);
router.use("/users", userRouter);
router.use("/projects", projectRouter);
router.use("/tasks", taskRouter);

export default router;