export const getUserprofile = async () => {
  const response = await fetch("http://localhost:3000/profile", {
    method: "GET",
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error("Could not fetch user profile");
  }

  return response.json();
};
