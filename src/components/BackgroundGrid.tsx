export function BackgroundGrid() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-grid mask-fade-edges opacity-[0.5]" />
      <div className="absolute left-1/2 top-[-10%] h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-lime-300/[0.06] blur-[140px]" />
      <div className="absolute bottom-[-10%] right-[-10%] h-[500px] w-[500px] rounded-full bg-sky-300/[0.05] blur-[140px]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_60%_at_50%_0%,transparent_0%,#08090a_75%)]" />
    </div>
  );
}
