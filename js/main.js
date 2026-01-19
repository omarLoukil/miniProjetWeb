// Navbar scroll effect
window.addEventListener("scroll", () => {
  const nav = document.getElementById("navbar");
  nav.classList.toggle("scrolled", window.scrollY > 50);
});

// Particles
const container = document.getElementById("particles");
for (let i = 0; i < 40; i++) {
  const p = document.createElement("div");
  p.className = "particle";
  p.style.left = Math.random() * 100 + "%";
  const size = Math.random() * 6 + 4;
  p.style.width = size + "px";
  p.style.height = size + "px";
  p.style.animationDelay = Math.random() * 20 + "s";
  container.appendChild(p);
}
