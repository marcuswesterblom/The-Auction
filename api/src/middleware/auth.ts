import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import type { UserDTO } from "../models/UserDTO.mjs";
import { User } from "../models/Users.mjs";

export const auth = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.cookies["login"];

    if (!token) {
      return res.status(401).json({ message: "No token found" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as UserDTO;

    const foundUser = await User.findById(decoded.id);

    if (!foundUser) {
      return res.status(403).json({ message: "User not authorized" });
    }

    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }
};
