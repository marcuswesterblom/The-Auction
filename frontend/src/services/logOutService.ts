export const logOutUser = async () => {
  const response = await fetch("http://localhost:3000/logout", {
    method: "POST",
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error("Could not log out user");
  }

  return response.json();
};
