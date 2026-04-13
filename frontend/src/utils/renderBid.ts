export const renderBid = (username: string, amount: number, time: string) => {
    const bidContainer = document.querySelector(".bid-container")!;
    const item = document.createElement("p");
    item.textContent = `${username} placed a bid of ${amount} kr – ${new Date(time).toLocaleString("sv-SE")}`;
    bidContainer.appendChild(item);
};