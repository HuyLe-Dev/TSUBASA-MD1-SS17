let btnHide = document.querySelector(".btn-close");
let btnModal = document.querySelector(".btnModal");
let modal = document.querySelector(".modal");
btnHide.onclick = function () {
  modal.style.display = "none";
};
btnModal.onclick = function () {
  modal.style.display = "block";
};
