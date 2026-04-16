import express from "express";
import { getProfile } from "../controllers/profileController.js";
import { convertDbToUserDTO } from "../models/User.mjs";

export const profileRouter = express.Router();

profileRouter.get("/", async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Access denied." });
    }

    const user = await getProfile(req.user.id);

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    const userDTO = convertDbToUserDTO(user);

    res.status(200).json(userDTO);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal error" });
  }
});
