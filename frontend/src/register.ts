export const renderRegisterForm = () => {
  document.getElementById("showRegisterBtn")?.addEventListener("click", () => {
    const formContainer = document.getElementById("formContainer");

    if (!formContainer) {
      return;
    } else {
      formContainer.innerHTML = "";
    }

    formContainer.innerHTML = `<div class="register-container">
        <h2>register</h2>
        <form id="registerForm">
            <label for="username">Username:</label>
            <input type="text" id="username" required />

            <label for="email">Email:</label>
            <input type="email" id="email" required />

            <label for="password">Password:</label>
            <input type="password" id="password" required />

            <button id="registerBtn" class="register-btn">Register user</button>
        </form>
    </div>`;
  });
};
