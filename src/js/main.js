import "../scss/main.scss";
import logoUrl from "../assets/icons/logo.svg";
import dashboardUrl from "../assets/images/hero-dashboard.png";

const headerLogo = document.getElementById("header-logo");
const heroDashboard = document.getElementById("hero-dashboard");

if (headerLogo) headerLogo.src = logoUrl;
if (heroDashboard) heroDashboard.src = dashboardUrl;

const burger = document.querySelector(".header__burger");
const nav = document.querySelector(".header__nav");
const dropdowns = document.querySelectorAll(".header__item--dropdown");

if (burger && nav) {
  burger.addEventListener("click", () => {
    const isOpen = burger.classList.toggle("is-open");
    nav.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", isOpen);
  });
}

dropdowns.forEach((item) => {
  const btn = item.querySelector(".header__link");
  btn.addEventListener("click", () => {
    const isActive = item.classList.toggle("is-active");
    btn.setAttribute("aria-expanded", isActive);
  });
});
