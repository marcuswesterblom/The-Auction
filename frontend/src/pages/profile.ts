import { getUserprofile } from "../services/getProfileService";

export const renderProfilePage = async () => {
  const app = document.getElementById("app");
  if (!app) return;
  try {
    const data = await getUserprofile();
    app.innerHTML = `<h1>Hello, ${data.username}</h1>
    <div class="links">
      <a href="/auctions" class="btn" >View auctions</a>
      <a href="/auction-form" class="btn" >Create auction</a>
    </div>`;
  } catch (error) {
    app.innerHTML = `<h1>Could not fetch user profile.</h1>`;
    console.error(error);
  }
};
