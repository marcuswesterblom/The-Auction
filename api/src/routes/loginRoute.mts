import express from "express";
import jwt from "jsonwebtoken";

export const loginRouter = express.Router();

loginRouter.post("/", async (req, res) => {
  const { email, password } = req.body;

  if (!email)
    res.status(400).json({ message: "Can not log in without email." });
  if (!password)
    res.status(400).json({ message: "Can not log in without password." });

  try {
    const userDTO = await loginUser({ email, password });

    if (userDTO) {
      const token = jwt.sign(userDTO, "login");

      const expires = new Date();
      expires.setHours(expires.getHours() + 1);

      res.cookie("login", token, {
        expires,
        httpOnly: false,
      });
    }

    res.status(200).json({ message: "logged in user" });
  } catch (error) {
    console.error(error);
    res.status(500).json(JSON.stringify(error));
  }
});
