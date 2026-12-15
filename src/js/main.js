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

const ctaForm = document.querySelector(".cta__form");
const ctaInput = document.querySelector(".cta__input");
const ctaStatus = document.querySelector(".cta__status");

if (ctaForm && ctaInput && ctaStatus) {
  ctaForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = ctaInput.value.trim();

    if (!email || !email.includes("@")) {
      ctaStatus.textContent = "Please enter a valid email address.";
      return;
    }

    ctaStatus.textContent = "You’re on the waitlist! Check your inbox soon.";
    ctaInput.value = "";
  });
}
