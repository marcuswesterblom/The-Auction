import { socket } from "../socket/socket";
import { countdown } from "../utils/countdown";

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
        document.getElementById("auctionTitle")!.textContent = auction.title;

        const imgContainer = document.getElementById("auctionContainer");
        const img = document.createElement("img");
        img.src = auction.image;
        img.alt = auction.title;
        imgContainer!.appendChild(img);

        document.getElementById("currentBid")!.textContent = `${auction.currentPrice}`;
        document.getElementById("startPrice")!.textContent = `${auction.startingPrice}`;
        
        countdown(auction.endTime, (text) => {
            document.getElementById("endTime")!.textContent = text;
        });
         
        document.getElementById("description")!.textContent = auction.description;
    });

    // Listen for new bids
    socket.on("newBid", (bid) => {
        console.log("New bid:", bid);
        document.getElementById("currentBid")!.textContent = `${bid.amount}`;
    });

    // Auction ended
    socket.on("auctionEnded", (result) => {
        console.log("Auction ended:", result);
    });

    const placeBidBtn = document.getElementById("placeBidBtn") as HTMLButtonElement;

    if (placeBidBtn) {
        placeBidBtn.addEventListener("click", () => {
            const bidAmountInput = document.getElementById("bidAmount") as HTMLInputElement;
            const bidAmount = Number(bidAmountInput.value);
            
            if (isNaN(bidAmount) || bidAmount <= 0) {
                console.error("Invalid bid amount");
                return;
            }
            
            socket.emit("placeBid", { 
                auctionId, 
                amount: bidAmount
            });
        });
    }
});