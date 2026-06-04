import { memo } from "react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export const Testimonial = memo(() => {
  return (
    <section className="py-[160px] px-10 max-w-[1200px] mx-auto flex flex-col items-center text-center bg-background">
      <h2 className="text-[40px] md:text-[56px] leading-[1.1] tracking-tight text-foreground mb-16 max-w-[1000px] font-normal">
        {"\u201C"}
        Before Lumio, every campaign started with a scavenger hunt for the right assets. Now we ship in hours instead of days.
        {"\u201D"}
      </h2>
      <div className="flex items-center gap-4">
        <Avatar className="size-14">
          <AvatarImage
            src={`${import.meta.env.BASE_URL}/testimonial-avatar.png`}
            alt="Alex Morgan"
          />
          <AvatarFallback>AM</AvatarFallback>
        </Avatar>
        <div className="text-left">
          <p className="text-sm font-bold text-foreground">Alex Morgan</p>
          <p className="text-xs text-muted-foreground">VP of Brand, Northline</p>
        </div>
      </div>
    </section>
  );
});
