import { createServer } from "node:http";
import { Server } from "socket.io";
import { connectDB } from "./db.mjs";


connectDB();

const server = createServer(app);
const io = new Server(server, {cors: {origin: "*"}});
