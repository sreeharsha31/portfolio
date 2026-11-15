const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Show your portrait if assets/profile.jpg exists; otherwise keep the initials placeholder.
const profilePhoto = document.getElementById("profilePhoto");
const profileFallback = document.getElementById("profileFallback");
profilePhoto.addEventListener("load", () => {
  profilePhoto.style.display = "block";
  profileFallback.style.display = "none";
});
profilePhoto.addEventListener("error", () => {
  profilePhoto.style.display = "none";
  profileFallback.style.display = "flex";
});

document.getElementById("year").textContent = new Date().getFullYear();

// Reveal sections as they enter the viewport.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
