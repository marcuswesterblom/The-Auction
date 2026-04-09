import { Socket, DefaultEventsMap } from "socket.io";

export interface AuctionSocketEvents {
    userId: string;
}

export type AuctionSocket = Socket<DefaultEventsMap, DefaultEventsMap, DefaultEventsMap, AuctionSocketEvents>;