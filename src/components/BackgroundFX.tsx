import { useEffect, useRef } from "react";

/**
 * BackgroundFX (v2, scan grid)
 * - Fine engineering grid, faded toward the edges
 * - One soft light from the top (static, no moving blobs)
 * - A single slow scan line that sweeps down the page, then rests
 * - Film grain for texture
 * Fades in once the hero scrolls away. Hero is never touched.
 */
export default function BackgroundFX() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const h = window.innerHeight;
      const p = Math.min(1, Math.max(0, (window.scrollY - h * 0.25) / (h * 0.55)));
      el.style.opacity = String(p);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <style>{css}</style>
      <div ref={rootRef} className="bgfx" aria-hidden="true" style={{ opacity: 0 }}>
        <div className="bgfx-light" />
        <div className="bgfx-grid" />
        <div className="bgfx-scan" />
        <div className="bgfx-grain" />
        <div className="bgfx-vignette" />
      </div>
    </>
  );
}

const grain =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .9 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

const css = `
.bgfx{
  position:fixed; inset:0; z-index:0; pointer-events:none; overflow:hidden;
  background:#07080b;
  transition:opacity .2s linear;
}
/* one calm light from above, not moving */
.bgfx-light{
  position:absolute; left:50%; top:-35vh; width:120vw; height:80vh;
  transform:translateX(-50%);
  background:radial-gradient(ellipse at center, rgba(91,140,255,.16) 0%, rgba(91,140,255,0) 62%);
}
/* fine grid lines */
.bgfx-grid{
  position:absolute; inset:0;
  background-image:
    linear-gradient(to right, rgba(255,255,255,.045) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255,255,255,.045) 1px, transparent 1px);
  background-size:72px 72px;
  background-position:center top;
  -webkit-mask-image:radial-gradient(ellipse 80% 70% at 50% 35%, #000 10%, transparent 80%);
          mask-image:radial-gradient(ellipse 80% 70% at 50% 35%, #000 10%, transparent 80%);
}
/* the scan: soft trailing band with a crisp leading edge */
.bgfx-scan{
  position:absolute; left:0; right:0; top:0; height:34vh;
  transform:translate3d(0,-40vh,0);
  background:linear-gradient(to bottom, rgba(91,140,255,0) 0%, rgba(91,140,255,.075) 100%);
  border-bottom:1px solid rgba(140,175,255,.32);
  -webkit-mask-image:linear-gradient(to right, transparent, #000 25%, #000 75%, transparent);
          mask-image:linear-gradient(to right, transparent, #000 25%, #000 75%, transparent);
  animation:bgfxScan 16s cubic-bezier(.4,0,.2,1) infinite;
  will-change:transform;
}
.bgfx-grain{
  position:absolute; inset:0; opacity:.05; mix-blend-mode:overlay;
  background-image:${grain};
}
.bgfx-vignette{
  position:absolute; inset:0;
  background:radial-gradient(ellipse at center, transparent 55%, rgba(7,8,11,.7) 100%);
}

/* sweeps for ~60% of the cycle, then rests */
@keyframes bgfxScan{
  0%   {transform:translate3d(0,-40vh,0)}
  60%  {transform:translate3d(0,110vh,0)}
  100% {transform:translate3d(0,110vh,0)}
}

@media (prefers-reduced-motion: reduce){
  .bgfx-scan{animation:none; opacity:0}
}
`;
