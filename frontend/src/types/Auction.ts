import type { Bid } from "./Bid";

export type Auction = {
  _id: string;
  title: string;
  image: string;
  description: string;
  startingPrice: number;
  currentPrice: number;
  seller: string;
  winner?: string;
  isActive: boolean;
  endTime: string;
  createdAt: string;
  bids: Bid[];
};
