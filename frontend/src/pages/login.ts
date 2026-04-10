import { renderProfilePage } from "./profile";

const loginForm = document.getElementById("loginFormContainer");

export const renderLoginForm = () => {
  const registerForm = document.getElementById("registerFormContainer");
  if (!loginForm) {
    return;
  } else {
    loginForm.innerHTML = "";
    registerForm?.classList.add("hidden");
    loginForm.classList.remove("hidden");
  }

  loginForm.innerHTML = `<div class="login-container">
    <h2>Login</h2>
    <form id="loginForm">
        <label for="email">Email:</label>
        <input type="text" id="loginEmail" class="login-input" required autocomplete="off" />

        <label for="password">Password:</label>
        <input type="password" id="loginPassword" class="login-input" required />
        
        <div class="form-btn">
          <button id="loginBtn" class="btn">Log in</button>
        </div>
        <div class="error-container">
          <p id="errorMessage" class="error-message"></p>
        </div>
    </form>`;
};

loginForm?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = (document.getElementById("loginEmail") as HTMLInputElement)
    .value;
  const password = (
    document.getElementById("loginPassword") as HTMLInputElement
  ).value;

  const errorMessage = document.getElementById("errorMessage");
  if (!errorMessage) return;

  const response = await fetch("http://localhost:3000/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
    credentials: "include",
  });

  const data = await response.json();

  if (response.ok) {
    renderProfilePage();
    console.log("inloggad: ", response.ok, "Hello, ", data.user);
  } else {
    errorMessage.innerHTML = data.message;
  }
});
