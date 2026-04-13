import { socket } from "../socket/socket";
import { countdown } from "../utils/countdown";
import "../css/style.css";
import "../css/variables.css";
import "../css/auction.css";
import "../css/auctions.css";

const params = new URLSearchParams(window.location.search);
const auctionId = params.get("auctionId");

if (!auctionId) {
    console.error("Auction ID is missing in URL");
}

socket.on("connect", () => {
    console.log("Connected to Socket.IO server");

    // Join the auction room
    socket.emit("joinAuction", auctionId);

    // Receive auction data
    socket.on("auctionData", (auction) => {
        console.log("Auction:", auction);
        document.querySelector(".auctions-title")!.textContent = auction.title;

        const img = document.querySelector(".auction__image") as HTMLImageElement;
        img.src = auction.image;
        img.alt = auction.title;

        document.querySelector(".auction__current-bid")!.textContent = `${auction.currentPrice}`;
        document.querySelector(".auction__start-price")!.textContent = `${auction.startingPrice}`;
        
        countdown(auction.endTime, (text) => {
            document.querySelector(".auction__end-time")!.textContent = text;
        });
         
        document.querySelector(".text-container")!.textContent = auction.description;

        
    });

    // Listen for new bids
    socket.on("newBid", (bid) => {
        console.log("New bid:", bid);
        document.querySelector(".auction__current-bid")!.textContent = `${bid.amount}`;
        const item = document.createElement("p");
        item.textContent = `${bid.user.username} placed a bid of ${bid.amount}`;
        document.querySelector(".bid-container")!.appendChild(item);
    });

    // Auction ended
    socket.on("auctionEnded", (result) => {
        console.log("Auction ended:", result);
    });

    const placeBidBtn = document.querySelector(".btn") as HTMLButtonElement;

    if (placeBidBtn) {
        placeBidBtn.addEventListener("click", () => {
            const bidAmountInput = document.querySelector(".bid-amount") as HTMLInputElement;
            const bidAmount = Number(bidAmountInput.value);
            
            if (isNaN(bidAmount) || bidAmount <= 0) {
                alert("Invalid bid amount");
                bidAmountInput.value = "";
                return;
            }
            
            socket.emit("placeBid", { 
                auctionId, 
                amount: bidAmount
            });
        });
    }
});