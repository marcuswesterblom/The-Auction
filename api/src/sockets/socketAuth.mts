import { Socket } from "socket.io";
import jwt from "jsonwebtoken";
import cookie from "cookie";

const jwtsecret = process.env.JWT_SECRET!;

export const socketAuthMiddleware = (socket: Socket, next: (err?: Error) => void) => {
    const cookies = socket.handshake.headers.cookie;
    if (!cookies) {
        return next(new Error("Authentication error: No cookies found"));
    }

    const parsedCookies = cookie.parse(cookies);
    const token = parsedCookies.token;

    if (!token) {
        return next(new Error("Authentication error: No token found"));
    }

    try {
        const decoded = jwt.verify(token, jwtsecret) as { 
            userId: string; 
            username?: string 
        };
        
        socket.data.user = {
            userId: decoded.userId,
            username: decoded.username ?? "Unknown"
        };

        next();
    } catch (err) {
        return next(new Error("Authentication error: Invalid token"));
    }
};