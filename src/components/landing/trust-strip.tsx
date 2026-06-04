import { memo } from "react";

import { Bolt } from "@/components/logos/bolt";
import { Cisco } from "@/components/logos/cisco";
import { Claude } from "@/components/logos/claude";
import { Figma } from "@/components/logos/figma";
import { Firebase } from "@/components/logos/firebase";
import Gemini from "@/components/logos/Gemini";
import { Linear } from "@/components/logos/linear";
import { Slack } from "@/components/logos/slack";
import { Spotify } from "@/components/logos/spotify";
import { Supabase } from "@/components/logos/supabase";
import { Twilio } from "@/components/logos/twilio";
import { Vercel } from "@/components/logos/vercel";
import { InfiniteSlider } from "@/components/motions/infinite-slider";

const logos = [Linear, Bolt, Twilio, Vercel, Firebase, Figma, Slack, Spotify, Cisco, Claude, Gemini, Supabase];

export const TrustStrip = memo(() => {
  return (
    <section className="py-16 max-w-[1440px] mx-auto px-6">
      <p className="text-center text-xs font-medium text-muted-foreground uppercase tracking-widest mb-10">
        Trusted by teams building modern audio experiences
      </p>
      <InfiniteSlider speed={50} gap={100}>
        {logos.map((Logo, i) => (
          <span
            key={i}
            className="size-8 text-muted-foreground/40 shrink-0"
          >
            <Logo className="size-full" />
          </span>
        ))}
      </InfiniteSlider>
    </section>
  );
});
