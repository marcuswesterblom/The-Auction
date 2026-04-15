import type { Request, Response } from "express";
import { Auction } from "../models/Auction.mjs";
import jwt from "jsonwebtoken";
import type { UserDTO } from "../models/UserDTO.mjs";

// GET - Get all auctions
export const getAuctions = async (_req: Request, res: Response) => {
  try {
    // find all auctions
    const auctions = await Auction.find();

    if (!auctions) {
      return res.status(404).json({ message: "Auctions not found" });
    }

    res.status(200).json(auctions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong" });
  }
};

// GET - Get one auction
export const getAuctionById = async (req: Request, res: Response) => {
  try {
    // find auction with correct id
    const auction = await Auction.findById(req.params.id);

    if (!auction) {
      return res.status(404).json({ message: "Auction not found" });
    }

    res.status(200).json(auction);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong " });
  }
};

// POST - Create an auction
export const createAuction = async (req: Request, res: Response) => {
  try {
    // get title, image, description, start price and end time
    const { title, image, description, startingPrice, endTime } = req.body;
    // Get seller - wait until login has been handled

    // validation for if the fields exist
    if (!title || !image || !description || !startingPrice || !endTime) {
      return res
        .status(400)
        .json({ message: "Please fill in all required fields" });
    }
    // set current price to start price
    const currentPrice = startingPrice;

    // get id of logged in user and set seller to user id
    const seller = req.user.id;

    // save to database
    const createdAuction = await Auction.create({
      title,
      image,
      description,
      startingPrice,
      currentPrice,
      seller,
      endTime,
    });

    res.status(201).json(createdAuction);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong " });
  }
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
