import express, { json } from "express";
import { loginRouter } from "./routes/loginRoute.mjs";
import cors from "cors";
import cookieparser from "cookie-parser";
import dotenv from "dotenv";
import { registerRouter } from "./routes/registerRoute.mjs";
import { connectDB } from "./db.mjs";
import { createServer } from "node:http";
import { Server } from "socket.io";
import auctionRouter from "./routes/auctionRoute.mjs";

dotenv.config();

const jwtsecret = process.env.JWT_SECRET;
const port = process.env.PORT;

if (!jwtsecret)
  throw new Error("jwtsecret is not defined in environment variables");
if (!port) throw new Error("port is not defined in environment variables");

const app = express();

const server = createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

app.use(
  cors({
    credentials: true,
    origin: "http://localhost:5173",
  }),
);
app.use(json());
app.use(cookieparser());

app.use("/login", loginRouter);
app.use("/register", registerRouter);
<<<<<<< HEAD
app.use("/auctions", auctionRouter);
=======

>>>>>>> feature-auction-sockets


//Bara för att kolla om det funkar att registrera och logga in användare
app.listen(port, async () => {
  connectDB();
});
