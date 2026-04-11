import { renderLoginForm } from "./pages/login";
import { renderRegisterForm } from "./pages/register";
import "./css/variables.css";
import "./css/style.css";
import "./css/loginRegisterForms.css";
import "./css/profile.css";
import "./pages/auction";
import { startPage } from "./utils/startPageUtil";

startPage();

document
  .getElementById("showRegisterBtn")
  ?.addEventListener("click", renderRegisterForm);

document
  .getElementById("showLoginBtn")
  ?.addEventListener("click", renderLoginForm);
