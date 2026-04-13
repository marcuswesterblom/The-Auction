import type { Auction } from "../types/Auction";

export const renderAuctions = (auctions: Auction[]) => {
  //get wrapper div and h1
  const auctionsContainer = document.getElementById("auctions-container");
  if (!auctionsContainer) return;
  auctionsContainer.innerHTML = "";

  // if no auctions exist, displays message and returns
  if (!auctions || auctions.length === 0) {
    auctionsContainer.innerHTML =
      "<p class='no-auctions-message'>No auctions available</p>";
    return;
  }

  //loop through auctions
  auctions.forEach((auction) => {
    //create elements
    const auctionLink = document.createElement("a");
    const image = document.createElement("img");
    const line = document.createElement("hr");
    const title = document.createElement("h2");
    const bid = document.createElement("p");
    const startPrice = document.createElement("p");
    const textContainer = document.createElement("div");
    const priceContainer = document.createElement("div");

    //set class names
    auctionLink.className = "auction";
    image.className = "auction__image";
    line.className = "line";
    title.className = "auction__title";
    bid.className = "auction__bid";
    startPrice.className = "auction__start-price";
    textContainer.className = "text-container";
    priceContainer.className = "price-container";

    //set elements to auction properties
    auctionLink.href = `/auction.html?auctionId=${auction._id}`;
    image.src = auction.image;
    title.textContent = auction.title;

    const endDate = new Date(auction.endTime);
    if (endDate.getTime() <= Date.now()) {
      console.log("No time left");
      bid.textContent = "Bidding is over";
      bid.style.color = "#FF0000";
    } else {
      console.log("Still time left");
      bid.textContent = `Current bid: ${auction.currentPrice}kr`;
    }

    startPrice.textContent = `Start price: ${auction.startingPrice}kr`;

    priceContainer.append(bid, startPrice);
    textContainer.append(title, priceContainer);
    auctionLink.append(image, line, textContainer);
    auctionsContainer.appendChild(auctionLink);
  });
};

export const sortAuctions = (
  sortBy: string,
  auctions: Auction[],
): Auction[] => {
  let sortedAuctions = [...auctions]; // create copy so as not to mutate original

  switch (sortBy) {
    case "createdAtDesc":
      // show newest auctions first
      sortedAuctions.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
      break;
    case "createdAtAsc":
      // show oldest first
      sortedAuctions.sort(
        (a, b) =>
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
      );
      break;
    case "timeLeftAsc":
      // show auctions that end soon first
      sortedAuctions.sort(
        (a, b) => new Date(a.endTime).getTime() - new Date(b.endTime).getTime(),
      );
      break;
    case "timeLeftDesc":
      // show auctions that end soon first
      sortedAuctions.sort(
        (a, b) => new Date(b.endTime).getTime() - new Date(a.endTime).getTime(),
      );
      break;
    case "priceAsc":
      // show auctions with lowest price first
      sortedAuctions.sort((a, b) => a.currentPrice - b.currentPrice);
      break;
    case "priceDesc":
      // show auctions with highest price first
      sortedAuctions.sort((a, b) => b.currentPrice - a.currentPrice);
      break;
  }

  return sortedAuctions;
};
