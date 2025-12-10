import express from "express";
import { userController } from "../controllers/userController.js";

const router = express.Router();

// Home page
router.get("/", userController.index);

export default router;