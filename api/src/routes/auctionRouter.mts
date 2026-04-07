import { Router } from "express";
import {
  createAuction,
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

export default router;
