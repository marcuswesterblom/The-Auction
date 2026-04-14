import type { Message } from "../types/message";
import { renderLoginForm } from "./login";

const registerForm = document.getElementById("registerFormContainer");
const loginForm = document.getElementById("loginFormContainer");

export const renderRegisterForm = () => {
  if (!registerForm) {
    return;
  } else {
    registerForm.innerHTML = "";
    loginForm?.classList.add("hidden");
    registerForm.classList.remove("hidden");
  }

  registerForm.innerHTML = `<div class="register-container">
        <h2>Register</h2>
        <form id="registerForm">
            <label for="username">Username:</label>
            <input type="text" id="registerUsername" required autocomplete="off" />

            <label for="email">Email:</label>
            <input type="email" id="registerEmail" required autocomplete="off" />

            <label for="password">Password:</label>
            <input type="password" id="registerPassword" required />
            <div class="form-btn">
              <button id="registerBtn" class="btn">Register user</button>
            </div>
            <div class="error-container">
              <p id="errorMessage" class="error-message"></p>
            </div>
        </form>
    </div>`;
};

registerForm?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = (
    document.getElementById("registerUsername") as HTMLInputElement
  ).value;
  const email = (document.getElementById("registerEmail") as HTMLInputElement)
    .value;
  const password = (
    document.getElementById("registerPassword") as HTMLInputElement
  ).value;
  const errorMessage = document.getElementById("errorMessage");
  if (!errorMessage) return;

  const response = await fetch("http://localhost:3000/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, email, password }),
  });

  const data: Message = await response.json();

  if (response.ok) {
    renderLoginForm();
  } else {
    errorMessage.innerHTML = data.message;
  }
});
