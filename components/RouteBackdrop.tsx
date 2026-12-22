/** A dashed flight route drawn behind a section. Decorative only. */
export default function RouteBackdrop() {
  return (
    <div aria-hidden className="route-backdrop">
      <svg viewBox="0 0 1200 800" preserveAspectRatio="none">
        <path d="M -20 560 C 220 300, 420 760, 640 420 S 1000 120, 1220 240" />
        <path d="M -20 180 C 200 60, 380 300, 600 200 S 980 620, 1220 520" />
      </svg>
    </div>
  );
}
