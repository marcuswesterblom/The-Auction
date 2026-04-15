import { socket } from "../socket/socket";
import { countdown } from "../utils/countdown";
import "../css/style.css";
import "../css/variables.css";
import "../css/auction.css";
import "../css/auctions.css";
import type { Bid } from "../types/Bid";
import { renderBid } from "../utils/renderBid";

const params = new URLSearchParams(window.location.search);
const auctionId = params.get("auctionId");

if (!auctionId) {
    console.error("Auction ID is missing in URL");
}

socket.on("connect", () => {
    console.log("Connected to Socket.IO server");

    // Join the auction room
    socket.emit("joinAuction", auctionId);

});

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

    auction.bids.forEach((bid: Bid) => {
        const username = bid.bidder?.username ?? "Unknown bidder";
        renderBid(username, bid.amount, bid.time);
    });
    
});

// Listen for new bids
socket.on("newBid", (bid) => {
    console.log("New bid:", bid);
    document.querySelector(".auction__current-bid")!.textContent = `${bid.amount}`;
    renderBid(bid.user.username, bid.amount, bid.time);
});

// Auction ended
socket.on("auctionEnded", (result) => {
    console.log("Auction ended:", result);
});

socket.on("bidError", (error) => {
alert(error.message);
});

const placeBidBtn = document.querySelector(".btn") as HTMLButtonElement;

placeBidBtn?.addEventListener("click", () => {
    const bidAmountInput = document.querySelector(".bid-amount") as HTMLInputElement;
    const bidAmount = Number(bidAmountInput.value);

    if (isNaN(bidAmount) || bidAmount <= 0) {
        alert("Invalid bid amount");
        return;
    }

    socket.emit("placeBid", {
        auctionId,
        amount: bidAmount
    });
    bidAmountInput.value = "";
}); 

const deleteBtn = document.querySelector(".delete-btn") as HTMLButtonElement;

deleteBtn?.addEventListener("click", async () => {
    if (!auctionId) return;

    const confirmDelete = confirm("Are you sure you want to delete this auction? This action cannot be undone.");
    if (!confirmDelete) return;

    try {
        const res = await fetch(`http://localhost:3000/auctions/${auctionId}`, {
            method: "DELETE",
            credentials: "include",
        });
        const data = await res.json();

        if (!res.ok) {
            alert(data.message || "Failed to delete auction");
            return;
        }

        alert("Auction deleted successfully");
        window.location.href = "/auctions.html";

    } catch (error) {
        console.error("Error deleting auction:", error);
        alert("An error occurred while deleting the auction");
    }
});