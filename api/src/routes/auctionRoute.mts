import { Router } from "express";
import {
  createAuction,
  deleteAuction,
  getAuctionById,
  getAuctions,
} from "../controllers/auctionController.mjs";
import { auth } from "../middleware/auth.js";

const auctionRouter = Router();

// GET - All auctions
auctionRouter.get("/", auth, getAuctions);
// GET - One auction
auctionRouter.get("/:id", auth, getAuctionById);
// POST - Create auction
auctionRouter.post("/", auth, createAuction);
// DELETE - Delete auction
//Maybe remove this completely if user shouldn't be able to delete auction
auctionRouter.delete("/:id", deleteAuction);

export default auctionRouter;
