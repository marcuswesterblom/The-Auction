import { Router } from "express";
import {
  createAuction,
  getAuctions,
  getSpecificAuction,
} from "../controllers/auctionController.mjs";

const router = Router();

// GET - All auctions
router.get("/auctions", getAuctions);
// GET - One auction
router.get("/auctions/:id", getSpecificAuction);
// POST - Create auction
router.post("/auctions", createAuction);

export default router;
