import type { Auction } from "../types/Auction";

export const fetchAuctions = async (): Promise<Auction[]> => {
  const response = await fetch("http://localhost:3000/auctions");
  return (await response.json()) as Auction[];
};
