import { Router } from "express";
import {
  createAuction,
  deleteAuction,
  getAuctionById,
  getAuctions,
} from "../controllers/auctionController.mjs";

const auctionRouter = Router();

// GET - All auctions
auctionRouter.get("/", getAuctions);
// GET - One auction
auctionRouter.get("/:id", getAuctionById);
// POST - Create auction
auctionRouter.post("/", createAuction);
// DELETE - Delete auction
auctionRouter.delete("/:id", deleteAuction);

export default auctionRouter;
