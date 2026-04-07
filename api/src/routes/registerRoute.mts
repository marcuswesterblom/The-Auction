import express from "express";
import { convertDbToUserDTO, type UserType } from "../models/Users.mjs";
import { registerUser } from "../controllers/registerController.mjs";

export const registerRouter = express.Router();

registerRouter.post("/", async (req, res) => {
  const { username, email, password } = req.body;

  if (!username) {
    return res
      .status(400)
      .json({ message: "You need a username to register a user" });
  }

  if (!email) {
    return res
      .status(400)
      .json({ message: "You need an email to register a user" });
  }

  if (!password) {
    return res
      .status(400)
      .json({ message: "You need a password to register a user" });
  }

  try {
    const registeredUser = await registerUser({
      username,
      email,
      password,
    } as UserType);

    const userDTO = convertDbToUserDTO(registeredUser);

    res.status(201).json(userDTO);
  } catch (error) {
    console.error(error);

    if (error instanceof Error) {
      res.status(400).json({ message: error.message });
    } else {
      res.status(500).json({ message: "Internal error" });
    }
  }
});
