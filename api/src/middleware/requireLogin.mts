import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export const requireLogin = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const token = req.cookies.login;

  if (!token) {
    return res.status(401).json({ message: "Not logged in" });
  }

  try {
    jwt.verify(token, process.env.JWT_SECRET!);
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }
};
