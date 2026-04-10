import { renderLoginForm } from "../pages/login";
import { renderProfilePage } from "../pages/profile";
import { getUserprofile } from "../services/getProfile";

export const startPage = async () => {
  const loggedinUser = await getUserprofile();

  if (loggedinUser) {
    renderProfilePage();
  } else {
    renderLoginForm();
  }
};
