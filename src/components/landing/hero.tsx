import { memo } from "react";

import { TextEffect } from "@/components/motions/text-effect";

const HERO_IMAGE = `${import.meta.env.BASE_URL}/hero-bg.jpg`;

export const Hero = memo(() => {
  return (
    <section className="pt-[240px] px-10 max-w-[1728px] mx-auto flex flex-col items-center text-center relative bg-background pb-[200px]">
      <TextEffect
        as="h1"
        preset="fade-in-blur"
        per="word"
        className="text-[72px] md:text-[82px] leading-[1.05] font-semibold tracking-tighter max-w-4xl mb-8 text-foreground"
      >
        Every output, on-brand, instantly
      </TextEffect>
      <div className="w-full max-w-[1492px] bg-panel-bg overflow-hidden shadow-2xl relative z-10 rounded-[40px] h-[800px]">
        <img
          alt=""
          className="w-full h-full object-cover"
          src={HERO_IMAGE}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
      </div>
    </section>
  );
});
