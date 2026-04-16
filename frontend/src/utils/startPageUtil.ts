import { renderLoginForm } from "../pages/login";
import { renderProfilePage } from "../pages/profile";
import { getUserprofile } from "../services/getProfileService";

export const startPage = async () => {
  try {
    const loggedinUser = await getUserprofile();

    if (loggedinUser) {
      renderProfilePage();
    } //  else {
    //   renderLoginForm();
    // }
  } catch (error) {
    console.log("user not logged in");
  }
};
