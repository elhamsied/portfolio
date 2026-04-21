// ===== FORM SUBMIT =====
const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  alert("✅ Message sent successfully!");

  // Reset form after submit
  form.reset();
});


// ===== BUTTON CLICK EFFECT =====
const button = document.querySelector("button");

button.addEventListener("click", () => {
  button.style.transform = "scale(0.95)";

  setTimeout(() => {
    button.style.transform = "scale(1)";
  }, 150);
});


// ===== OPTIONAL: SMOOTH SCROLL =====
document.querySelectorAll("a[href^='#']").forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();

    document.querySelector(this.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});