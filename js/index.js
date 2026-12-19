const navButton = document.querySelector(".nav__btn");
const navList = document.querySelector("#nav-list");
const postsButton = document.querySelector(".posts__btn");
const postsList = document.querySelector("#posts-list");

navButton.addEventListener("click", function () {
  const isOpen = navList.classList.toggle("nav__list--open");
  const buttonLabel = isOpen ? "Close menu" : "Open menu";
  navButton.setAttribute("aria-expanded", String(isOpen));
  navButton.setAttribute("aria-label", buttonLabel);
});

if (postsButton) {
  postsButton.addEventListener("click", function () {
    const isExpanded = postsList.classList.toggle("posts__list--expanded");
    const postsButtonLabel = isExpanded ? "View less" : "View more";
    postsButton.setAttribute("aria-expanded", String(isExpanded));
    postsButton.textContent = postsButtonLabel;
  });
}
