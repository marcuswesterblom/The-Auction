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
export const deleteAuction = async (req: Request, res: Response) => {
  try {
    const auction = await Auction.findById(req.params.id);

    if (!auction) {
      return res.status(404).json({ message: "Auction not found" });
    }

    if (auction.seller.toString() !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    if (auction.isActive) {
      return res.status(400).json({ message: "Cannot delete an active auction" });
    }

    await Auction.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: "Auction deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong " });
  }
};
