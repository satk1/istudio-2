import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, X } from "lucide-react";

type Cat = "All" | "Weddings" | "Corporate" | "Celebrations" | "Content";

const photos: { src: string; cat: Exclude<Cat, "All">; tall?: boolean }[] = [
  { src: "/images/portfolio/wedding-1.jpg", cat: "Weddings", tall: true },
  { src: "/images/portfolio/wedding-2.jpg", cat: "Weddings" },
  { src: "/images/portfolio/corporate-1.jpg", cat: "Corporate" },
  { src: "/images/portfolio/celebration-1.jpg", cat: "Celebrations" },
  { src: "/images/portfolio/celebration-2.jpg", cat: "Celebrations", tall: true },
  { src: "/images/portfolio/content-1.jpg", cat: "Content" },
  { src: "/images/portfolio/wedding-3.jpg", cat: "Weddings" },
  { src: "/images/portfolio/content-2.jpg", cat: "Content", tall: true },
  { src: "/images/portfolio/corporate-2.jpg", cat: "Corporate" },
];

const tabs: Cat[] = ["All", "Weddings", "Corporate", "Celebrations", "Content"];

const Portfolio = () => {
  const [active, setActive] = useState<Cat>("All");
  const [open, setOpen] = useState<string | null>(null);
  const filtered = photos.filter((p) => active === "All" || p.cat === active);

  return (
    <section id="portfolio" className="bg-ivory py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-10 text-center">
          <h2 className="relative inline-block font-serif text-4xl text-[hsl(var(--charcoal))] md:text-6xl">
            Our Work <span className="italic text-gradient-gold">Speaks</span>
            <span className="absolute -bottom-2 left-0 right-0 mx-auto h-[3px] w-32 shimmer rounded-full" />
          </h2>
        </div>

        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setActive(t)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                active === t
                  ? "bg-[hsl(var(--gold))] text-near-black shadow-[0_8px_24px_-8px_hsl(var(--gold)/0.6)]"
                  : "border border-[hsl(var(--charcoal)/0.15)] text-[hsl(var(--charcoal)/0.7)] hover:border-[hsl(var(--gold)/0.5)] hover:text-[hsl(var(--gold))]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <motion.div layout className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
          <AnimatePresence>
            {filtered.map((p) => (
              <motion.button
                key={p.src}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setOpen(p.src)}
                className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl"
              >
                <img
                  src={p.src}
                  alt={`${p.cat} photography`}
                  loading="lazy"
                  className={`w-full ${p.tall ? "aspect-[3/4]" : "aspect-[4/3]"} object-cover transition-transform duration-700 group-hover:scale-110`}
                />
                <div className="absolute inset-0 bg-[hsl(var(--gold)/0.4)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <span className="rounded-full bg-near-black/70 px-3 py-1 text-xs uppercase tracking-widest text-gold backdrop-blur">
                    {p.cat}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold text-near-black">
                    <Eye className="h-4 w-4" />
                  </span>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-near-black/95 p-4 backdrop-blur"
            onClick={() => setOpen(null)}
          >
            <button
              className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-[hsl(var(--gold)/0.4)] text-ivory"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={open.replace("w=600", "w=1600")}
              alt=""
              className="max-h-[85vh] max-w-full rounded-2xl object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Portfolio;