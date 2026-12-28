
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

let stars = [];
let w, h;

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  w = window.innerWidth;
  h = window.innerHeight;

  canvas.width = w * dpr;
  canvas.height = h * dpr;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const count = Math.min(160, Math.max(60,
    Math.floor(w * h / 7000)));

  stars = Array.from({length: count}, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 1.5 + .3,
    speed: Math.random() * .4 + .1,
    opacity: Math.random()
  }));
}

function animate() {
  ctx.clearRect(0, 0, w, h);

  stars.forEach(star => {
    star.y -= star.speed;

    if (star.y < 0) {
      star.y = h;
      star.x = Math.random() * w;
    }

    star.opacity += (Math.random() - .5) * .04;
    star.opacity = Math.max(.2, Math.min(1, star.opacity));

    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);

    ctx.fillStyle =
      `rgba(210,225,255,${star.opacity})`;

    ctx.shadowBlur = 8;
    ctx.shadowColor = "#8d9fff";
    ctx.fill();
  });

  ctx.shadowBlur = 0;
  requestAnimationFrame(animate);
}

window.addEventListener("resize", resize);

resize();
animate();
