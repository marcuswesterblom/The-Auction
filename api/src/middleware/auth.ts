import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import type { UserDTO } from "../models/UserDTO.mjs";
import { User } from "../models/User.mjs";
import { Blacklist } from "../models/Blacklist.mjs";

export const auth = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.cookies["login"];

    if (!token) {
      return res.status(401).json({ message: "No token found" });
    }

    const isBlacklisted = await Blacklist.findOne({ token });
    if (isBlacklisted) {
      return res
        .status(401)
        .json({ message: "Unauthorized: Token has been blacklisted." });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as UserDTO;

    const foundUser = await User.findById(decoded.id);

    if (!foundUser) {
      return res.status(403).json({ message: "User not authorized" });
    }

    req.user = {
      id: foundUser.id,
      username: foundUser.username,
      email: foundUser.email,
    };

    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }
};
