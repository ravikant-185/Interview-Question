// =======================
// Copy to clipboard for code snippets
// =======================
document.querySelectorAll('.copy-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const id = btn.getAttribute('data-copy-target');
    try {
      const t = document.querySelector(id).innerText;
      navigator.clipboard.writeText(t).then(() => {
        btn.textContent = 'Copied';
        setTimeout(() => btn.textContent = 'Copy', 1200);
      });
    } catch (e) {
      console.error(e);
    }
  });
});

// =======================
// Scroll to Top Button
// =======================
const scrollTopBtn = document.getElementById("scrollTopBtn");

// Show button after scrolling 200px
window.addEventListener("scroll", () => {
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
    scrollTopBtn.style.display = "block";
  } else {
    scrollTopBtn.style.display = "none";
  }
});

// Scroll to top smoothly
scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// =======================
// Mobile Sidebar Toggle
// =======================
document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("menuToggle");
  const nav = document.querySelector("nav");

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      nav.classList.toggle("active");

      // Toggle button icon (☰ ↔ ✖)
      if (nav.classList.contains("active")) {
        menuBtn.textContent = "✖";
      } else {
        menuBtn.textContent = "☰";
      }
    });
  }
});
