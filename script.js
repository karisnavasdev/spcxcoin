(function () {
  const canvas = document.getElementById("stars");
  const ctx = canvas.getContext("2d");
  let stars = [];
  let w = 0;
  let h = 0;
  let animId = null;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }

  function initStars(count) {
    stars = [];
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.4 + 0.2,
        a: Math.random(),
        speed: Math.random() * 0.15 + 0.02,
        twinkle: Math.random() * 0.02 + 0.005,
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      s.a += s.twinkle * (Math.random() > 0.5 ? 1 : -1);
      if (s.a > 1) s.a = 1;
      if (s.a < 0.15) s.a = 0.15;
      s.y -= s.speed;
      if (s.y < -2) {
        s.y = h + 2;
        s.x = Math.random() * w;
      }
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(220, 235, 255, ${s.a})`;
      ctx.fill();
    }
    animId = requestAnimationFrame(draw);
  }

  function startStars() {
    resize();
    const count = Math.min(280, Math.floor((w * h) / 4500));
    initStars(count);
    if (animId) cancelAnimationFrame(animId);
    draw();
  }

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!prefersReduced.matches) {
    startStars();
    window.addEventListener("resize", startStars);
  }

  document.getElementById("year").textContent = new Date().getFullYear();

  const ca = "abcdpump";
  const copyBtn = document.getElementById("copy-ca");
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(ca);
      copyBtn.textContent = "Copied!";
      copyBtn.classList.add("copied");
      setTimeout(() => {
        copyBtn.textContent = "Copy";
        copyBtn.classList.remove("copied");
      }, 2000);
    } catch {
      copyBtn.textContent = "Failed";
      setTimeout(() => {
        copyBtn.textContent = "Copy";
      }, 2000);
    }
  });

  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  const header = document.querySelector(".site-header");
  window.addEventListener("scroll", () => {
    header.style.background =
      window.scrollY > 40
        ? "rgba(3, 5, 8, 0.92)"
        : "rgba(3, 5, 8, 0.65)";
  });
})();
