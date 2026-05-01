import { motion } from "framer-motion";
import { Award, MapPin, Clapperboard } from "lucide-react";

const About = () => (
  <section id="about" className="bg-ivory py-24 md:py-32">
    <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 md:px-8 lg:grid-cols-2 lg:gap-20">
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-[hsl(var(--gold)/0.4)] to-transparent blur-2xl" />
        <img
          src="/images/about/studio.jpg"
          alt="The Illu Studio at work"
          loading="lazy"
          className="relative aspect-[4/5] w-full rounded-3xl border border-[hsl(var(--gold)/0.4)] object-cover shadow-2xl"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.1 }}
      >
        <p className="font-mono-display text-xs uppercase tracking-[0.4em] text-[hsl(var(--gold))]">
          Our Story
        </p>
        <h2 className="mt-4 font-serif text-4xl leading-tight text-[hsl(var(--charcoal))] md:text-5xl">
          We Don't Just Capture Moments — <span className="italic text-gradient-gold">We Illuminate Them.</span>
        </h2>
        <p className="mt-6 text-base leading-relaxed text-[hsl(var(--charcoal)/0.75)]">
          Born in Hyderabad, The Illu Studio was founded on a single belief: every frame deserves to glow.
          From the quiet tears of a wedding ceremony to the electric energy of a corporate launch — we're
          there with our lens, our light, and our heart.
        </p>

        <ul className="mt-8 space-y-4">
          {[
            { Icon: Award, text: "Award-Winning Quality" },
            { Icon: MapPin, text: "Based in Hyderabad" },
            { Icon: Clapperboard, text: "500+ Projects Delivered" },
          ].map(({ Icon, text }) => (
            <li key={text} className="flex items-center gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[hsl(var(--gold)/0.12)] text-[hsl(var(--gold))]">
                <Icon className="h-5 w-5" />
              </span>
              <span className="font-medium text-[hsl(var(--charcoal))]">{text}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  </section>
);

export default About;