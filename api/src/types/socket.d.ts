import { Socket, DefaultEventsMap } from "socket.io";

export interface SocketUser {
    id: string;
    username: string;
}

export interface AuctionSocket extends Socket {
    data: {
        user?: SocketUser;
    };
}