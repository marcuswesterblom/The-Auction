import { Server } from "socket.io";
import { Auction } from "../models/Auctions.mjs";
import type { Bid } from "../types/Bids.js";

// Utility function to end an auction and broadcast the result to all clients in the auction room
export const endAuctionAndBroadcast = async (auctionId: string, io: Server) => {
    const auction = await Auction.findById(auctionId);
    if (!auction) return;

    if (auction.bids.length === 0) {
        io.to(auctionId).emit("auctionEnded", { 
            winnerId: undefined, 
            finalPrice: auction.currentPrice 
        });
        return;
    }
    
    const highestBid: Bid = auction.bids.reduce((max, bid) => 
        bid.amount > max.amount ? bid : max
    );

    io.to(auctionId).emit("auctionEnded", { 
        winnerId: highestBid.bidder, 
        finalPrice: highestBid.amount 
    });
}
