import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MessageSquare, PenTool, Camera, PackageCheck } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { Icon: MessageSquare, title: "Consultation", text: "We learn your vision over a free call." },
  { Icon: PenTool, title: "Creative Planning", text: "We craft a custom shot list & mood board." },
  { Icon: Camera, title: "Shoot & Capture", text: "Our team shows up, sets up, and tells your story." },
  { Icon: PackageCheck, title: "Deliver & Beyond", text: "Edited files delivered + ongoing support." },
];

const Process = () => {
  const ref = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current || !lineRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0, scaleY: 0 },
        {
          scaleX: 1,
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 75%",
            end: "bottom 60%",
            scrub: 0.6,
          },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="process" className="bg-near-black py-24 md:py-32">
      <div ref={ref} className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-16 text-center">
          <p className="font-mono-display text-xs uppercase tracking-[0.4em] text-gold">Our Process</p>
          <h2 className="mt-4 font-serif text-4xl text-ivory md:text-6xl">
            How We <span className="italic text-gradient-gold">Work</span>
          </h2>
        </div>

        <div className="relative">
          {/* desktop horizontal line */}
          <div className="absolute left-[8%] right-[8%] top-10 hidden h-[2px] origin-left bg-[hsl(var(--gold)/0.15)] md:block">
            <div ref={lineRef} className="h-full origin-left bg-gradient-to-r from-[hsl(var(--gold))] to-[hsl(var(--champagne))]" />
          </div>
          {/* mobile vertical line */}
          <div className="absolute left-7 top-0 bottom-0 w-[2px] bg-[hsl(var(--gold)/0.15)] md:hidden">
            <div className="h-full w-full origin-top bg-gradient-to-b from-[hsl(var(--gold))] to-[hsl(var(--champagne))]" style={{transform:"scaleY(1)"}} />
          </div>

          <ol className="grid grid-cols-1 gap-10 md:grid-cols-4 md:gap-6">
            {steps.map((s, i) => (
              <li key={s.title} className="relative flex gap-5 md:block">
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-near-black ring-2 ring-[hsl(var(--gold))] text-gold shadow-[0_0_30px_hsl(var(--gold)/0.3)]">
                  <s.Icon className="h-6 w-6" />
                </div>
                <div className="flex-1 md:mt-6">
                  <div className="font-mono-display text-xs uppercase tracking-widest text-gold">
                    Step 0{i + 1}
                  </div>
                  <h3 className="mt-2 font-serif text-2xl text-ivory">{s.title}</h3>
                  <p className="mt-2 text-sm text-silver">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Process;