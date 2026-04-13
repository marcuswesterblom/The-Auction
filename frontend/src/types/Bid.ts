export type Bid = {
  bidder: {
    _id: string;
    username: string;
  };
  amount: number;
  time: string;
};
