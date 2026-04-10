import { renderLoginForm } from "./login";
import { renderRegisterForm } from "./register";
import "./css/variables.css";
import "./css/style.css";
import "./css/loginRegisterForms.css";
import { startPage } from "./startPageUtil";

startPage();

document
  .getElementById("showRegisterBtn")
  ?.addEventListener("click", renderRegisterForm);

document
  .getElementById("showLoginBtn")
  ?.addEventListener("click", renderLoginForm);
