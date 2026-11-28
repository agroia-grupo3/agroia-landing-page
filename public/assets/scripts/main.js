// AgroIA - Landing page: mobile menu and form validation.
(function () {
  "use strict";

  const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  const PHONE_PATTERN = /^[0-9]{9}$/;

  function setupMenu() {
    const menuButton = document.getElementById("menu-btn");
    const nav = document.getElementById("main-nav");
    if (!menuButton || !nav) { return; }

    function setMenuOpen(isOpen) {
      nav.classList.toggle("open", isOpen);
      menuButton.setAttribute("aria-expanded", isOpen ? "true" : "false");
    }

    menuButton.addEventListener("click", function () {
      setMenuOpen(!nav.classList.contains("open"));
    });
    // On mobile, choosing an option closes the menu.
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setMenuOpen(false); });
    });
    // Escape closes the menu and returns focus to its button.
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        setMenuOpen(false);
        menuButton.focus();
      }
    });
  }

  // Shows or clears a field error, linked to the input through aria-describedby and aria-invalid.
  function setFieldError(input, messageKey) {
    const field = input.closest(".field");
    const errorElement = document.getElementById(input.id + "-error");
    field.classList.toggle("invalid", Boolean(messageKey));
    if (messageKey) {
      input.setAttribute("aria-invalid", "true");
    } else {
      input.removeAttribute("aria-invalid");
    }
    window.i18n.setMessage(errorElement, messageKey || null);
    return !messageKey;
  }

  function focusFirstInvalid(form) {
    const firstInvalid = form.querySelector("[aria-invalid='true']");
    if (firstInvalid) { firstInvalid.focus(); }
  }

  function setupDemoRequestForm() {
    const form = document.getElementById("demo-form");
    if (!form) { return; }
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const fullName = form.elements.fullName;
      const cooperative = form.elements.cooperative;
      const email = form.elements.email;
      const phone = form.elements.phone;
      const phoneValue = phone.value.trim();
      let isValid = true;
      isValid = setFieldError(fullName, fullName.value.trim().length < 3 ? "home.demoForm.errorFullName" : "") && isValid;
      isValid = setFieldError(cooperative, cooperative.value.trim().length < 3 ? "home.demoForm.errorCooperative" : "") && isValid;
      isValid = setFieldError(email, EMAIL_PATTERN.test(email.value.trim()) ? "" : "home.demoForm.errorEmail") && isValid;
      isValid = setFieldError(phone, phoneValue === "" || PHONE_PATTERN.test(phoneValue) ? "" : "home.demoForm.errorPhone") && isValid;
      const successBox = document.getElementById("demo-success");
      if (!isValid) {
        window.i18n.setMessage(successBox, null);
        focusFirstInvalid(form);
        return;
      }
      window.i18n.setMessage(successBox, "home.demoForm.success");
      form.reset();
    });
  }

  function setupNewsletterForm() {
    const form = document.getElementById("newsletter-form");
    if (!form) { return; }
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const email = form.elements.email;
      const isValid = setFieldError(email, EMAIL_PATTERN.test(email.value.trim()) ? "" : "home.demoForm.errorEmail");
      const successBox = document.getElementById("newsletter-success");
      if (!isValid) {
        window.i18n.setMessage(successBox, null);
        focusFirstInvalid(form);
        return;
      }
      window.i18n.setMessage(successBox, "home.newsletter.success");
      form.reset();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    setupMenu();
    setupDemoRequestForm();
    setupNewsletterForm();
  });
})();
