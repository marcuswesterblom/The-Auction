import { Router } from "express";
import {
  createAuction,
  deleteAuction,
  getAuctionById,
  getAuctions,
} from "../controllers/auctionController.mjs";

const router = Router();

// GET - All auctions
router.get("/auctions", getAuctions);
// GET - One auction
router.get("/auctions/:id", getAuctionById);
// POST - Create auction
router.post("/auctions", createAuction);
// DELETE - Delete auction
router.delete("/auctions/:id", deleteAuction);

export default router;
