import { Router } from "express";
import { ProjectController } from "../controllers/projectController";
import { authenticate } from "../middlewares/auth";

const router = Router();

router.use(authenticate);

router.post("/", ProjectController.create);
router.get("/", ProjectController.list);
router.get("/:id", ProjectController.getById);
router.put("/:id", ProjectController.update);
router.delete("/:id", ProjectController.delete);

export default router;