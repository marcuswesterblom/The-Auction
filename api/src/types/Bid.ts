import { Types } from "mongoose";

export type Bid = {
    bidder: Types.ObjectId; // User ID
    amount: number;
    time: Date;
}