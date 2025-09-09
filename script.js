// =======================
// Loader fade out
// =======================
window.addEventListener("load", () => {
  const loader = document.querySelector(".loader");
  if (loader) {
    loader.style.opacity = "0";
    setTimeout(() => {
      loader.style.display = "none";
      // Trigger first reveal after loader hides
      revealOnScroll();
    }, 800);
  }
});

// =======================
// Animated counters
// =======================
const counters = document.querySelectorAll('.counter');
counters.forEach(counter => {
  const updateCount = () => {
    const target = +counter.getAttribute('data-target');
    const count = +counter.innerText;
    const speed = target / 200;
    if (count < target) {
      counter.innerText = Math.ceil(count + speed);
      setTimeout(updateCount, 20);
    } else {
      counter.innerText = target;
    }
  };
  updateCount();
});

// =======================
// Shooting stars on canvas
// =======================
const canvas = document.getElementById('stars');
if (canvas) {
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  let stars = [];
  for (let i = 0; i < 80; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2,
      dx: (Math.random() - 0.5),
      dy: (Math.random() - 0.5)
    });
  }

  function animateStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "white";
    stars.forEach(s => {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
      s.x += s.dx;
      s.y += s.dy;
      if (s.x < 0 || s.x > canvas.width) s.dx *= -1;
      if (s.y < 0 || s.y > canvas.height) s.dy *= -1;
    });
    requestAnimationFrame(animateStars);
  }
  animateStars();

  // Resize stars with window
  window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}

// =======================
// Scroll reveal animations
// =======================
function revealOnScroll() {
  const revealElements = document.querySelectorAll('.reveal');
  const windowHeight = window.innerHeight;

  revealElements.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < windowHeight - 100) {
      el.classList.add("active");
    }
  });
}
window.addEventListener("scroll", revealOnScroll);

// Add reveal to sections & cards (but exclude loader)
document.querySelectorAll("section, .card").forEach((el, idx) => {
  if (!el.closest(".loader")) {
    el.classList.add("reveal");
    if (el.classList.contains("card")) {
      el.style.setProperty("--delay", `${idx * 0.15}s`);
    }
  }
});

// Run once on page load (in case already in view)
revealOnScroll();
