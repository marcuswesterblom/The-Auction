import type { Request, Response } from "express";
import { Auction } from "../models/Auctions.mjs";

// GET - Get all auctions
export const getAuctions = async (_req: Request, res: Response) => {
  try {
    const auctions = await Auction.find();

    if (!auctions) {
      throw new Error("Couldn't get auctions");
    }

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
      /* return res
        .status(404)
        .json({ message: "An auction with that id doesn't exist" }); */

      throw new Error("An auction with that id doesn't exist");
    }

    res.json(auction);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong " });
  }
};

// POST - Create an auction
export const createAuction = async (req: Request, res: Response) => {
  try {
    // Get title, image, description, start price and endtime
    const { title, image, description, startingPrice, endTime } = req.body;
    // Get seller - wait until login has been handled

    // Validation for if the fields exist
    if (!title || !image || !description || !startingPrice || !endTime) {
      return res
        .status(400)
        .json({ message: "Please fill in all required fields" });
    }
    // Set current price to start price
    const currentPrice = startingPrice;

    // Save to database
    const createdAuction = await Auction.create({
      title,
      image,
      description,
      startingPrice,
      currentPrice,
      endTime,
    });

    res.status(201).json(createdAuction);
  } catch (error) {
    console.error(500);
    res.status(500).json({ message: "Something went wrong " });
  }
};

// DELETE - Remove auction when finished
export const deleteAuction = async (req: Request, res: Response) => {
  try {
    const auctionId = req.params.id;
    const auctionToRemove = Auction.findById(auctionId);

    if (!auctionToRemove) {
      throw new Error("An auction with that id doesn't exist");
    }
  } catch (error) {
    console.error(500);
    res.status(500).json({ message: "Something went wrong " });
  }
};
