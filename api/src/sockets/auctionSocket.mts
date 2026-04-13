import { Server } from "socket.io";
import { Auction } from "../models/Auction.mjs";
import { endAuctionAndBroadcast } from "./auctionUtils.mjs";
import type { AuctionSocket } from "../types/socket.js";
import { User } from "../models/User.mjs";

export const setupAuctionSocket = (io: Server) => {
    io.on("connection", (socket: AuctionSocket) => {
        console.log("A user connected:", socket.id);
        
        // Join auction room
        socket.on("joinAuction", async (auctionId: string) => {
            socket.join(auctionId);

            const auction = await Auction.findById(auctionId)
                .populate("bids.bidder", "username");
            if (!auction) return;

            socket.emit("auctionData", auction);

        console.log(`User ${socket.id} joined auction ${auctionId}`);
        });

    // Place bid
    socket.on(
      "placeBid",
      async ({ auctionId, amount }) => {
        if (!socket.data.user) {
            console.log("No user on socket!");
            return;
        }
        const { id, username } = socket.data.user;
        
        const auction = await Auction.findById(auctionId);
        if (!auction) return;

        // Validation
        // - Seller cannot bid on their own auction
        // - Auction must be active, auction ends automatically after endTime
        // - Bid must be a number and greater than 0
        // - Bid must be higher than current price

        if (auction.seller.toString() === id) {
            socket.emit("bidError", { message: "Sellers cannot bid on their own auctions" });
            return;
        }
        if (new Date() > auction.endTime) {
        socket.emit("bidError", { message: "Auction has ended" });
        await endAuctionAndBroadcast(auctionId, io);
        return;
        }
        if (typeof amount !== "number" || amount <= 0) {
        socket.emit("bidError", { message: "Invalid bid amount" });
        return;
        }
        if (amount <= auction.currentPrice) {
        socket.emit("bidError", { message: `Bid must be higher than current price (${auction.currentPrice} kr)` });
        return;
        }

        // Place bid and update current price
        auction.bids.push({ bidder: id, amount });
        auction.currentPrice = amount;
        await auction.save();

        // Broadcast new bid to all clients in the auction room
        io.to(auctionId).emit("newBid", {
          auctionId,
          user: { 
            id: id, 
            username 
        },
          amount,
          currentPrice: amount,
          time: new Date().toISOString(),
        });
    });

        // Auction ended
        socket.on("endAuction", async (auctionId: string) => {
            await endAuctionAndBroadcast(auctionId, io);
        });
        socket.on("disconnect", () => {
            console.log("A user disconnected:", socket.id);
        });
    });
}