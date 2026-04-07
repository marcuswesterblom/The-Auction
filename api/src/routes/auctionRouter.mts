import { Router } from "express";
import {
  getAuctions,
  getSpecificAuction,
} from "../controllers/auctionController.mjs";

const router = Router();

// GET - All auctions
router.get("/auctions", getAuctions);

// GET - One auction
router.get("/auctions/:id", getSpecificAuction);

export default router;
