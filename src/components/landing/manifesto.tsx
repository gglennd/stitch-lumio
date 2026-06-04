import { memo } from "react";

export const Manifesto = memo(() => {
  return (
    <section id="manifesto" className="py-[200px] px-10 max-w-[1728px] mx-auto relative flex flex-col items-center text-center bg-background scroll-mt-24">
      <div className="absolute top-0 right-[10%] size-[400px] opacity-10 pointer-events-none">
        <svg className="w-full h-full" fill="none" stroke="url(#manifesto-grad)" strokeWidth="0.5" viewBox="0 0 100 100">
          <defs>
            <linearGradient id="manifesto-grad" x1="0%" x2="100%" y1="0%" y2="100%">
              <stop offset="0%" stopColor="#FF416C" />
              <stop offset="100%" stopColor="#FF4B2B" />
            </linearGradient>
          </defs>
          <circle cx="50" cy="50" r="48" />
          <ellipse cx="50" cy="50" rx="24" ry="48" />
          <ellipse cx="50" cy="50" rx="48" ry="24" />
          <line x1="2" x2="98" y1="50" y2="50" />
          <line x1="50" x2="50" y1="2" y2="98" />
        </svg>
      </div>
      <h2 className="text-[49px] leading-[1.1] tracking-tight text-foreground relative z-10 max-w-[1000px] font-light">
        As AI agents multiply across your organization, brand consistency fractures. Lumio is the singular source of truth that keeps every output on-strategy.
      </h2>
    </section>
  );
});
