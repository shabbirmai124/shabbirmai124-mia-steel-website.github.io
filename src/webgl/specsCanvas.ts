// Interactive 3D CAD Wireframe & Double-Wall Vacuum Chamber Schematic for MIA STEEL
export interface SpecsDimensions {
  diameterMm: number;
  heightMm: number;
}

export function initSpecsCanvas(
  canvas: HTMLCanvasElement | null,
  dimsRef?: { current: SpecsDimensions }
): () => void {
  if (!canvas) return () => {};
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const prefersReduced = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;
  let angle = 0;
  const targetSpeed = 0.007;
  let hoverBoost = 0;
  let rafId = 0;
  let disposed = false;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.floor(canvas.clientWidth * dpr);
    const h = Math.floor(canvas.clientHeight * dpr);
    if (w <= 0 || h <= 0) return;
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
  };

  const rings = [
    { y: -0.92, r: 0.44 },
    { y: -0.82, r: 0.48 },
    { y: 0.25, r: 0.48 },
    { y: 0.44, r: 0.36 },
    { y: 0.56, r: 0.34 },
    { y: 0.62, r: 0.37 },
    { y: 0.74, r: 0.37 },
    { y: 0.86, r: 0.24 },
    { y: 0.98, r: 0.24 },
  ];

  // Inner vacuum wall rings for engineering cutaway realism
  const innerRings = [
    { y: -0.84, r: 0.38 },
    { y: 0.22, r: 0.38 },
    { y: 0.40, r: 0.28 },
    { y: 0.56, r: 0.26 },
  ];

  const drawFrame = () => {
    if (disposed) return;
    resize();
    const w = canvas.width;
    const h = canvas.height;
    if (w <= 0 || h <= 0) return;

    ctx.clearRect(0, 0, w, h);

    const isDark =
      document.documentElement.getAttribute('data-theme') !== 'light';
    const gridColor = isDark
      ? 'rgba(239, 243, 241, 0.04)'
      : 'rgba(17, 22, 20, 0.045)';
    const strokeMain = isDark
      ? 'rgba(239, 243, 241, 0.26)'
      : 'rgba(17, 22, 20, 0.24)';
    const strokeInner = isDark
      ? 'rgba(110, 148, 114, 0.35)'
      : 'rgba(61, 87, 64, 0.28)';
    const strokeAccent = isDark
      ? 'rgba(126, 168, 131, 0.88)'
      : 'rgba(61, 87, 64, 0.88)';
    const labelColor = isDark
      ? 'rgba(239, 243, 241, 0.52)'
      : 'rgba(17, 22, 20, 0.48)';

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Subtle CAD blueprint dot/line grid
    const gridStep = 28 * dpr;
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = Math.max(0.8, 0.8 * dpr);
    ctx.beginPath();
    for (let x = gridStep; x < w; x += gridStep) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
    }
    for (let y = gridStep; y < h; y += gridStep) {
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
    }
    ctx.stroke();

    const cx = w * 0.69;
    const cy = h * 0.46;
    const scaleY = Math.min(w, h) * 0.36;
    const scaleX = scaleY * 0.82;

    if (!prefersReduced) {
      angle += targetSpeed + hoverBoost;
    }

    // Vertical centerline datum axis
    ctx.save();
    ctx.setLineDash([4 * dpr, 4 * dpr]);
    ctx.strokeStyle = isDark
      ? 'rgba(239, 243, 241, 0.14)'
      : 'rgba(17, 22, 20, 0.12)';
    ctx.lineWidth = Math.max(1, 0.9 * dpr);
    ctx.beginPath();
    ctx.moveTo(cx, cy - scaleY * 1.15);
    ctx.lineTo(cx, cy + scaleY * 1.08);
    ctx.stroke();
    ctx.restore();

    // Inner double-wall vacuum liner (dashed)
    ctx.save();
    ctx.setLineDash([3 * dpr, 3 * dpr]);
    ctx.lineWidth = Math.max(1, 1.0 * dpr);
    ctx.strokeStyle = strokeInner;
    for (let i = 0; i < innerRings.length; i++) {
      const { y, r } = innerRings[i];
      ctx.beginPath();
      ctx.ellipse(
        cx,
        cy - y * scaleY,
        r * scaleX,
        r * scaleX * 0.22,
        0,
        0,
        Math.PI * 2
      );
      ctx.stroke();
    }
    ctx.restore();

    // Outer steel silhouette rings
    ctx.lineWidth = Math.max(1.1, w / 420);
    for (let i = 0; i < rings.length; i++) {
      const { y, r } = rings[i];
      ctx.beginPath();
      ctx.strokeStyle = i === 4 || i === 5 ? strokeAccent : strokeMain;
      ctx.ellipse(
        cx,
        cy - y * scaleY,
        r * scaleX,
        r * scaleX * 0.22,
        0,
        0,
        Math.PI * 2
      );
      ctx.stroke();
    }

    const meridians = 12;
    for (let m = 0; m < meridians; m++) {
      const theta = angle + (m * Math.PI * 2) / meridians;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);

      ctx.beginPath();
      ctx.strokeStyle = m % 3 === 0 ? strokeAccent : strokeMain;
      for (let i = 0; i < rings.length; i++) {
        const { y, r } = rings[i];
        const px = cx + cosT * r * scaleX;
        const py = cy - y * scaleY + sinT * r * scaleX * 0.22;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }

    // Precision CAD dimension callout lines
    const dims = dimsRef?.current ?? { diameterMm: 88, heightMm: 278 };
    const topY = cy - 0.98 * scaleY;
    const botY = cy + 0.92 * scaleY;
    const dimX = cx + 0.59 * scaleX;

    ctx.strokeStyle = labelColor;
    ctx.fillStyle = labelColor;
    ctx.lineWidth = Math.max(0.9, 0.9 * dpr);

    // Height caliper line
    ctx.beginPath();
    ctx.moveTo(dimX, topY);
    ctx.lineTo(dimX, botY);
    ctx.moveTo(dimX - 4 * dpr, topY);
    ctx.lineTo(dimX + 4 * dpr, topY);
    ctx.moveTo(dimX - 4 * dpr, botY);
    ctx.lineTo(dimX + 4 * dpr, botY);
    ctx.stroke();

    ctx.font = `500 ${Math.round(10 * dpr)}px "DM Mono", monospace`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${dims.heightMm} mm`, dimX + 7 * dpr, (topY + botY) * 0.5);

    // Base diameter caliper
    const diamY = botY + 12 * dpr;
    const leftX = cx - 0.48 * scaleX;
    const rightX = cx + 0.48 * scaleX;
    ctx.beginPath();
    ctx.moveTo(leftX, diamY);
    ctx.lineTo(rightX, diamY);
    ctx.moveTo(leftX, diamY - 3.5 * dpr);
    ctx.lineTo(leftX, diamY + 3.5 * dpr);
    ctx.moveTo(rightX, diamY - 3.5 * dpr);
    ctx.lineTo(rightX, diamY + 3.5 * dpr);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(`Ø ${dims.diameterMm} mm`, cx, diamY + 5 * dpr);
  };

  const loop = () => {
    if (disposed) return;
    drawFrame();
    if (!prefersReduced && !document.hidden) {
      rafId = requestAnimationFrame(loop);
    } else {
      rafId = 0;
    }
  };

  const requestStaticDraw = () => {
    if (disposed || rafId !== 0) return;
    rafId = requestAnimationFrame(() => {
      rafId = 0;
      drawFrame();
    });
  };

  const onEnter = () => {
    hoverBoost = 0.018;
  };
  const onLeave = () => {
    hoverBoost = 0;
  };
  const onResize = () => {
    resize();
    if (prefersReduced) {
      requestStaticDraw();
    }
  };
  const onVisibilityChange = () => {
    if (document.hidden) {
      if (rafId !== 0) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    } else if (!prefersReduced && rafId === 0 && !disposed) {
      rafId = requestAnimationFrame(loop);
    }
  };

  const themeObserver = new MutationObserver(() => {
    if (prefersReduced) {
      requestStaticDraw();
    }
  });
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });

  const parent = canvas.parentElement;
  parent?.addEventListener('pointerenter', onEnter);
  parent?.addEventListener('pointerleave', onLeave);
  window.addEventListener('resize', onResize, { passive: true });
  document.addEventListener('visibilitychange', onVisibilityChange);

  resize();
  rafId = requestAnimationFrame(loop);

  return () => {
    disposed = true;
    if (rafId !== 0) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    themeObserver.disconnect();
    parent?.removeEventListener('pointerenter', onEnter);
    parent?.removeEventListener('pointerleave', onLeave);
    window.removeEventListener('resize', onResize);
    document.removeEventListener('visibilitychange', onVisibilityChange);
  };
}
