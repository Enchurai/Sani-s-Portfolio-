// ===== FULLSCREEN NAVIGATION =====
const navToggle = document.getElementById("navToggle");
const overlayNav = document.getElementById("overlayNav");
const overlayClose = document.getElementById("overlayClose");
const overlayLinks = document.querySelectorAll(".overlay-link");

if (navToggle) {
  navToggle.addEventListener("click", () => {
    overlayNav.classList.add("active");
  });
}

if (overlayClose) {
  overlayClose.addEventListener("click", () => {
    overlayNav.classList.remove("active");
  });
}

overlayLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const id = link.getAttribute("href");
    const target = document.querySelector(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
    overlayNav.classList.remove("active");
  });
});

// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

revealEls.forEach((el) => observer.observe(el));

// ===== CONTACT FORM (FAKE SUBMIT) =====
const contactForm = document.getElementById("contactForm");
const successMsg = document.getElementById("successMsg");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    contactForm.reset();
    if (successMsg) {
      successMsg.style.display = "block";
      setTimeout(() => (successMsg.style.display = "none"), 3000);
    }
  });
}

// ===== FOOTER YEAR =====
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ===== SOFT MEDICAL GLOW BACKGROUND (CANVAS) =====
const canvas = document.getElementById("bgCanvas");
if (canvas) {
  const ctx = canvas.getContext("2d");
  let width, height;
  let blobs = [];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    createBlobs();
  }

  window.addEventListener("resize", resize);
  resize();

  function createBlobs() {
    const count = 10;
    blobs = [];
    for (let i = 0; i < count; i++) {
      blobs.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 200 + 140,
        hue: 185 + Math.random() * 40,
        alpha: 0.06 + Math.random() * 0.08,
        speedX: (Math.random() - 0.5) * 0.12,
        speedY: (Math.random() - 0.5) * 0.12,
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    blobs.forEach((b) => {
      const gradient = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
      gradient.addColorStop(0, `hsla(${b.hue}, 80%, 70%, ${b.alpha})`);
      gradient.addColorStop(1, "transparent");
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fill();

      b.x += b.speedX;
      b.y += b.speedY;

      if (b.x < -b.r) b.x = width + b.r;
      if (b.x > width + b.r) b.x = -b.r;
      if (b.y < -b.r) b.y = height + b.r;
      if (b.y > height + b.r) b.y = -b.r;
    });

    requestAnimationFrame(draw);
  }

  draw();
}

// ===== HERO PARALLAX (photo + cards) =====
const heroInner = document.getElementById("heroInner");
const heroPhoto = document.getElementById("heroPhoto");
const heroCards = document.querySelectorAll(".hero-card");

if (heroInner && heroPhoto) {
  heroInner.addEventListener("mousemove", (e) => {
    const rect = heroInner.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const midX = rect.width / 2;
    const midY = rect.height / 2;
    const moveX = (x - midX) / midX;
    const moveY = (y - midY) / midY;

    heroPhoto.style.transform =
      `translate3d(${moveX * -10}px, ${moveY * -10}px, 0)`;
    // cards
    heroCards.forEach((card) => {
      const depth = parseFloat(card.dataset.depth || "0.1");
      card.style.transform =
        `translate3d(${moveX * depth * 40}px, ${moveY * depth * 20}px, 0)`;
    });
  });

  heroInner.addEventListener("mouseleave", () => {
    heroPhoto.style.transform = "";
    heroCards.forEach((card) => (card.style.transform = ""));
  });
}