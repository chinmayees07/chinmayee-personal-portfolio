// Display the current year in the footer.
document.querySelectorAll("#year").forEach(function (element) {
  element.textContent = new Date().getFullYear();
});

// Mobile navigation menu.
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");

if (menuButton && navigation) {
  menuButton.addEventListener("click", function () {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "✕" : "☰";
  });
}


// Local preview only: Live Server cannot process Netlify Forms POST requests.
// On localhost, show a clearly labelled demo confirmation instead of HTTP 405.
// On the published Netlify site, leave the native form submission untouched.
const contactForm = document.querySelector('form[name="portfolio-contact"]');

if (contactForm) {
  const isLocalPreview =
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1";

  if (isLocalPreview) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const status = document.getElementById("form-status");
      if (status) {
        status.hidden = false;
        status.className = "form-status success";
        status.textContent =
          "Demo preview only: the form looks good! This message has NOT been sent or saved. Publish the website on Netlify and submit the live form to deliver a real message.";
        status.scrollIntoView({ behavior: "smooth", block: "center" });
      }

      contactForm.reset();
    });
  }
}
