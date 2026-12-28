/* MultiMAQ Peru — Minimal JS */

(function () {
  "use strict";

  
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js')
        .then((reg) => console.log('SW registered:', reg))
        .catch((err) => console.log('SW failed:', err));
    });
  }

  /* ---- Mobile Nav Toggle ---- */
  const toggle = document.querySelector(".header__toggle");
  const nav = document.querySelector("#main-nav");

  // Create overlay element for mobile nav
  const overlay = document.createElement("div");
  overlay.className = "nav-overlay";
  document.body.appendChild(overlay);

  function openNav() {
    nav.classList.add("is-open");
    overlay.classList.add("is-visible");
    toggle.setAttribute("aria-expanded", "true");
  }

  function closeNav() {
    nav.classList.remove("is-open");
    overlay.classList.remove("is-visible");
    toggle.setAttribute("aria-expanded", "false");
  }

  toggle.addEventListener("click", function () {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    isOpen ? closeNav() : openNav();
  });

  overlay.addEventListener("click", closeNav);

  // Close nav when a link is clicked
  nav.querySelectorAll(".nav__link").forEach(function (link) {
    link.addEventListener("click", closeNav);
  });

  /* ---- Contact form (Web3Forms, AJAX) ---- */
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    const statusEl = document.getElementById("form-status");
    const submitBtn = document.getElementById("contact-submit");

    function showStatus(type, html) {
      statusEl.hidden = false;
      statusEl.className = "form-status form-status--" + type;
      statusEl.innerHTML = html;
    }

    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const accessKey = contactForm.querySelector('input[name="access_key"]').value;
      if (!accessKey || accessKey === "1027735e-f954-43a7-9d02-b0d9272b55c9") {
        showStatus("error", "El formulario a&uacute;n no est&aacute; configurado (falta la clave de Web3Forms).");
        return;
      }

      const data = Object.fromEntries(new FormData(contactForm).entries());
      submitBtn.disabled = true;
      submitBtn.textContent = "Enviando\u2026";
      statusEl.hidden = true;

      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 15000);

      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
        signal: controller.signal
      })
        .then((res) => res.json())
        .then((result) => {
          if (result.success) {
            showStatus("success", "&iexcl;Mensaje enviado! Te responderemos pronto. Si es urgente, escr&iacute;benos por <a href=\"https://wa.me/51943510954\">WhatsApp</a>.");
            contactForm.reset();
          } else {
            throw new Error(result.message || "Error desconocido");
          }
        })
        .catch(() => {
          showStatus("error", "No se pudo enviar el mensaje. Int&eacute;ntalo de nuevo o cont&aacute;ctanos por <a href=\"https://wa.me/51943510954\">WhatsApp</a> o <a href=\"mailto:ventas@multimaqperu.com\">correo</a>.");
        })
        .finally(() => {
          clearTimeout(timeout);
          submitBtn.disabled = false;
          submitBtn.textContent = "Enviar mensaje";
        });
    });
  }

  /* ---- Sticky header shadow on scroll ---- */
  const header = document.querySelector("#header");

  window.addEventListener(
    "scroll",
    function () {
      header.classList.toggle("header--scrolled", window.scrollY > 10);
    },
    { passive: true }
  );

  // Inject the shadow style once
  var style = document.createElement("style");
  style.textContent =
    ".header--scrolled{box-shadow:0 2px 12px rgba(0,0,0,.08)}";
  document.head.appendChild(style);
})();
