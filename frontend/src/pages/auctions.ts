import "../css/style.css";
import "../css/variables.css";
import "../css/auctions.css";

import { fetchAuctions } from "../services/auctionService";
import { renderAuctions, sortAuctions } from "../utils/auctionsUtils";
import { logOutUser } from "../services/logOutService";

try {
  const auctions = await fetchAuctions();
  const sortSelect = document.getElementById("sort-by") as HTMLSelectElement;
  const logOut = document.getElementById("logOut");

  //make sure auctions render out according to value in select
  const sortedInitial = sortAuctions(sortSelect.value, auctions);
  renderAuctions(sortedInitial);

  sortSelect.addEventListener("change", () => {
    const value = sortSelect.value;

    const sorted = sortAuctions(value, auctions);
    renderAuctions(sorted);
  });

  logOut?.addEventListener("click", async () => {
    await logOutUser();
    location.href = "/login";
  });
} catch (error) {
  console.log("Logged out");
  const app = document.getElementById("app");
  if (app) {
    app.innerHTML =
      "<p>You need to log in to view auctions</p> <a href='/login' class='go-to-login'>Log in</a>";
  }
}
