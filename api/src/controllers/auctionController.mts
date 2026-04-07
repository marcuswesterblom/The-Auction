import type { Request, Response } from "express";
import { Auction } from "../models/Auctions.mjs";

// GET - Get all auctions
export const getAuctions = async (_req: Request, res: Response) => {
  try {
    const auctions = await Auction.find();
    res.json(auctions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong" });
  }
};

// GET - Get one auction
export const getSpecificAuction = async (req: Request, res: Response) => {
  try {
    const auctionId = req.params.id;
    const auction = await Auction.findById(auctionId);

    if (!auction) {
      return res
        .status(404)
        .json({ message: "An auction with that id doesn't exist" });
    }

    res.json(auction);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong " });
  }
};

// POST - Create an auction
export const createAuction = async (req: Request, res: Response) => {
  // Get title, image, description, start price and endtime
  const { title, image, description, startingPrice, endTime } = req.body;

  // Get seller

  // Set current price to start price

  // Save to database
};

// POST - Place a bid
export const placeBidOnAuction = async (req: Request, res: Response) => {};
