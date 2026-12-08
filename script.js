const button = document.querySelector("#add-clothing-button");
const message = document.querySelector("#message");

button.addEventListener("click", function () {
  message.textContent = "Nice! We’ll add your first clothing item in the next milestone.";
});