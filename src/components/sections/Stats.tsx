import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

const stats = [
  { n: 500, suffix: "+", label: "Events Covered" },
  { n: 1000, suffix: "+", label: "Hours Edited" },
  { n: 200, suffix: "+", label: "Brands Served" },
  { n: 5, suffix: "★", label: "Client Rating" },
];

const Stats = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });
  return (
    <section ref={ref} className="border-y border-[hsl(var(--gold)/0.15)] bg-near-black py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-10 px-4 md:grid-cols-4 md:px-8">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <div className="font-serif-display text-5xl font-semibold text-gradient-gold md:text-7xl">
              {inView ? <CountUp end={s.n} duration={2.2} /> : 0}
              {s.suffix}
            </div>
            <div className="mt-2 font-mono-display text-xs uppercase tracking-[0.3em] text-silver md:text-sm">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stats;