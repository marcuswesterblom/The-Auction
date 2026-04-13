import "../css/style.css";
import "../css/variables.css";
import "../css/auctions.css";

import { fetchAuctions } from "../services/auctionService";
import { renderAuctions } from "../utils/auctionsUtils";

try {
  const auctions = await fetchAuctions();
  renderAuctions(auctions);
} catch (error) {
  console.log("Logged out");
  const app = document.getElementById("app");
  if (app) {
    app.innerHTML =
      "<p>You need to log in to view auctions</p> <a href='/login' class='go-to-login'>Log in</a>";
  }
}
