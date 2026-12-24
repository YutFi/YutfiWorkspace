/**
 * Soft out-of-focus light discs that drift slowly. Two layers: "far" discs sit behind the photo
 * overlay and move a little on scroll; "near" discs sit in front of the background and move more.
 * Positions are fixed by index (no randomness), so server and browser render the same markup.
 * The drift is switched off under reduced motion (see globals.css).
 */
const DISCS = Array.from({ length: 18 }, (_, i) => ({
  left: (i * 37) % 100,
  top: (i * 53) % 100,
  size: 60 + ((i * 29) % 170),
  duration: 16 + ((i * 7) % 12),
  delay: -((i * 1.9) % 14),
  tone: i % 3,
}));

export default function Bokeh({ layer = "far" }: { layer?: "far" | "near" }) {
  const discs = DISCS.filter((_, i) => (layer === "far" ? i % 2 === 0 : i % 2 === 1));
  return (
    <div aria-hidden className={`bokeh bokeh-${layer} pointer-events-none absolute inset-0 overflow-hidden`}>
      {discs.map((d, i) => (
        <span
          key={i}
          className={`bokeh-dot bokeh-tone-${d.tone}`}
          style={{
            left: `${d.left}%`,
            top: `${d.top}%`,
            width: d.size,
            height: d.size,
            animationDuration: `${d.duration}s`,
            animationDelay: `${d.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
