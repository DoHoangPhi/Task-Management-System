import { Router } from "express";
import { UserController } from "../controllers/userController";
import { authenticate } from "../middlewares/auth";

const router = Router();

router.get("/me", authenticate, UserController.getProfile);
router.put("/me", authenticate, UserController.updateProfile);

export default router;