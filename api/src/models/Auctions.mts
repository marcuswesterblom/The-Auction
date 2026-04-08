import { model, Schema } from "mongoose";

const auctionSchema = new Schema(
  {
    title: { type: String, required: true, maxlength: 100 },
    image: { type: String, required: true },
    description: { type: String, required: true },
    startingPrice: { type: Number, required: true, min: 0 },
    currentPrice: { type: Number, required: true },
    seller: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    endTime: { type: Date, required: true },
    bids: [
      {
        bidder: { type: Schema.Types.ObjectId, ref: "User", required: true },
        amount: { type: Number, required: true },
        time: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true },
);

export const Auction = model("Auction", auctionSchema);
