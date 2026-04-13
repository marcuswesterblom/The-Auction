import "../css/style.css";
import "../css/variables.css";
import "../css/auctions.css";

import { fetchAuctions } from "../services/auctionService";
import { renderAuctions, sortAuctions } from "../utils/auctionsUtils";

try {
  const auctions = await fetchAuctions();
  const sortSelect = document.getElementById("sort-by") as HTMLSelectElement;
  sortSelect.addEventListener("change", () => {
    const value = sortSelect.value;

    const sorted = sortAuctions(value, auctions);
    renderAuctions(sorted);
  });

  renderAuctions(auctions);
} catch (error) {
  console.log("Logged out");
  const app = document.getElementById("app");
  if (app) {
    app.innerHTML =
      "<p>You need to log in to view auctions</p> <a href='/login' class='go-to-login'>Log in</a>";
  }
}
