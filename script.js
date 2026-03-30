document.addEventListener("DOMContentLoaded", function () {
  const btnNavEl = document.querySelector(".btn-mobile-nav");
  const headerEl = document.querySelector(".header");

  btnNavEl.addEventListener("click", function () {
    headerEl.classList.toggle("nav-open");
  });

  // Close mobile navigation when a link is clicked
  const allLinks = document.querySelectorAll(".main-nav-link");
  allLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      headerEl.classList.remove("nav-open");
    });
  });
});
