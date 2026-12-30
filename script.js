/* ==========================================================================
   script.js — Shared JavaScript & jQuery for Resume & Bio-data Website
   Handles navigation highlighting, mobile menu, simple jQuery effects,
   back-to-top button, and contact form validation.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  /* ------------------------------------------------------------------------
     1. Footer Year (Vanilla JS)
     Automatically displays the current year in the footer.
     ------------------------------------------------------------------------ */
  const yearSpan = document.getElementById("current-year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  /* ------------------------------------------------------------------------
     2. Highlight Current Page in Navigation Bar (Vanilla JS)
     Reads the filename from the URL and marks the matching link as active.
     (The HTML also sets class="active" as a fallback.)
     ------------------------------------------------------------------------ */
  const pathParts = window.location.pathname.split("/");
  const currentPage = pathParts[pathParts.length - 1] || "index.html";
  const navLinks = document.querySelectorAll(".nav-links a");

  navLinks.forEach(function (link) {
    const linkPage = link.getAttribute("href");
    if (linkPage === currentPage) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    } else {
      link.classList.remove("active");
      link.removeAttribute("aria-current");
    }
  });

  /* ------------------------------------------------------------------------
     3. Contact Form Validation (Vanilla JavaScript)
     Runs only on contact.html where #contact-form exists.
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contact-form");

  if (contactForm) {
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const subjectInput = document.getElementById("subject");
    const messageInput = document.getElementById("message");
    const successBanner = document.getElementById("form-success");

    // Simple email format check using a regular expression
    function isValidEmail(email) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      return emailPattern.test(email);
    }

    // Show error text below a field and highlight the input border
    function showError(input, message) {
      const errorEl = document.getElementById(input.id + "-error");
      input.classList.add("is-invalid");
      input.setAttribute("aria-invalid", "true");
      if (errorEl) {
        errorEl.textContent = message;
      }
    }

    // Clear error state when the user corrects a field
    function clearError(input) {
      const errorEl = document.getElementById(input.id + "-error");
      input.classList.remove("is-invalid");
      input.removeAttribute("aria-invalid");
      if (errorEl) {
        errorEl.textContent = "";
      }
    }

    // Remove error feedback as soon as the user types again
    [nameInput, emailInput, subjectInput, messageInput].forEach(function (field) {
      field.addEventListener("input", function () {
        clearError(field);
      });
    });

    // Validate all fields on submit
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault(); // Stop page reload (no backend server)

      let isValid = true;
      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const subjectVal = subjectInput.value.trim();
      const messageVal = messageInput.value.trim();

      // Hide any previous success message
      if (successBanner) {
        successBanner.style.display = "none";
      }

      // Name check
      if (nameVal === "") {
        showError(nameInput, "Please enter your full name.");
        isValid = false;
      } else if (nameVal.length < 2) {
        showError(nameInput, "Name must be at least 2 characters long.");
        isValid = false;
      } else {
        clearError(nameInput);
      }

      // Email check
      if (emailVal === "") {
        showError(emailInput, "Please enter your email address.");
        isValid = false;
      } else if (!isValidEmail(emailVal)) {
        showError(emailInput, "Please enter a valid email (e.g., name@example.com).");
        isValid = false;
      } else {
        clearError(emailInput);
      }

      // Subject check
      if (subjectVal === "") {
        showError(subjectInput, "Please enter a subject.");
        isValid = false;
      } else if (subjectVal.length < 3) {
        showError(subjectInput, "Subject must be at least 3 characters long.");
        isValid = false;
      } else {
        clearError(subjectInput);
      }

      // Message check
      if (messageVal === "") {
        showError(messageInput, "Please write a short message.");
        isValid = false;
      } else if (messageVal.length < 10) {
        showError(messageInput, "Message must be at least 10 characters long.");
        isValid = false;
      } else {
        clearError(messageInput);
      }

      // If every field is valid, reset the form and fade in the success message
      if (isValid && successBanner) {
        contactForm.reset();
        successBanner.textContent =
          "Thank you, " +
          nameVal +
          "! Your message passed validation (front-end demo only — no email was sent).";

        if (typeof window.jQuery === "function") {
          window.jQuery(successBanner).hide().fadeIn(400);
        } else {
          successBanner.style.display = "block";
        }
      }
    });
  }
});

/* --------------------------------------------------------------------------
   4. jQuery Effects (Runs only if jQuery CDN loaded successfully)
   -------------------------------------------------------------------------- */
if (typeof window.jQuery === "function") {
  jQuery(document).ready(function ($) {
    // (a) Simple fade-in effect for the main content on page load
    const prefersReducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!prefersReducedMotion) {
      $("main").hide().fadeIn(450);
    }

    // (b) Mobile navigation menu toggle using slideToggle()
    $("#nav-toggle").on("click", function () {
      const $button = $(this);
      const $menu = $("#primary-nav");
      const isExpanded = $button.attr("aria-expanded") === "true";

      $menu.stop(true, true).slideToggle(200);
      $button.attr("aria-expanded", String(!isExpanded));
    });

    // (c) Show / Hide detail sections (Projects, Education, Bio-data)
    $(".toggle-details-btn").on("click", function () {
      const $btn = $(this);
      const targetId = $btn.attr("data-target");
      const $target = $(targetId);
      const showLabel = $btn.attr("data-show-text") || "Show Details";
      const hideLabel = $btn.attr("data-hide-text") || "Hide Details";
      const isExpanded = $btn.attr("aria-expanded") === "true";

      $target.stop(true, true).slideToggle(260);
      $btn.attr("aria-expanded", String(!isExpanded));
      $btn.text(isExpanded ? showLabel : hideLabel);
    });

    // (d) Filter buttons on Skills page (All / Technical / Soft)
    $(".filter-btn").on("click", function () {
      const $btn = $(this);
      const category = $btn.attr("data-filter");

      // Update active button styling
      $(".filter-btn").removeClass("active").attr("aria-pressed", "false");
      $btn.addClass("active").attr("aria-pressed", "true");

      // Show matching sections with a smooth fade-in
      if (category === "all") {
        $(".skill-section").stop(true, true).fadeIn(250);
      } else {
        $(".skill-section").hide();
        $('.skill-section[data-category="' + category + '"]')
          .stop(true, true)
          .fadeIn(250);
      }
    });

    // (e) Back-to-top button fades in after scrolling down 220px
    const $backToTop = $("#back-to-top");

    $(window).on("scroll", function () {
      if ($(this).scrollTop() > 220) {
        $backToTop.fadeIn(200);
      } else {
        $backToTop.fadeOut(200);
      }
    });

    $backToTop.on("click", function () {
      $("html, body").animate({ scrollTop: 0 }, 350);
    });
  });
}
