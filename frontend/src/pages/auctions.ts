import type { Auction } from "../types/Auction";

const auctions = await fetch("http://localhost:3000/auctions");
const data = (await auctions.json()) as Auction[];

data.forEach((auction) => {});
