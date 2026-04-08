import { Router } from "express";
import {
  createAuction,
  deleteAuction,
  getAuctionById,
  getAuctions,
} from "../controllers/auctionController.mjs";

const auctionRouter = Router();

// GET - All auctions
auctionRouter.get("/auctions", getAuctions);
// GET - One auction
auctionRouter.get("/auctions/:id", getAuctionById);
// POST - Create auction
auctionRouter.post("/auctions", createAuction);
// DELETE - Delete auction
auctionRouter.delete("/auctions/:id", deleteAuction);

export default auctionRouter;
