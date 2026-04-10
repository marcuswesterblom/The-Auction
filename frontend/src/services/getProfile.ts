export const getUserprofile = async () => {
  const response = await fetch("http://localhost:3000/profile", {
    method: "GET",
    credentials: "include",
  });

  return response.json();
};
