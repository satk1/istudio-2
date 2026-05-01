import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote } from "lucide-react";

const items = [
  {
    avatar: "https://i.pravatar.cc/100?img=47",
    name: "Priya & Karthik",
    role: "Wedding Couple",
    quote:
      "The Illu Studio captured our wedding like a Bollywood film. Every moment felt magical. We cried watching our highlight reel.",
  },
  {
    avatar: "https://i.pravatar.cc/100?img=32",
    name: "Rahul Mehta",
    role: "YouTube Creator",
    quote:
      "My channel grew 3x after their thumbnails and content strategy. These guys genuinely understand visual storytelling.",
  },
  {
    avatar: "https://i.pravatar.cc/100?img=56",
    name: "Sneha Reddy",
    role: "Corporate Client",
    quote:
      "Our brand photos completely transformed our LinkedIn presence. Professional, quick, and absolutely stunning.",
  },
];

const Testimonials = () => {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % items.length), 5500);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-near-black to-[hsl(var(--charcoal))] py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-4 md:px-8">
        <div className="mb-14 text-center">
          <p className="font-mono-display text-xs uppercase tracking-[0.4em] text-gold">Voices</p>
          <h2 className="mt-4 font-serif text-4xl text-ivory md:text-6xl">
            Voices of Our <span className="italic text-gradient-gold">Clients</span>
          </h2>
        </div>

        <div className="relative h-[340px] md:h-[280px]">
          <AnimatePresence mode="wait">
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 mx-auto flex max-w-3xl flex-col items-center rounded-3xl glass p-8 text-center md:p-12"
            >
              <Quote className="h-8 w-8 text-gold opacity-60" />
              <blockquote className="mt-4 font-serif-display text-xl leading-snug text-ivory md:text-3xl">
                "{items[i].quote}"
              </blockquote>
              <div className="mt-6 flex gap-1 text-gold">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <figcaption className="mt-5 flex items-center gap-3">
                <img
                  src={items[i].avatar}
                  alt=""
                  className="h-12 w-12 rounded-full ring-2 ring-[hsl(var(--gold)/0.6)]"
                />
                <div className="text-left">
                  <div className="text-sm font-semibold text-ivory">{items[i].name}</div>
                  <div className="text-xs text-silver">{items[i].role}</div>
                </div>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {items.map((_, k) => (
            <button
              key={k}
              onClick={() => setI(k)}
              aria-label={`Show testimonial ${k + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === k ? "w-8 bg-gold" : "w-3 bg-[hsl(var(--gold)/0.3)]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;