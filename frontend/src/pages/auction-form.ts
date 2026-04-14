import "../css/style.css";
import "../css/variables.css";
import "../css/forms.css";
import "../css/profile.css";

const createAuctionContainer = document.getElementById(
  "createAuctionContainer",
);

export const createAuctionForm = () => {
  if (!createAuctionContainer) return;

  createAuctionContainer.innerHTML = `
  <div class="create-auction-container" >
  <h2 class="page-title">Create auction</h2>
  <form id="createForm">
        <label for="title">Title:</label>
        <input type="text" name="title" id="titleInput" required />

        <label for="img">Image:</label>
        <input type="file" accept="img/*" name="image" id="imgInput" required />

        <label for="description">Description:</label>
        <input type="text" name="description" id="descriptionInput" required />

        <label for="startingPrice">Starting price:</label>
        <input type="number" name="startingPrice" id="startingPriceInput" required />

        <label for="endtime">Endtime:</label>
        <input type="datetime-local" name="endTime" id="endtimeInput" required/>

        <div class="form-btn">
            <button class="btn">Start auction</button>
        </div>
        <div class="error-container">
          <p id="errorMessage" class="error-message"></p>
        </div>
    </form>
  </div>`;
};

createAuctionForm();

document.getElementById("createForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const title = (document.getElementById("titleInput") as HTMLInputElement)
    .value;

  const imageInput = document.getElementById("imgInput") as HTMLInputElement;
  const fileName = imageInput.files?.[0].name;
  const image = fileName ? `/assets/${fileName}` : "";

  const description = (
    document.getElementById("descriptionInput") as HTMLInputElement
  ).value;
  const startingPrice = (
    document.getElementById("startingPriceInput") as HTMLInputElement
  ).value;
  const endTime = (document.getElementById("endtimeInput") as HTMLInputElement)
    .value;

  const errorMessage = document.getElementById("errorMessage");
  if (!errorMessage) return;

  const respone = await fetch("http://localhost:3000/auctions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, image, description, startingPrice, endTime }),
    credentials: "include",
  });

  const data = await respone.json();

  if (respone.ok) {
    location.href = "/auctions";
    console.log(image);
  } else {
    errorMessage.innerHTML = data.message;
  }
});
