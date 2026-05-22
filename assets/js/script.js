const sitePages = [
  { href: "index.html", label: "Accueil", match: "index.html" },
  { href: "about.html", label: "A propos", match: "about.html" },
  { href: "services.html", label: "Services", match: "services.html" },
  { href: "contact.html", label: "Contact", match: "contact.html" }
];

const business = {
  name: "Morocco Insider Guide",
  description:
    "Votre passerelle vers l'ame authentique du Maroc. Nous creons des visites privees et accompagnees dans la Medina, le Haut Atlas et au-dela.",
  phone: "+212 689 216 528",
  phoneHref: "https://wa.me/212689216528",
  email: "Ounassersaid.so@gmail.com",
  address: "Marrakech, Maroc"
};

const currentPage = (() => {
  const file = window.location.pathname.split("/").pop();
  return file || "index.html";
})();

function renderNavigation() {
  const mount = document.querySelector("[data-site-nav]");

  if (!mount) return;

  const links = sitePages
    .map((page) => {
      const active = currentPage === page.match ? ' aria-current="page" class="active"' : "";
      return `<a href="${page.href}"${active}>${page.label}</a>`;
    })
    .join("");

  mount.outerHTML = `
    <header class="site-header">
      <div class="nav-shell">
        <a class="brand" href="index.html" aria-label="${business.name} accueil">
          <img src="assets/img/logo.png" alt="${business.name}" width="1214" height="270">
        </a>
        <button class="nav-toggle" type="button" aria-label="Ouvrir la navigation" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
        <nav class="primary-nav" aria-label="Navigation principale">${links}</nav>
        <a class="btn btn-primary" href="contact.html">Reserver</a>
      </div>
    </header>
  `;
}

function renderFooter() {
  const mount = document.querySelector("[data-site-footer]");

  if (!mount) return;

  const year = new Date().getFullYear();

  mount.outerHTML = `
    <footer class="site-footer">
      <div class="container footer-grid">
        <div class="footer-brand">
          <img src="assets/img/logo.png" alt="${business.name}" width="1214" height="270">
          <p>${business.description}</p>
        </div>
        <div>
          <h4>Navigation</h4>
          <ul class="footer-list">
            <li><a href="index.html">Accueil</a></li>
            <li><a href="about.html">A propos</a></li>
            <li><a href="services.html">Services</a></li>
            <li><a href="contact.html">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4>Services</h4>
          <ul class="footer-list">
            <li><a href="services.html#process">Visites journee</a></li>
            <li><a href="services.html#services-list">Demi-journees</a></li>
            <li><a href="services.html#pricing">Experiences sensorielles</a></li>
          </ul>
        </div>
        <nav class="footer-info" aria-label="Informations legales">
          <h3>Informations</h3>
          <a href="privacy-policy.html">Confidentialite</a>
          <a href="terms.html">Conditions generales</a>
          <a href="cancellation-policy.html">Annulation</a>
          <a href="contact.html">Contact</a>
        </nav>
        <div>
          <h4>Contact direct</h4>
          <a class="contact-channel" href="${business.phoneHref}">
            <span class="icon">chat</span>
            <span><strong>WhatsApp</strong><br>${business.phone}</span>
          </a>
          <a class="contact-channel" style="margin-top: 12px;" href="mailto:${business.email}">
            <span class="icon">alternate_email</span>
            <span><strong>Email</strong><br>${business.email}</span>
          </a>
          <p class="footer-address">${business.address}</p>
        </div>
      </div>
      <div class="container footer-bottom">Copyright ${year} ${business.name}</div>
    </footer>
  `;
}

renderNavigation();
renderFooter();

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

    window.location.href = `mailto:${business.email}?subject=${encodeURIComponent("Marrakech tour inquiry")}&body=${encodeURIComponent(body)}`;
  });
}
