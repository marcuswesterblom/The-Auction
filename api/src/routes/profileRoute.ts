import express from "express";
import { auth } from "../middleware/auth.js";
import { getProfile } from "../controllers/profileController.js";

export const profileRouter = express.Router();

profileRouter.get("/", auth, getProfile);
