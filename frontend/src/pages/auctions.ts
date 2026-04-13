import "../css/style.css";
import "../css/variables.css";
import "../css/auctions.css";
import type { Auction } from "../types/Auction";
import { fetchAuctions } from "../services/auctionService";

const checkAuth = () => {
  const cookies = document.cookie;
  if (!cookies.includes("login")) {
    window.location.href = "/index.html";
  }
};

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
    bid.textContent = `Current bid: ${auction.currentPrice}kr`;
    startPrice.textContent = `Start price: ${auction.startingPrice}kr`;

    priceContainer.append(bid, startPrice);
    textContainer.append(title, priceContainer);
    auctionLink.append(image, line, textContainer);
    auctionsContainer.appendChild(auctionLink);
  });
};

checkAuth();
const auctions = await fetchAuctions();
renderAuctions(auctions);
