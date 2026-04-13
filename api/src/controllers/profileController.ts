import type { Request, Response } from "express";
import { User } from "../models/User.mjs";
import jwt from "jsonwebtoken";
import type { UserDTO } from "../models/UserDTO.mjs";

export const getProfile = async (req: Request, res: Response) => {
  try {
    const token = req.cookies["login"];

    if (!req.user) {
      return res.status(401).json({ message: "No token found." });
    }

    res.status(200).json({ username: req.user.username });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal error" });
  }
};
