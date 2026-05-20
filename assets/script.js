const navToggle = document.querySelector(".nav-toggle");
const primaryNav = document.querySelector(".primary-nav");

if (navToggle && primaryNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  primaryNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      primaryNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

const contactForm = document.querySelector("[data-contact-form]");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(contactForm);
    const body = [
      `Full Name: ${form.get("name") || ""}`,
      `Email Address: ${form.get("email") || ""}`,
      `Phone Number: ${form.get("phone") || ""}`,
      `Desired Date: ${form.get("date") || ""}`,
      `Number of Guests: ${form.get("guests") || ""}`,
      "",
      `${form.get("vision") || ""}`
    ].join("\n");

    window.location.href = `mailto:Ounassersaid.so@gmail.com?subject=${encodeURIComponent("Marrakech tour inquiry")}&body=${encodeURIComponent(body)}`;
  });
}
