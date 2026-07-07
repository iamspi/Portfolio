// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Lattice background — a grid of points connected to nearby neighbors,
// nodding to lattice-based post-quantum cryptography, with a gentle
// drift that nods to quantum uncertainty. Mouse position perturbs
// nearby nodes slightly.
(function lattice() {
  const canvas = document.getElementById("lattice");
  const ctx = canvas.getContext("2d");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let width, height, dpr;
  let points = [];
  let mouse = { x: -9999, y: -9999 };

  const SPACING = 64;
  const JITTER = 14;
  const LINK_DIST = SPACING * 1.5;
  const MOUSE_RADIUS = 140;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildPoints();
  }

  function buildPoints() {
    points = [];
    const cols = Math.ceil(width / SPACING) + 1;
    const rows = Math.ceil(height / SPACING) + 1;
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        const baseX = i * SPACING;
        const baseY = j * SPACING;
        points.push({
          baseX,
          baseY,
          x: baseX,
          y: baseY,
          phase: Math.random() * Math.PI * 2,
          speed: 0.4 + Math.random() * 0.4,
        });
      }
    }
  }

  function draw(t) {
    ctx.clearRect(0, 0, width, height);

    // update positions with a slow ambient drift
    for (const p of points) {
      const drift = prefersReduced ? 0 : Math.sin(t * 0.00012 * p.speed + p.phase) * JITTER;
      p.x = p.baseX + drift;
      p.y = p.baseY + Math.cos(t * 0.0001 * p.speed + p.phase) * (prefersReduced ? 0 : JITTER);

      const dx = p.x - mouse.x;
      const dy = p.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < MOUSE_RADIUS) {
        const pull = (1 - dist / MOUSE_RADIUS) * 10;
        p.x += (dx / (dist || 1)) * pull;
        p.y += (dy / (dist || 1)) * pull;
      }
    }

    // draw links between nearby points
    ctx.lineWidth = 1;
    for (let i = 0; i < points.length; i++) {
      const a = points[i];
      for (let j = i + 1; j < points.length; j++) {
        const b = points[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < LINK_DIST) {
          const alpha = (1 - dist / LINK_DIST) * 0.18;
          ctx.strokeStyle = `rgba(79, 209, 197, ${alpha})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    // draw points
    for (const p of points) {
      const dx = p.x - mouse.x;
      const dy = p.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const near = dist < MOUSE_RADIUS;
      ctx.fillStyle = near ? "rgba(232, 179, 78, 0.9)" : "rgba(139, 147, 167, 0.5)";
      ctx.beginPath();
      ctx.arc(p.x, p.y, near ? 2.2 : 1.4, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!prefersReduced) requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  window.addEventListener("mouseleave", () => {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  resize();
  requestAnimationFrame(draw);
  if (prefersReduced) draw(0); // draw a single static frame
})();
