import mongoose, { model, Schema } from "mongoose";

const BlacklistSchema = new Schema(
  {
    token: {
      type: String,
      required: true,
      ref: "User",
    },
  },
  { timestamps: true },
);

export const Blacklist = model("Blacklist", BlacklistSchema);
