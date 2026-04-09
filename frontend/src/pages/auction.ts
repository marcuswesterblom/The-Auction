import { socket } from "../socket/socket";

const params = new URLSearchParams(window.location.search);
const auctionId = params.get("auctionId");

if (!auctionId) {
    console.error("Auction ID is missing in URL");
}

// Join the auction room
socket.emit("joinAuction", auctionId);

// Receive auction data
socket.on("auctionData", (auction) => {
    console.log("Auction:", auction);
});

// Listen for new bids
socket.on("newBid", (bid) => {
    console.log("New bid:", bid);
});

// Auction ended
socket.on("auctionEnded", (result) => {
    console.log("Auction ended:", result);
});

const placeBidButton = document.getElementById("placeBidButton") as HTMLButtonElement;

if (placeBidButton) {
    placeBidButton.addEventListener("click", () => {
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