/* Lightweight ambient starfield and subtle card tilt. No libraries required. */
(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canvas = document.createElement("canvas");
  canvas.id = "starfield";
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  let width = 0, height = 0, stars = [], frame = 0;
  const resize = () => {\n    cancelAnimationFrame(frame);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth; height = window.innerHeight;
    canvas.width = Math.floor(width * dpr); canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(100, Math.floor(width * height / 10500));
    stars = Array.from({length:count}, () => ({x:Math.random()*width,y:Math.random()*height,r:.35+Math.random()*1.25,a:.25+Math.random()*.65,s:.08+Math.random()*.22}));
    draw();
  };
  const draw = () => {
    ctx.clearRect(0,0,width,height);
    for (const star of stars) {
      ctx.globalAlpha = star.a;
      ctx.fillStyle = "#d8efff";
      ctx.beginPath(); ctx.arc(star.x,star.y,star.r,0,Math.PI*2); ctx.fill();
      if (!reduce) { star.y -= star.s; if (star.y < -3) {star.y=height+3;star.x=Math.random()*width;} }
    }
    ctx.globalAlpha = 1;
    if (!reduce) frame = requestAnimationFrame(draw);
  };
  resize();
  window.addEventListener("resize", resize, {passive:true});
  if (!reduce && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.querySelectorAll(".game").forEach(card => {
      card.addEventListener("pointermove", event => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        card.style.transform = `perspective(900px) rotateX(${-y*4}deg) rotateY(${x*5}deg) translateY(-5px)`;
      });
      card.addEventListener("pointerleave", () => { card.style.transform = ""; });
    });
  }
  window.addEventListener("pagehide", () => cancelAnimationFrame(frame), {once:true});
})();
