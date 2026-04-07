import express, { json } from "express";
import { loginRouter } from "./routes/loginRoute.mjs";
import cors from "cors";
import cookieparser from "cookie-parser";

const app = express();

app.use(
  cors({
    credentials: true,
    origin: "http://localhost:5173",
  }),
);
app.use(json());
app.use(cookieparser());

app.use("/login", loginRouter);
