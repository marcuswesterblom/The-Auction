import { Socket, DefaultEventsMap } from "socket.io";

export interface SocketUser {
    userId: string;
    username: string;
}

export interface AuctionSocket extends Socket {
    data: {
        user?: SocketUser;
    };
}