import { renderLoginForm } from "./login";
import { renderRegisterForm } from "./register";
import "./css/variables.css";
import "./css/style.css";
import "./css/loginRegisterForms.css";
import "./style.css";
import "./pages/auction";

document
  .getElementById("showRegisterBtn")
  ?.addEventListener("click", renderRegisterForm);

document
  .getElementById("showLoginBtn")
  ?.addEventListener("click", renderLoginForm);

