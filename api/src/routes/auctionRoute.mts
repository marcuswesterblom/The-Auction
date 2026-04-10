import { Router } from "express";
import {
  createAuction,
  deleteAuction,
  getAuctionById,
  getAuctions,
} from "../controllers/auctionController.mjs";
import { requireLogin } from "../middleware/requireLogin.mjs";

const auctionRouter = Router();

// GET - All auctions
auctionRouter.get("/", requireLogin, getAuctions);
// GET - One auction
auctionRouter.get("/:id", requireLogin, getAuctionById);
// POST - Create auction
auctionRouter.post("/", requireLogin, createAuction);
// DELETE - Delete auction
//Maybe remove this completely if user shouldn't be able to delete auction
auctionRouter.delete("/:id", deleteAuction);

export default auctionRouter;
