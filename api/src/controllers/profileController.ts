import type { Request, Response } from "express";
import { User } from "../models/Users.mjs";
import jwt from "jsonwebtoken";
import type { UserDTO } from "../models/UserDTO.mjs";

export const getProfile = async (req: Request, res: Response) => {
  try {
    const token = req.cookies["login"];

    if (!token) {
      return res.status(401).json({ message: "No token found." });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as UserDTO;
    const userProfile = await User.findById(decoded.id);

    if (!userProfile) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ username: userProfile.username });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal error" });
  }
};
