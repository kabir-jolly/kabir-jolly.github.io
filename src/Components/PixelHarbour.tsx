import { useEffect, useRef } from "react";

// Home banner: the Lofoten harbour painting as pixel art across the top of the page.
// The picture is public/assets/img/harbour/harbour-pixel-band.png (made by
// scripts/band-harbour.py): the painting in the middle, open fjord on both sides.
// On a canvas it dissolves into the page at the bottom, the water sways gently, the
// dissolving edge twinkles slowly and two birds cross the sky. Houses never move.
// Still for people who ask for reduced motion; paused when scrolled out of view.
const W = 640;
const H = 112;
const SRC = "/assets/img/harbour/harbour-pixel-band.png";
const FADE_TOP = 0.82; // fraction of the height where the dissolve starts
const WATER_TOP = 76; // first row that sways: below the town's piers
const TWINKLE_TOP = 96; // dots above this row stay put

const hash = (x: number, y: number, z: number) => {
  let s = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 1274126177);
  s = Math.imul(s ^ (s >>> 13), 1274126177);
  return ((s ^ (s >>> 16)) >>> 0) / 4294967296;
};

const BIRDS = [
  { y: 13, speed: 7, phase: 0 },
  { y: 19, speed: 5.2, phase: 140 },
];
const WINGS_UP = [[-2, -1], [-1, 0], [0, 1], [1, 0], [2, -1]];
const WINGS_FLAT = [[-2, 0], [-1, 0], [0, 1], [1, 0], [2, 0]];

const PixelHarbour = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    let raf = 0;
    let visible = true;
    let alive = true;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Chance each row's pixels show: all of them above the fade, none at the bottom.
    const keep = new Float32Array(H);
    for (let y = 0; y < H; y++) {
      const t = Math.min(1, Math.max(0, (y / (H - 1) - FADE_TOP) / (1 - FADE_TOP)));
      keep[y] = Math.pow(1 - t, 2.2);
    }

    const img = new Image();
    img.src = SRC;
    img.onload = () => {
      if (!alive) return;
      const off = document.createElement("canvas");
      off.width = W;
      off.height = H;
      const octx = off.getContext("2d");
      if (!octx) return;
      octx.drawImage(img, 0, 0);
      const src = octx.getImageData(0, 0, W, H).data;
      const frame = ctx.createImageData(W, H);
      const out = frame.data;

      const draw = (ms: number) => {
        const t = ms / 1000;
        for (let y = 0; y < H; y++) {
          const sway = y >= WATER_TOP ? Math.round(Math.sin(t * 0.6 + y * 0.9) * 0.7) : 0;
          const p = keep[y];
          for (let x = 0; x < W; x++) {
            const i = (y * W + x) * 4;
            const si = (y * W + Math.min(W - 1, Math.max(0, x + sway))) * 4;
            const tick = y >= TWINKLE_TOP ? Math.floor(t * 0.12 + hash(x, y, 1) * 8) : 0;
            out[i] = src[si];
            out[i + 1] = src[si + 1];
            out[i + 2] = src[si + 2];
            out[i + 3] = p >= 1 || hash(x, y, tick) < p ? 255 : 0;
          }
        }
        if (!still) {
          for (const b of BIRDS) {
            const bx = Math.round(((t * b.speed + b.phase) % (W + 40)) - 20);
            const by = b.y + Math.round(Math.sin(t * 0.7 + b.phase) * 2);
            const pts = Math.floor(t * 4 + b.phase) % 2 === 0 ? WINGS_UP : WINGS_FLAT;
            for (const [dx, dy] of pts) {
              const x = bx + dx;
              const y = by + dy;
              if (x < 0 || x >= W || y < 0 || y >= H) continue;
              const i = (y * W + x) * 4;
              out[i] = 239;
              out[i + 1] = 230;
              out[i + 2] = 207;
              out[i + 3] = 255;
            }
          }
        }
        ctx.putImageData(frame, 0, 0);
      };

      if (still) {
        draw(0);
        return;
      }
      let last = 0;
      const loop = (ms: number) => {
        if (!alive) return;
        if (visible && ms - last > 80) {
          draw(ms);
          last = ms;
        }
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(canvas);
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  return (
    <div className="home-banner" aria-hidden="true">
      <canvas ref={ref} width={W} height={H} />
    </div>
  );
};

export default PixelHarbour;
