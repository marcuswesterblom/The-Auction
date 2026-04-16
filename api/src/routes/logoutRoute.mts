import express from "express";
import { logout } from "../controllers/logoutController.mjs";

export const logoutRouter = express.Router();

logoutRouter.post("/", async (req, res) => {
  try {
    const token = req.cookies["login"];

    await logout(token);

    res.clearCookie("login", {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
      path: "/",
    });
    res.status(200).json({ message: "Successfully logged out." });
    console.log(
      `User: ${req.user.id} (${req.user.username}) logged out. User: ${req.user.username}`,
    );
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal error." });
  }
});
