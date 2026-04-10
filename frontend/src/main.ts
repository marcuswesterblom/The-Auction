import { renderLoginForm } from "./pages/login";
import { renderRegisterForm } from "./pages/register";
import "./css/variables.css";
import "./css/style.css";
import "./css/loginRegisterForms.css";
import "./css/profile.css";
import "./pages/auction";
import { fetchAuctions } from "./services/auctionService";
import { renderAuctions } from "./pages/auctions";
import { startPage } from "./utils/startPageUtil";

startPage();

document
  .getElementById("showRegisterBtn")
  ?.addEventListener("click", renderRegisterForm);

document
  .getElementById("showLoginBtn")
  ?.addEventListener("click", renderLoginForm);

// test to see auctions
if (window.location.pathname === "/auctions") {
  const auctions = await fetchAuctions();
  renderAuctions(auctions);
}
