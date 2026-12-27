"use strict";

const siteHeader = document.querySelector(".site-header");
const menuToggle = siteHeader.querySelector(".menu-toggle");

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
}
menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!open));
});
document.addEventListener("click", event => {
  if (!siteHeader.contains(event.target) || event.target.closest("a")) closeMenu();
});
document.addEventListener("focusin", event => {
  if (!siteHeader.contains(event.target)) closeMenu();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menuToggle.focus();
  }
});
window.matchMedia("(max-width:760px)").addEventListener("change", closeMenu);
function updateHeaderBackground() {
  siteHeader.classList.toggle("scrolled", window.scrollY > 8);
}
window.addEventListener("scroll", updateHeaderBackground, {passive:true});
updateHeaderBackground();
