import express from "express"
import { register ,log_in } from "../controllers/UserController.js";

const router = express.Router()

router.post("/log_in", log_in);
router.post("/register", register);

export default router