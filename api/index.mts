import express from "express";
import { loginRouter } from "./src/routes/loginRoute.mts";

const app = express();

app.use("/login", loginRouter);
