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
        <input type="text" id="loginEmail class="login-input" required autocomplete="off" />

        <label for="password">Password:</label>
        <input type="password" id="loginPassword" class="login-input" required />

        <button id="loginBtn" class="btn">Log in</button>
    </form>`;
};

loginForm?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = (document.getElementById("loginEmail") as HTMLInputElement)
    .value;
  const password = (
    document.getElementById("loginPassword") as HTMLInputElement
  ).value;

  const response = await fetch("http://localhost:3000/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
    credentials: "include",
  });

  if (response.ok) {
    console.log("inloggad: ", response.ok);
  } else {
    console.log("could not log in");
  }
});
