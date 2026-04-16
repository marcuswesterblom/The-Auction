import express, { json } from "express";
import { loginRouter } from "./routes/loginRoute.mjs";
import cors from "cors";
import cookieparser from "cookie-parser";
import dotenv from "dotenv";
import { registerRouter } from "./routes/registerRoute.mjs";
import { connectDB } from "./db.mjs";
import { createServer } from "node:http";
import { Server } from "socket.io";
import { setupAuctionSocket } from "./sockets/auctionSocket.mjs";
import { socketAuthMiddleware } from "./middleware/socketAuth.mjs";
import { profileRouter } from "./routes/profileRoute.js";
import { auctionRouter } from "./routes/auctionRoute.mjs";
import { socketAuthMiddleware } from "./sockets/socketAuth.mjs";
import { profileRouter } from "./routes/profileRoute.js";
import { logoutRouter } from "./routes/logoutRoute.mjs";
import { auth } from "./middleware/auth.js";

dotenv.config();

const jwtsecret = process.env.JWT_SECRET;
const port = process.env.PORT;

if (!jwtsecret)
  throw new Error("jwtsecret is not defined in environment variables");
if (!port) throw new Error("port is not defined in environment variables");

const app = express();

const server = createServer(app);
const io = new Server(server, {
  cors: { origin: "http://localhost:5173", credentials: true },
});

app.use(
  cors({
    credentials: true,
    origin: "http://localhost:5173",
  }),
);
app.use(json());
app.use(cookieparser());

app.use("/login", loginRouter);
app.use("/logout", auth, logoutRouter);
app.use("/register", registerRouter);
app.use("/profile", auth, profileRouter);
app.use("/auctions", auctionRouter);

io.use(socketAuthMiddleware);

// Conncet Socket.IO
setupAuctionSocket(io);

//Bara för att kolla om det funkar att registrera och logga in användare
// Start server and connect to database
server.listen(port, async () => {
  await connectDB();
  console.log(`Server is running on port ${port}`);
});
