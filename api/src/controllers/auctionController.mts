import type { Request, Response } from "express";
import { Auction } from "../models/Auction.mjs";

// GET - Get all auctions
export const getAuctions = async () => {
  // find all auctions
  return await Auction.find();
};

// GET - Get one auction
export const getAuctionById = async (id: string) => {
  // find auction with correct id
  return await Auction.findById(id);
};

// POST - Create an auction
export const createAuction = async (data: Object) => {
  return await Auction.create(data);
};

// DELETE - Remove auction when finished
export const deleteAuction = async (id: string, userId: string) => {
    const auction = await Auction.findById(id);

    if (!auction) {
      throw new Error("Auction not found");
    }

    if (auction.seller.toString() !== userId) {
      throw new Error("Unauthorized");
    }

    if (auction.isActive) {
      throw new Error("Cannot delete an active auction");
    }

    await Auction.findByIdAndDelete(id);

    return { message: "Auction deleted successfully" };

  };
