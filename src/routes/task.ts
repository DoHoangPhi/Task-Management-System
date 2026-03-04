import { Router } from "express";
import { TaskController } from "../controllers/taskController";
import { authenticate } from "../middlewares/auth";

const router = Router();

router.use(authenticate);

router.post("/", TaskController.create);
router.get("/project/:projectId", TaskController.listByProject);
router.get("/:id", TaskController.getOne);
router.put("/:id", TaskController.update);
router.patch("/:id/status", TaskController.updateStatus);
router.delete("/:id", TaskController.delete);

export default router;