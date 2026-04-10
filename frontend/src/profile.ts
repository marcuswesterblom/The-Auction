import { getUserprofile } from "./services/getProfile";

export const renderProfilePage = async () => {
  const data = await getUserprofile();
  const app = document.getElementById("app");

  if (app) {
    app.innerHTML = `<h1>You have been hacked, ${data.username}</h1>`;
  }
};
