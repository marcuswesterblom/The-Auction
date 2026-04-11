import "../css/style.css";
import "../css/variables.css";
import "../css/auctions.css";
import type { Auction } from "../types/Auction";
import { fetchAuctions } from "../services/auctionService";

export const renderAuctions = (auctions: Auction[]) => {
  //get wrapper div and h1
  const app = document.getElementById("app");
  if (app) {
    app.innerHTML = "";
  }

  const pageTitle = document.getElementById("page-title");

  if (!pageTitle) {
    const title = document.createElement("h1");
    title.className = "auctions-title";
    title.textContent = "Auctions";
    app?.appendChild(title);
  } else {
    pageTitle.className = "auctions-title";
    pageTitle.innerText = "Auctions";
    app?.appendChild(pageTitle);
  }

  // if no auctions exist, displays message and returns
  if (!auctions || auctions.length === 0) {
    const message = document.createElement("p");
    message.className = "no-auctions-message";
    message.innerText = "No auctions available";
    return;
  }

  //create container for all auctions
  const auctionContainer = document.createElement("div");
  auctionContainer.className = "auctions-container";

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
    auctionContainer.appendChild(auctionLink);

    app?.append(auctionContainer);
  });
};

const auctions = await fetchAuctions();
console.log(auctions);
renderAuctions(auctions);
