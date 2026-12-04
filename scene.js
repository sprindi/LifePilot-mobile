export function mountScene(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const rings = Array.from({ length: 16 }, (_, ring) =>
    Array.from({ length: 90 }, (_, i) => {
      const u = i / 90 * Math.PI * 2;
      const v = ring / 16 * Math.PI * 2;
      const radius = 1.0 + .34 * Math.cos(v);
      return [radius * Math.cos(u), radius * Math.sin(u), .34 * Math.sin(v)];
    })
  );
  let frame = 0, pointerX = 0, pointerY = 0, width = 0, height = 0;
  function draw(ms) {
    ctx.clearRect(0, 0, width, height);
    const tilt = .66 + pointerY * .38;
    const yaw = (motion.matches ? .36 : ms * .00038) + pointerX * .7;
    const scale = Math.min(height * .28, width * .24);
    const xCenter = width * (width < 620 ? .74 : .76);
    const yCenter = height * (width < 620 ? .35 : .49);
    for (const [index, ring] of rings.entries()) {
      ctx.beginPath();
      for (const [i, [x, y, z]] of ring.entries()) {
        const ax = x * Math.cos(yaw) + z * Math.sin(yaw);
        const az = z * Math.cos(yaw) - x * Math.sin(yaw);
        const by = y * Math.cos(tilt) - az * Math.sin(tilt);
        const bz = y * Math.sin(tilt) + az * Math.cos(tilt);
        const perspective = 3.8 / (3.8 - bz);
        const px = xCenter + ax * scale * perspective;
        const py = yCenter + by * scale * perspective;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.strokeStyle = index % 4 === 0 ? '#b5a0ffc4' : '#9276fa66';
      ctx.lineWidth = index % 4 === 0 ? 1.45 : .85;
      ctx.stroke();
    }
  }
  function animate(ms) { draw(ms); frame = requestAnimationFrame(animate); }
  function update() {
    cancelAnimationFrame(frame);
    if (motion.matches || document.hidden) draw(0);
    else frame = requestAnimationFrame(animate);
  }
  const observer = new ResizeObserver(([entry]) => {
    width = entry.contentRect.width;
    height = entry.contentRect.height;
    const ratio = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    draw(performance.now());
  });
  const move = event => {
    const rect = canvas.getBoundingClientRect();
    pointerX = (event.clientX - rect.left) / rect.width - .5;
    pointerY = (event.clientY - rect.top) / rect.height - .5;
  };
  observer.observe(canvas);
  canvas.addEventListener('pointermove', move);
  motion.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
  update();
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    canvas.removeEventListener('pointermove', move);
    motion.removeEventListener('change', update);
    document.removeEventListener('visibilitychange', update);
  };
}
