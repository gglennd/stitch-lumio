import { RiMagicLine, RiRefreshLine, RiVoiceprintLine } from "@remixicon/react";
import { memo } from "react";

const base = import.meta.env.BASE_URL;

const cards = [
  {
    style: { left: "10%", top: "12%", width: "340px", height: "260px", zIndex: 5 },
    delay: 0,
    src: `${base}/visual-collage.jpg`,
    objectPosition: "25% 25%",
    overlay: (
      <div className="absolute bottom-4 left-4 right-4 bg-white/30 backdrop-blur-xl border border-white/40 rounded-2xl p-4 shadow-lg">
        <div className="flex justify-between items-center mb-2">
          <span className="text-[10px] text-foreground font-bold uppercase tracking-wider">Processing</span>
          <span className="text-[10px] text-foreground font-bold">78%</span>
        </div>
        <div className="w-full bg-black/10 rounded-full h-1.5">
          <div className="bg-foreground w-[78%] h-1.5 rounded-full" />
        </div>
      </div>
    ),
  },
  {
    style: { right: "12%", top: "15%", width: "280px", height: "320px", zIndex: 5 },
    delay: 1,
    src: `${base}/visual-collage.jpg`,
    objectPosition: "75% 25%",
    overlay: (
      <div className="absolute top-4 right-4 size-8 rounded-full bg-white/40 backdrop-blur-md border border-white/50 flex items-center justify-center shadow-sm">
        <RiMagicLine className="text-foreground size-4" />
      </div>
    ),
  },
  {
    style: { left: "6%", top: "45%", width: "260px", zIndex: 15 },
    delay: 2,
    type: "widget",
    content: (
      <>
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-semibold text-foreground">Auto-Sync</span>
          <div className="size-10 bg-foreground rounded-full relative shadow-inner cursor-pointer">
            <div className="absolute right-1 top-1 size-4 bg-background rounded-full shadow-sm" />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-full bg-gradient-to-tr from-[#FF416C] to-[#FF4B2B] flex items-center justify-center shadow-md">
            <RiRefreshLine className="text-white size-4" />
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] font-bold text-foreground">Creative Cloud</span>
            <span className="text-[12px] text-muted-foreground leading-tight">Connected</span>
          </div>
        </div>
      </>
    ),
  },
  {
    style: { right: "8%", top: "52%", width: "320px", height: "220px", zIndex: 5 },
    delay: 3,
    src: `${base}/visual-collage.jpg`,
    objectPosition: "75% 75%",
    overlay: (
      <div className="absolute top-4 left-4 bg-white/40 backdrop-blur-xl px-4 py-2 rounded-full border border-white/50 shadow-sm flex items-center gap-2">
        <div className="size-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)] animate-pulse" />
        <span className="text-[10px] font-bold text-foreground uppercase tracking-wider">Audio & Music</span>
      </div>
    ),
  },
  {
    style: { left: "15%", top: "72%", width: "380px", height: "260px", zIndex: 5 },
    delay: 4,
    src: `${base}/visual-collage.jpg`,
    objectPosition: "25% 75%",
    overlay: (
      <div className="absolute bottom-5 left-5 bg-white/40 backdrop-blur-xl px-4 py-2 rounded-full border border-white/50 shadow-sm flex items-center gap-2">
        <RiVoiceprintLine className="text-foreground size-4" />
        <span className="text-[10px] font-bold text-foreground uppercase tracking-wider">Brand Voice</span>
      </div>
    ),
  },
  {
    style: { right: "15%", top: "78%", width: "360px", height: "240px", zIndex: 5 },
    delay: 5,
    src: `${base}/visual-collage.jpg`,
    objectPosition: "50% 50%",
  },
  {
    style: { left: "45%", top: "88%", zIndex: 20 },
    delay: 6,
    type: "testimonial",
    content: (
      <>
        <div className="size-10 rounded-full bg-soft-card overflow-hidden shadow-sm border border-white/60">
          <img
            className="w-full h-full object-cover"
            alt="Alex Morgan"
            src={`${base}/testimonial-avatar.png`}
          />
        </div>
        <div className="flex flex-col pr-4">
          <span className="text-[11px] text-foreground font-bold">Alex Morgan</span>
          <span className="text-[13px] text-foreground/80 leading-tight">This is so good!!!!</span>
        </div>
      </>
    ),
  },
];

export const VisualCollage = memo(() => {
  return (
    <section className="min-h-[1400px] w-full max-w-[1728px] mx-auto relative overflow-hidden bg-background py-32">
      <div className="absolute inset-0 flex justify-center items-center text-muted-foreground pointer-events-none mt-20 z-30">
        <h2 className="text-[120px] font-bold text-foreground tracking-tighter leading-[0.9] text-center mix-blend-difference">
          Intelligence
          <br />
          that creates
        </h2>
      </div>

      {cards.map(card => (
        <div
          key={card.delay}
          className={`${
            card.type === "widget"
              ? "rounded-[28px] bg-white/20 backdrop-blur-3xl backdrop-saturate-[1.8] border border-white/50 shadow-[0_12px_40px_rgba(0,0,0,0.08)] flex flex-col p-5"
              : card.type === "testimonial"
                ? "rounded-[24px] bg-white/30 backdrop-blur-3xl backdrop-saturate-[2] flex items-center gap-4 p-3 shadow-[0_12px_40px_rgba(0,0,0,0.1)] border border-white/50"
                : "rounded-[32px] overflow-hidden bg-white/10 backdrop-blur-2xl backdrop-saturate-150 border border-white/40 shadow-2xl"
          } absolute transition-all duration-500 hover:scale-[1.03] hover:shadow-3xl`}
          style={{
            ...card.style,
            animation: `collage-float 6s ease-in-out ${card.delay * 0.15}s infinite`,
          }}
        >
          {"src" in card && card.src
            ? (
                <img
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                  alt=""
                  src={card.src}
                  style={"objectPosition" in card ? { objectPosition: card.objectPosition as string } : undefined}
                />
              )
            : null}
          {"overlay" in card ? card.overlay : null}
          {"content" in card ? card.content : null}
        </div>
      ))}
    </section>
  );
});
