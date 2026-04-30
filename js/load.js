// Function to load HTML components
function loadComponent(id, file) {
  fetch(file)
    .then((response) => response.text())
    .then((data) => {
      document.getElementById(id).innerHTML = data;
      // Call functions after header is loaded
      if (id === 'header') {
        // Re-initialize mobile menu after header is loaded
        if (typeof window.initMobileMenu === 'function') {
          window.initMobileMenu();
        }
        // Call headerStyle if it's defined
        if (typeof window.headerStyle === 'function') {
          window.headerStyle();
        }
      }
    })
    .catch((error) => console.error("Error loading component:", error));
}

// Load Header & Footer
document.addEventListener("DOMContentLoaded", () => {
  loadComponent("header", "Include/header.html");
  loadComponent("footer", "Include/footer.html");
});