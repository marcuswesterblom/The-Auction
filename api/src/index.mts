import express, { json } from "express";
import { loginRouter } from "./routes/loginRoute.mjs";
import cors from "cors";
import cookieparser from "cookie-parser";
import dotenv from "dotenv";

dotenv.config();

const jwtsecret = process.env.JWT_SECRET;

if (!jwtsecret) throw Error("There is no jwtsecret in env file.");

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
import { createServer } from "node:http";
import { Server } from "socket.io";
import { connectDB } from "./db.mjs";

connectDB();

const server = createServer(app);
const io = new Server(server, { cors: { origin: "*" } });
