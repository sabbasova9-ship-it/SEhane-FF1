const menuButton = document.querySelector("#menu-button");
const nav = document.querySelector("#nav");
menuButton.addEventListener("click", function () {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", isOpen);
});
