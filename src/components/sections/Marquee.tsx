const items = [
  "✦ Wedding Films",
  "✦ 500+ Events",
  "✦ Corporate Stories",
  "✦ YouTube Growth",
  "✦ Professional Editing",
  "✦ Birthday Moments",
  "✦ Every Frame, Illuminated",
  "✦ Hyderabad's Finest Studio",
];

const Marquee = () => (
  <section className="relative overflow-hidden border-y border-[hsl(var(--gold)/0.15)] bg-near-black py-6">
    <div
      className="pointer-events-none absolute inset-0 z-10"
      style={{
        background:
          "linear-gradient(to right, hsl(var(--near-black)) 0%, transparent 10%, transparent 90%, hsl(var(--near-black)) 100%)",
      }}
    />
    <div className="flex w-max animate-[scroll-x_38s_linear_infinite] gap-12 whitespace-nowrap font-mono-display text-sm uppercase tracking-[0.3em] text-gold md:text-base">
      {[...items, ...items, ...items].map((t, i) => (
        <span key={i} className="opacity-90">{t}</span>
      ))}
    </div>
  </section>
);

export default Marquee;