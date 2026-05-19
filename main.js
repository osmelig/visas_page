/* ============================================================
   VisaWorld Cuba – main.js
   ============================================================ */

/* ---- Config ---- */
const PHONE = "5353773988"; // Número de Mireisy sin + ni espacios

/* ---- WhatsApp opener ---- */
function openWhatsApp(destino, tipo, precio) {
  const mensaje =
    `Hola Mireisy, me interesa la siguiente opción:\n\n` +
    `🌍 *Destino:* ${destino}\n` +
    `📄 *Tipo:* ${tipo}\n` +
    `💵 *Precio:* ${precio}\n\n` +
    `Me gustaría recibir más información y saber los próximos pasos. ¡Gracias!`;

  const url = `https://wa.me/${PHONE}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank");
}

/* ---- Navbar scroll effect ---- */
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});

/* ---- Hamburger menu ---- */
const hamburger = document.getElementById("hamburger");
const navLinks  = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  hamburger.setAttribute("aria-expanded", isOpen);
  // Animate bars
  const spans = hamburger.querySelectorAll("span");
  if (isOpen) {
    spans[0].style.transform = "translateY(7px) rotate(45deg)";
    spans[1].style.opacity    = "0";
    spans[2].style.transform = "translateY(-7px) rotate(-45deg)";
  } else {
    spans.forEach(s => { s.style.transform = ""; s.style.opacity = ""; });
  }
});

// Close menu when clicking a link
navLinks.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    hamburger.querySelectorAll("span").forEach(s => {
      s.style.transform = ""; s.style.opacity = "";
    });
  });
});

/* ---- Destinations (otros vuelos) ---- */
const destinations = [
  { name: "Surinam",            flag: "🇸🇷" },
  { name: "México",             flag: "🇲🇽" },
  { name: "España",             flag: "🇪🇸" },
  { name: "Méx – Guyana",       flag: "✈️" },
  { name: "Barbados",           flag: "🇧🇧" },
  { name: "Antigua y Barbuda",  flag: "🇦🇬" },
  { name: "Trinidad y Tobago",  flag: "🇹🇹" },
  { name: "Panamá",             flag: "🇵🇦" },
  { name: "Venezuela",          flag: "🇻🇪" },
  { name: "Dominica",           flag: "🇩🇲" },
];

const destGrid = document.getElementById("destGrid");
if (destGrid) {
  destinations.forEach(({ name, flag }) => {
    const card = document.createElement("div");
    card.className = "dest-card reveal";
    card.innerHTML = `
      <div class="dest-flag">${flag}</div>
      <div class="dest-name">${name}</div>
      <button class="dest-btn" onclick="openWhatsApp('${name}','Pasaje / Vuelo','a consultar')">
        <i class="fab fa-whatsapp"></i> Me interesa
      </button>`;
    destGrid.appendChild(card);
  });
}

/* ---- Scroll reveal ---- */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

function initReveal() {
  // Mark all cards and key sections
  document.querySelectorAll(".card, .feature, .contact-card, .dest-card, .flight-featured")
    .forEach((el, i) => {
      el.classList.add("reveal");
      // Staggered delay for grid siblings
      el.style.transitionDelay = `${(i % 5) * 0.08}s`;
      revealObserver.observe(el);
    });
}

// Run after DOM is ready (destinations are injected above)
initReveal();

/* ---- Smooth active link highlight ---- */
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a[href^='#']");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navItems.forEach(a => {
          a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
        });
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);

sections.forEach(s => sectionObserver.observe(s));

/* ---- Sticky section headers on card hover ---- */
// Highlight cards briefly on load for attention
window.addEventListener("load", () => {
  const firstCard = document.querySelector(".card");
  if (firstCard) {
    setTimeout(() => {
      firstCard.style.transform = "translateY(-6px)";
      firstCard.style.boxShadow = "0 18px 60px rgba(10,22,40,.22)";
      setTimeout(() => {
        firstCard.style.transform = "";
        firstCard.style.boxShadow = "";
      }, 600);
    }, 1800);
  }
});