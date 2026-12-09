// Runs when the page has finished loading
document.addEventListener("DOMContentLoaded", () => {
  // --- Highlight the link for the page we are on ---
  const navLinks = document.querySelectorAll(".nav-list a");
  const currentPage = window.location.pathname.split("/").pop().toLowerCase();

  navLinks.forEach((link) => {
    const linkPage = link.getAttribute("href").toLowerCase();

    // An empty page name means the home page (index.html)
    if (linkPage === currentPage || (currentPage === "" && linkPage === "index.html")) {
      link.classList.add("active");
    }
  });

  // --- Contact form: show a message instead of reloading the page ---
  const form = document.querySelector(".contact-form");

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault(); // stop the page reloading
      alert("Thanks for your message! (This is a demo form, so nothing is actually sent.)");
      form.reset();
    });
  }
});
