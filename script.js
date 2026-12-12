
document.addEventListener("DOMContentLoaded", () => {

  // Mobile navigation
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("active");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.textContent = isOpen ? "×" : "☰";
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
      });
    });
  }

  // Automatic footer year
  const yearElement = document.querySelector("#year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Contact form
  // Opens the visitor's email application with the enquiry prepared.
  const contactForm = document.querySelector("#contact-form");

  if (contactForm) {
    contactForm.addEventListener("submit", event => {
      event.preventDefault();

      if (!contactForm.reportValidity()) return;

      const name = document.querySelector("#name").value.trim();
      const email = document.querySelector("#email").value.trim();
      const service = document.querySelector("#service").value;
      const message = document.querySelector("#message").value.trim();

      const subject = encodeURIComponent(
        "Project enquiry from " + name
      );

      const body = encodeURIComponent(
        "Name: " + name +
        "\nBusiness email: " + email +
        "\nArea of interest: " + service +
        "\n\nProject details:\n" + message
      );

      window.location.href =
        "mailto:contact.shootactive@gmail.com" +
        "?subject=" + subject +
        "&body=" + body;
    });
  }

});
