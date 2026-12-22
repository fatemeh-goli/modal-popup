let openModalButton = document.getElementById("open-modal-button");
let modal = document.getElementById("modal");
openModalButton.addEventListener("click", function () {
  modal.classList.add("show-modal");
});
let closeModalButton = document.getElementById("close-modal-button");
closeModalButton.addEventListener("click", function () {
  modal.classList.remove("show-modal");
});
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    modal.classList.remove("show-modal");
  }
});
