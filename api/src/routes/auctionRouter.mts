import { Router } from "express";
import {
  createAuction,
  getAuctions,
  getSpecificAuction,
  placeBidOnAuction,
} from "../controllers/auctionController.mjs";

const router = Router();

// GET - All auctions
router.get("/auctions", getAuctions);
// GET - One auction
router.get("/auctions/:id", getSpecificAuction);
// POST - Create auction
router.post("/auctions", createAuction);
// POST - Place bid
router.post("/auctions/:id", placeBidOnAuction);

export default router;
