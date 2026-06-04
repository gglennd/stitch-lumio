import { RiArrowRightLine } from "@remixicon/react";
import { memo } from "react";

import { Button } from "@/components/ui/button";

export const CTA = memo(() => {
  return (
    <section className="py-32 md:pb-48 px-10 bg-background">
      <div className="max-w-screen-xl mx-auto flex flex-col items-center text-center">
        <div className="relative z-10 flex flex-col items-center">
          <div className="size-12 rounded-full border border-foreground/20 flex items-center justify-center mb-10">
            <span className="text-foreground font-bold text-xl leading-none">L</span>
          </div>
          <h2 className="text-[56px] md:text-[80px] font-bold text-foreground tracking-tighter leading-[1.05] mb-12 max-w-4xl">
            Ship on-brand work faster than ever
          </h2>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button className="rounded-full text-[11px] h-11 px-6 font-bold uppercase tracking-wider">
              Book a demo
              <RiArrowRightLine data-icon="inline-end" />
            </Button>
            <Button
              variant="outline"
              className="rounded-full text-[11px] h-11 px-6 font-bold uppercase tracking-wider"
            >
              See it in action
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
});
