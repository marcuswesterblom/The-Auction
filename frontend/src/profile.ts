import { getUserprofile } from "./services/getProfile";

export const renderProfilePage = async () => {
  const app = document.getElementById("app");
  if (!app) return;
  try {
    const data = await getUserprofile();
    app.innerHTML = `<h1>Hello, ${data.username}</h1>
    <button class="btn" >View auctions</button>
    <button class="btn" >Create Auction</button>`;
  } catch (error) {
    app.innerHTML = `<h1>Could not fetch user profile.</h1>`;
    console.error(error);
  }
};
