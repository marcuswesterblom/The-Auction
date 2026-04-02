import { model, Schema } from "mongoose";

const auctionSchema = new Schema({
  title: { type: String, required: true },
  image: { type: String, required: true },
  description: { type: String, required: true },
  startingPrice: { type: Number, required: true },
  currentPrice: { type: Number, required: true },
  endTime: { type: Date, required: true },
  bids: [
    {
      bidder: { type: Schema.Types.ObjectId, ref: "User", required: true },
      amount: { type: Number, required: true },
      time: { type: Date, default: Date.now },
    },
  ],
});

export const Auction = model("Auction", auctionSchema);