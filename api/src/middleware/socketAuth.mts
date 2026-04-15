import { Socket } from "socket.io";
import jwt from "jsonwebtoken";
import cookie from "cookie";

// Middleware to authenticate Socket.IO connections using JWT from cookies
export const socketAuthMiddleware = (socket: Socket, next: (err?: Error) => void) => {

    const jwtsecret = process.env.JWT_SECRET!;

    try {

    const cookies = socket.handshake.headers.cookie;
    if (!cookies) {
        return next(new Error("No cookies"));
    }

    const parsedCookies = cookie.parse(cookies);
    const token = parsedCookies.login;

    if (!token) return next(new Error("No token provided"));

        const decoded = jwt.verify(token, jwtsecret) as { 
            id: string; 
            username?: string 
        };
        
        socket.data.user = {
            id: decoded.id,
            username: decoded.username ?? "Unknown"
        };
        
        return next();
    } catch (err) {
        return next(new Error("Invalid token"));
    }
};