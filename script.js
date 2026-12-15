// SynPat — navigation and small page enhancements

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const siteNav = document.querySelector(".site-nav");
  const navLinks = document.querySelectorAll(".site-nav a");
  const currentYear = document.querySelector("#current-year");

  // Keep the copyright year current.
  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  if (!menuToggle || !siteNav) return;

  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    siteNav.classList.remove("is-open");
  };

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.setAttribute(
      "aria-label",
      isExpanded ? "Open navigation menu" : "Close navigation menu"
    );
    siteNav.classList.toggle("is-open", !isExpanded);
  });

  // Close the mobile menu after choosing a section.
  navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Close the menu with Escape.
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  // If the viewport becomes desktop-sized, reset mobile menu state.
  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) closeMenu();
  });
});
