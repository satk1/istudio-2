const GoldOrb = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute right-[-10%] top-1/2 hidden -translate-y-1/2 md:block"
  >
    <div className="relative h-[480px] w-[480px]">
      {/* outer halo */}
      <div
        className="absolute inset-0 rounded-full opacity-60 blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(232,201,122,0.7), rgba(201,168,76,0.2) 50%, transparent 70%)" }}
      />
      {/* lens body */}
      <div
        className="absolute inset-12 rounded-full"
        style={{
          background:
            "radial-gradient(circle at 35% 35%, #f5e6b8 0%, #c9a84c 30%, #1c2333 75%, #0d1017 100%)",
          boxShadow: "inset -20px -20px 60px rgba(0,0,0,0.6), 0 0 80px rgba(201,168,76,0.4)",
        }}
      />
      {/* aperture blades */}
      <div className="absolute inset-20 rounded-full border-2 border-[#c9a84c]/40" />
      <div className="absolute inset-24 rounded-full border border-[#e8c97a]/40" />
      {/* spec highlight */}
      <div
        className="absolute left-[28%] top-[24%] h-16 w-16 rounded-full opacity-90 blur-md"
        style={{ background: "radial-gradient(circle, #fff8e1, transparent 70%)" }}
      />
      {/* slow rotate */}
      <div
        className="absolute inset-16 rounded-full"
        style={{
          background:
            "conic-gradient(from 0deg, transparent, rgba(232,201,122,0.3), transparent 30%, transparent 70%, rgba(201,168,76,0.2), transparent)",
          animation: "spin 18s linear infinite",
        }}
      />
    </div>
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
  </div>
);

export default GoldOrb;