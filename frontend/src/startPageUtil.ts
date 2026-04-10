import { renderLoginForm } from "./login";
import { renderProfilePage } from "./profile";
import { getUserprofile } from "./services/getProfile";

export const startPage = async () => {
  const loggedinUser = await getUserprofile();

  if (loggedinUser) {
    renderProfilePage();
  } else {
    renderLoginForm();
  }
};
