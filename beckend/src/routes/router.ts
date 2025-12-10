import { Router } from "express";
import { auth } from "../middleware/auth";

import { register, login, logout } from "../controllers/auth.controller";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);

export default router;
