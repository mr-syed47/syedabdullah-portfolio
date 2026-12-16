// Right-to-left tech marquee, driven by requestAnimationFrame. Static for reduced motion.
import { useEffect, useRef } from "react";
export default function Marquee({ items }) {
  const track = useRef(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = 0, raf = 0, last = performance.now();
    const tick = (now) => {
      const dt = Math.min(64, now - last); last = now;
      const el = track.current; if (el) { const half = el.scrollWidth / 2; x -= dt * 0.045; if (-x >= half) x += half; el.style.transform = `translate3d(${x}px,0,0)`; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf);
  }, []);
  const row = [...items, ...items];
  return (
    <div className="marquee" aria-label="Technologies">
      <div className="marquee-track" ref={track}>
        {row.map((s, i) => (
          <span key={i} className="marquee-item" aria-hidden={i >= items.length}>
            {s.icon ? <img src={s.icon} alt="" width="20" height="20" /> : <span className="mq-dot" style={{ background: s.color }} />}{s.label}
          </span>
        ))}
      </div>
    </div>
  );
}
