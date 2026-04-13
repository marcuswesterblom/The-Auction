import express from "express";
import jwt from "jsonwebtoken";
import { logIn } from "../controllers/loginController.mjs";
import { convertDbToUserDTO } from "../models/User.mjs";

export const loginRouter = express.Router();

loginRouter.post("/", async (req, res) => {
  const { email, password } = req.body;

  if (!email) {
    return res.status(400).json({ message: "Can't access without email." });
  }

  if (!password) {
    return res.status(400).json({ message: "Can't access without password." });
  }

  try {
    const user = await logIn(email, password);

    if (user) {
      const token = jwt.sign(convertDbToUserDTO(user), process.env.JWT_SECRET!);

      const expires = new Date();
      expires.setHours(expires.getHours() + 1);

      res.cookie("login", token, {
        expires,
        httpOnly: true,
        sameSite: "lax",
        secure: false
      });
    }

    res.status(200).json({ message: "Access granted.", user: user.username });
  } catch (error) {
    console.error(error);

    if (error instanceof Error) {
      res.status(400).json({ message: error.message });
    } else {
      res.status(500).json({ message: "Internal error" });
    }
  }
});
