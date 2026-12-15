import "../scss/main.scss";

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

const billingToggle = document.querySelector(".pricing__toggle");
const prices = document.querySelectorAll(".pricing-card__price");

if (billingToggle && prices.length) {
  billingToggle.addEventListener("click", () => {
    const isYearly = billingToggle.classList.toggle("is-active");
    billingToggle.setAttribute("aria-checked", isYearly);

    prices.forEach((priceEl) => {
      priceEl.textContent = isYearly
        ? priceEl.dataset.yearly
        : priceEl.dataset.monthly;
    });
  });
}
