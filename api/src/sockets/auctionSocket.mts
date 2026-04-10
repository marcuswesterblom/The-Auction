import { Server } from "socket.io";
import { Auction } from "../models/Auction.mjs";
import { endAuctionAndBroadcast } from "./auctionUtils.mjs";
import type { AuctionSocket } from "../types/socket.js";

export const setupAuctionSocket = (io: Server) => {
  io.on("connection", (socket: AuctionSocket) => {
    console.log("A user connected:", socket.id);

    // Join auction room
    socket.on("joinAuction", async (auctionId: string) => {
      socket.join(auctionId);

      const auction = await Auction.findById(auctionId);
      if (!auction) return;

      socket.emit("auctionData", auction);

<<<<<<< HEAD
      console.log(`User ${socket.id} joined auction ${auctionId}`);
=======
<<<<<<< Updated upstream
            console.log(`User ${socket.id} joined auction ${auctionId}`);
=======
      console.log(`User ${socket.id} joined auction ${auctionId}`);
    });

    // Place bid
    socket.on(
      "placeBid",
      async ({ auctionId, amount }: { auctionId: string; amount: number }) => {
        const userId = socket.data.userId;
        const auction = await Auction.findById(auctionId);
        if (!auction) return;

        // Validation
        // - Seller cannot bid on their own auction
        // - Auction must be active, auction ends automatically after endTime
        // - Bid must be a number and greater than 0
        // - Bid must be higher than current price

        if (auction.seller.toString() === userId) return;
        if (new Date() > auction.endTime) {
          await endAuctionAndBroadcast(auctionId, io);
          return;
        }
        if (typeof amount !== "number" || amount <= 0) return;
        if (amount <= auction.currentPrice) return;

        // Place bid and update current price
        auction.bids.push({ bidder: "69d8c3d6496279bbfba7bb78", amount });
        auction.currentPrice = amount;
        await auction.save();

        // Broadcast new bid to all clients in the auction room
        io.to(auctionId).emit("newBid", {
          auctionId,
          userId,
          amount,
          currentPrice: amount,
>>>>>>> Stashed changes
        });
        
        // Place bid
        socket.on("placeBid", async({ auctionId, amount }: { auctionId: string, amount: number }) => {
            const userId = socket.data.userId;
            const auction = await Auction.findById(auctionId);
            if (!auction) return;

            // Validation
            // - Seller cannot bid on their own auction
            // - Auction must be active, auction ends automatically after endTime
            // - Bid must be a number and greater than 0
            // - Bid must be higher than current price

            if (auction.seller.toString() === userId) return;
            if (new Date() > auction.endTime) {
                await endAuctionAndBroadcast(auctionId, io);
                return;
            }
            if (typeof amount !== "number" || amount <= 0) return;
            if (amount <= auction.currentPrice) return;

            // Place bid and update current price
            auction.bids.push({ bidder: userId, amount });
            auction.currentPrice = amount;
            await auction.save();
            
            // Broadcast new bid to all clients in the auction room
            io.to(auctionId).emit("newBid", { auctionId, userId, amount, currentPrice: amount });
        });

        // Auction ended
        socket.on("endAuction", async (auctionId: string) => {
            await endAuctionAndBroadcast(auctionId, io);
        });
        socket.on("disconnect", () => {
            console.log("A user disconnected:", socket.id);
        });
>>>>>>> 7b382d0 (Resolve merge conflict in auction socket)
    });

    // Place bid
    socket.on(
      "placeBid",
      async ({ auctionId, amount }: { auctionId: string; amount: number }) => {
        const userId = socket.data.userId;
        const auction = await Auction.findById(auctionId);
        if (!auction) return;

        // Validation
        // - Seller cannot bid on their own auction
        // - Auction must be active, auction ends automatically after endTime
        // - Bid must be a number and greater than 0
        // - Bid must be higher than current price

        if (auction.seller.toString() === userId) return;
        if (new Date() > auction.endTime) {
          await endAuctionAndBroadcast(auctionId, io);
          return;
        }
        if (typeof amount !== "number" || amount <= 0) return;
        if (amount <= auction.currentPrice) return;

        // Place bid and update current price
        auction.bids.push({ bidder: userId, amount });
        auction.currentPrice = amount;
        await auction.save();

        // Broadcast new bid to all clients in the auction room
        io.to(auctionId).emit("newBid", {
          auctionId,
          userId,
          amount,
          currentPrice: amount,
        });
      },
    );

    // Auction ended
    socket.on("endAuction", async (auctionId: string) => {
      await endAuctionAndBroadcast(auctionId, io);
    });
    socket.on("disconnect", () => {
      console.log("A user disconnected:", socket.id);
    });
  });
};
