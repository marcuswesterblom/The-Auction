import type { Request, Response } from "express";
import { Auction } from "../models/Auction.mjs";

// GET - Get all auctions
export const getAuctions = async () => {
  const auctions = await Auction.find();

  if (!auctions || auctions.length === 0) {
    throw new Error("Auctions not found");
  }
  // find all auctions
  return auctions;
};

// GET - Get one auction
export const getAuctionById = async (id: string) => {
  const auction = await Auction.findById(id);

  if (!auction) {
    throw new Error("Auction not found");
  }
  // find auction with correct id
  return auction;
};

// POST - Create an auction
export const createAuction = async (data: any, userId: string) => {
  const { title, image, description, startingPrice, endTime } = data;
  // validation for if the fields exist

  if (!title || !image || !description || !startingPrice || !endTime) {
    throw new Error("Please fill in all required fields");
  }

  const auction = await Auction.create({
    title,
    image,
    description,
    startingPrice,
    currentPrice: startingPrice,
    seller: userId,
    endTime,
  });

  return auction;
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
