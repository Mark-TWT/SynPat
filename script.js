
// =========================================
// SYNPAT WEBSITE
// Navigation and page enhancements
// =========================================

document.addEventListener("DOMContentLoaded", () => {

  const menuToggle = document.querySelector(".menu-toggle");
  const siteNav = document.querySelector(".site-nav");
  const navLinks = document.querySelectorAll(".site-nav a");
  const currentYear = document.querySelector("#current-year");

  // Automatically update the copyright year.
  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  // Mobile navigation.
  if (!menuToggle || !siteNav) return;

  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute(
      "aria-label",
      "Open navigation menu"
    );

    siteNav.classList.remove("is-open");
  };

  menuToggle.addEventListener("click", () => {

    const isExpanded =
      menuToggle.getAttribute("aria-expanded") === "true";

    menuToggle.setAttribute(
      "aria-expanded",
      String(!isExpanded)
    );

    menuToggle.setAttribute(
      "aria-label",
      isExpanded
        ? "Open navigation menu"
        : "Close navigation menu"
    );

    siteNav.classList.toggle("is-open", !isExpanded);
  });

  // Close the menu after selecting a navigation link.
  navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Close the menu with Escape.
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  // Reset the mobile menu when returning to desktop width.
  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) {
      closeMenu();
    }
  });

});
