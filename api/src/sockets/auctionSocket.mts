import { Server } from "socket.io";
import { Auction } from "../models/Auctions.mjs";

export const setupAuctionSocket = (io: Server) => {
    io.on("connection", (socket) => {
        console.log("A user connected:", socket.id);

        // Join auction room
        socket.on("joinAuction", (auctionId: string) => {
            socket.join(auctionId);
            console.log(`User ${socket.id} joined auction ${auctionId}`);
        });
        
        // Place bid
        socket.on("placeBid", async({ auctionId, userId, amount }) => {
            const auction = await Auction.findById(auctionId);
            if (!auction) return;

            auction.bids.push({ bidder: userId, amount });
            await auction.save();
            
            // Broadcast new bid to all clients in the auction room
            io.to(auctionId).emit("newBid", { auctionId, userId, amount });
        });
    });
}