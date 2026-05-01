import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, ChevronDown } from "lucide-react";
import BokehCanvas from "@/components/effects/BokehCanvas";
import GoldOrb from "@/components/effects/GoldOrb";

const heroBg = "/images/hero/hero-bg.jpg";

const headline = ["Every Frame,", "Illuminated."];

const Hero = () => {
  return (
    <section
      id="top"
      className="relative flex min-h-[100dvh] w-full items-center overflow-hidden bg-near-black"
    >
      {/* L1: bg image */}
      <img
        src={heroBg}
        alt=""
        aria-hidden="true"
        loading="eager"
        className="absolute inset-0 h-full w-full object-cover opacity-80"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(13,16,23,0.45), rgba(13,16,23,0.75) 60%, rgba(13,16,23,0.9))",
        }}
      />
      {/* Spotlight from top */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-full"
        style={{
          background:
            "radial-gradient(ellipse 60% 70% at 50% -10%, rgba(232,201,122,0.28), rgba(201,168,76,0.12) 35%, transparent 65%)",
          mixBlendMode: "screen",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[80%]"
        style={{
          background:
            "conic-gradient(from 180deg at 50% -5%, transparent 160deg, rgba(232,201,122,0.10) 175deg, rgba(232,201,122,0.18) 180deg, rgba(232,201,122,0.10) 185deg, transparent 200deg)",
          filter: "blur(20px)",
          mixBlendMode: "screen",
        }}
      />
      {/* L2: bokeh */}
      <BokehCanvas />
      {/* L3: lens orb */}
      <GoldOrb />

      {/* L4: content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-28 md:px-8 md:pt-0">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="font-mono-display text-xs uppercase tracking-[0.4em] text-gold md:text-sm"
        >
          Premium Visual Studio · Hyderabad
        </motion.p>

        <h1 className="mt-6 font-serif-display text-[56px] font-medium leading-[0.95] tracking-tight text-ivory sm:text-7xl md:text-8xl lg:text-[112px]">
          {headline.map((line, li) => (
            <span key={li} className="block overflow-hidden">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.6 + li * 0.15, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block"
              >
                {li === 1 ? (
                  <span className="italic text-gradient-gold">{line}</span>
                ) : (
                  line
                )}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.7 }}
          className="mt-8 max-w-xl text-base text-silver md:text-lg"
        >
          Wedding Films · Celebrations · Corporate Stories
          <br />
          Social Media Growth · Professional Editing
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.7 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#portfolio"
            className="group inline-flex items-center gap-2 rounded-full border border-[hsl(var(--gold)/0.5)] px-6 py-3 text-sm font-medium text-ivory transition-all hover:bg-[hsl(var(--gold)/0.1)]"
          >
            Explore Our Work
            <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5 text-gold" />
          </a>
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-near-black shadow-[0_10px_40px_-10px_hsl(var(--gold)/0.7)] transition-transform hover:scale-105"
          >
            Book a Free Session
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.a
        href="#services"
        aria-label="Scroll down"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-gold"
      >
        <ChevronDown className="h-7 w-7 animate-bounce-y" />
      </motion.a>
    </section>
  );
};

export default Hero;