const navButton = document.querySelector(".nav__btn");
const navList = document.querySelector("#nav-list");

navButton.addEventListener("click", function () {
  const isOpen = navList.classList.toggle("nav__list--open");
  const buttonLabel = isOpen ? "Close menu" : "Open menu";
  navButton.setAttribute("aria-expanded", String(isOpen));
  navButton.setAttribute("aria-label", buttonLabel);
});
