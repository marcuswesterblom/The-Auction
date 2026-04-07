import express from "express";
import jwt from "jsonwebtoken";

export const loginRouter = express.Router();

loginRouter.post("/", async (req, res) => {
  const { email, password } = req.body;
  try {
    const userDTO = await loginUser({ email, password });

    if (userDTO) {
      const token = jwt.sign(userDTO, "login");

      const expires = new Date();
      expires.setHours(expires.getHours() + 1);

      res.cookie("login", token, {
        expires,
      });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json(JSON.stringify(error));
  }
});
