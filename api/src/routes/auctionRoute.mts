import express from "express";
import {
  createAuction,
  deleteAuction,
  getAuctionById,
  getAuctions,
} from "../controllers/auctionController.mjs";
import { auth } from "../middleware/auth.js";

export const auctionRouter = express.Router();

// GET - All auctions
auctionRouter.get("/", auth, async (_req, res) => {
  try {
    const auctions = await getAuctions(); // get all auctions

    if (!auctions || auctions.length === 0) {
      return res.status(404).json({ message: "Auctions not found" });
    }
    return res.status(200).json(auctions);
  } catch (error) {
    if (error instanceof Error) {
      res.status(400).json({ message: error.message });
    } else {
      res.status(500).json({ message: "Something went wrong" });
    }
  }
});

// GET - One auction
auctionRouter.get("/:id", auth, async (req, res) => {
  try {
    const auction = await getAuctionById(req.params.id as string);

    if (!auction) {
      return res.status(404).json({ message: "Auction not found" });
    }
    res.status(200).json(auction);
  } catch (error) {
    if (error instanceof Error) {
      res.status(400).json({ message: error.message });
    } else {
      res.status(500).json({ message: "Something went wrong " });
    }
  }
});

// POST - Create auction
auctionRouter.post("/", auth, async (req, res) => {
  try {
    const { title, image, description, startingPrice, endTime } = req.body;

    // validation for if the fields exist
    if (!title || !image || !description || !startingPrice || !endTime) {
      return res
        .status(400)
        .json({ message: "Please fill in all required fields" });
    }

    const currentPrice = startingPrice;
    const seller = req.user.id;

    const createdAuction = createAuction({
      title,
      image,
      description,
      startingPrice,
      currentPrice,
      seller,
      endTime,
    });

    res.status(201).json(createdAuction);
  } catch (error) {
    if (error instanceof Error) {
      res.status(400).json({ message: error.message });
    } else {
      res.status(500).json({ message: "Something went wrong " });
    }
  }
});
// DELETE - Delete auction
auctionRouter.delete("/:id", async (req, res) => {
  try {
    const userId = req.user?.id;
    if(!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    await deleteAuction(req.params.id, userId);

    return res.status(200).json({ message: "Auction deleted" });

  } catch (error) {
    if (error instanceof Error) {
      return res.status(400).json({ message: error.message });
    }

    return res.status(500).json({ message: "Something went wrong" });
  }
});

