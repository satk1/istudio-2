import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import VanillaTilt from "vanilla-tilt";
import { ArrowRight, Camera, Film, Image as ImageIcon, Megaphone, PartyPopper, Briefcase } from "lucide-react";

const services = [
  {
    title: "Wedding & Event Photography",
    desc: "Timeless portraits and candid moments from your special day — from morning rituals to the final send-off.",
    img: "/images/services/wedding.jpg",
    Icon: Camera,
  },
  {
    title: "Social Media & YouTube Marketing",
    desc: "Grow your digital presence with strategic content, audience engagement, and channel optimization.",
    img: "/images/services/social-media.jpg",
    Icon: Megaphone,
  },
  {
    title: "Professional Video Editing",
    desc: "Raw footage transformed into compelling stories with expert editing, color grading, and post-production.",
    img: "/images/services/video-editing.jpg",
    Icon: Film,
  },
  {
    title: "Custom Thumbnail Design",
    desc: "Eye-catching thumbnails that boost click-through rates and make your content impossible to ignore.",
    img: "/images/services/thumbnail.jpg",
    Icon: ImageIcon,
  },
  {
    title: "Birthday Celebrations",
    desc: "Every laugh, every surprise, every slice of cake — captured as it happened with creative flair.",
    img: "/images/services/birthday.jpg",
    Icon: PartyPopper,
  },
  {
    title: "Business & Corporate",
    desc: "Professional headshots, product shoots, and brand stories that make the right impression.",
    img: "/images/services/corporate.jpg",
    Icon: Briefcase,
  },
];

const Services = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const cards = ref.current.querySelectorAll<HTMLElement>("[data-tilt]");
    cards.forEach((c) =>
      VanillaTilt.init(c, {
        max: 8,
        speed: 700,
        glare: true,
        "max-glare": 0.15,
        scale: 1.02,
      } as any)
    );
    return () => cards.forEach((c: any) => c.vanillaTilt && c.vanillaTilt.destroy());
  }, []);

  return (
    <section id="services" className="relative bg-ivory py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-14 text-center">
          <p className="font-mono-display text-xs uppercase tracking-[0.4em] text-[hsl(var(--gold))]">
            What We Create
          </p>
          <h2 className="mt-4 font-serif text-4xl text-[hsl(var(--charcoal))] md:text-6xl">
            Services Built Around <span className="italic text-gradient-gold">Your Story</span>
          </h2>
        </div>

        <div ref={ref} className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <motion.article
              key={s.title}
              data-tilt
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-2xl glass-light p-3 shadow-[0_8px_32px_rgba(201,168,76,0.08)] transition-shadow hover:shadow-[0_20px_60px_rgba(201,168,76,0.2)]"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="relative h-48 overflow-hidden rounded-xl">
                <img
                  src={s.img}
                  alt={s.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-near-black/40 to-transparent opacity-60" />
                <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
                <div className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-gold text-near-black shadow-lg">
                  <s.Icon className="h-5 w-5" />
                </div>
              </div>
              <div className="p-4 pb-2">
                <h3 className="font-serif text-[22px] leading-tight text-[hsl(var(--charcoal))]">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm text-[hsl(var(--charcoal)/0.7)]">{s.desc}</p>
                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-[hsl(var(--gold))] after:ml-1 after:inline-block after:h-px after:w-6 after:origin-left after:scale-x-0 after:bg-[hsl(var(--gold))] after:transition-transform hover:after:scale-x-100"
                >
                  Explore <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;