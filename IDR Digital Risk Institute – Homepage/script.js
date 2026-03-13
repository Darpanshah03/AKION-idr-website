// Sticky nav helpers: smooth scrolling & mobile menu

document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".nav-links a[href^='#']");
  const navList = document.querySelector(".nav-links");
  const navToggle = document.querySelector(".nav-toggle");
  const yearEl = document.getElementById("year");
  const form = document.getElementById("interest-form");
  const formMessage = document.getElementById("form-message");
  const modal = document.getElementById("card-modal");
  const modalContent = document.getElementById("card-modal-content");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Smooth scrolling with header offset
  const header = document.querySelector(".site-header");
  const headerOffset = () => (header ? header.offsetHeight - 4 : 0);

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (!targetId || !targetId.startsWith("#")) return;

      const target = document.querySelector(targetId);
      if (!target) return;

      event.preventDefault();

      const top =
        target.getBoundingClientRect().top + window.pageYOffset - headerOffset();

      window.scrollTo({
        top,
        behavior: "smooth",
      });

      // Close mobile menu after selection
      if (navList && navList.classList.contains("open")) {
        navList.classList.remove("open");
        if (navToggle) {
          navToggle.setAttribute("aria-expanded", "false");
        }
      }
    });
  });

  // Mobile nav toggle
  if (navToggle && navList) {
    navToggle.addEventListener("click", () => {
      const isOpen = navList.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Simple client-side form handling
  if (form && formMessage) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const nameInput = form.querySelector("#name");
      const emailInput = form.querySelector("#email");
      const messageInput = form.querySelector("#message");

      const fields = [nameInput, emailInput, messageInput];

      // Reset previous errors
      fields.forEach((field) => {
        if (!field) return;
        field.classList.remove("error");
        const errorEl = form.querySelector(
          `.field-error[data-for='${field.id}']`
        );
        if (errorEl) errorEl.textContent = "";
      });

      let hasError = false;

      fields.forEach((field) => {
        if (!field) return;
        const value = field.value.trim();
        const errorEl = form.querySelector(
          `.field-error[data-for='${field.id}']`
        );

        if (!value) {
          hasError = true;
          field.classList.add("error");
          if (errorEl) errorEl.textContent = "This field is required.";
          return;
        }

        if (field.id === "email" && !validateEmail(value)) {
          hasError = true;
          field.classList.add("error");
          if (errorEl) errorEl.textContent = "Please enter a valid email address.";
        }
      });

      if (hasError) {
        formMessage.textContent = "Please fix the highlighted fields and try again.";
        return;
      }

      // Placeholder behaviour (no backend)
      formMessage.textContent =
        "Thank you. Your interest has been recorded and we will be in touch.";
      form.reset();
    });
  }

  // Model card modal behaviour
  if (modal && modalContent) {
    const modelCards = document.querySelectorAll(".model .card");

    const openModalForCard = (card) => {
      if (!card) return;
      modalContent.innerHTML = card.innerHTML;
      modal.classList.add("is-visible");
      document.body.classList.add("modal-open");
      modal.setAttribute("aria-hidden", "false");
    };

    const closeModal = () => {
      modal.classList.remove("is-visible");
      document.body.classList.remove("modal-open");
      modal.setAttribute("aria-hidden", "true");
      modalContent.innerHTML = "";
    };

    modelCards.forEach((card) => {
      card.addEventListener("click", () => openModalForCard(card));
      card.addEventListener("keypress", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openModalForCard(card);
        }
      });
      card.setAttribute("tabindex", "0");
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `${card.querySelector("h3")?.textContent || "View details"}`);
    });

    modal.addEventListener("click", (event) => {
      const target = event.target;
      if (target instanceof HTMLElement && target.hasAttribute("data-modal-close")) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && modal.classList.contains("is-visible")) {
        closeModal();
      }
    });
  }
});

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

