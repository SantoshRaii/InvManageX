import express from "express";
import { register, login, updateUser, deleteUser } from "../controllers/auth.controller.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();
router.post("/register", register);
router.post("/login", login);
router.put("/update", auth, updateUser);
router.delete("/delete", auth, deleteUser);

export default router;
