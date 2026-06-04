import { memo, useState } from "react";

import { Button } from "@/components/ui/button";

const categories = ["Strategy", "Marketing", "Design", "Sales"];

const base = import.meta.env.BASE_URL;

const cases = [
  {
    title: "Campaign Briefs",
    description: "Generate comprehensive briefs that land every time — aligned with brand strategy from the first draft.",
    image: `${base}/use-cases.jpg`,
    objectPosition: "12.5% center",
  },
  {
    title: "Social Assets",
    description: "Ensure visual consistency across every channel — no more spreadsheets to track who has what.",
    image: `${base}/use-cases.jpg`,
    objectPosition: "37.5% center",
  },
  {
    title: "Sales Decks",
    description: "Empower reps with up-to-date, on-brand messaging that closes deals faster.",
    image: `${base}/use-cases.jpg`,
    objectPosition: "62.5% center",
  },
  {
    title: "Voice Guidelines",
    description: "Codify your brand\u2019s unique tone and terminology so every team member sounds like one brand.",
    image: `${base}/use-cases.jpg`,
    objectPosition: "87.5% center",
  },
];

export const UseCases = memo(() => {
  const [activeCategory, setActiveCategory] = useState("Strategy");

  return (
    <section className="py-[160px] px-10 max-w-[1728px] mx-auto flex flex-col items-center bg-background">
      <h2 className="text-[32px] leading-[1.2] font-bold tracking-tight text-center text-foreground mb-12">
        Built for every team.
      </h2>
      <div className="flex flex-wrap justify-center gap-3 mb-16">
        {categories.map(category => (
          <Button
            key={category}
            variant={activeCategory === category ? "default" : "secondary"}
            size="sm"
            className="rounded-full"
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </Button>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
        {cases.map(item => (
          <div
            key={item.title}
            className="relative h-[400px] rounded-[32px] p-8 flex flex-col justify-end group overflow-hidden shadow-sm border border-line/20"
          >
            <img
              alt={item.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              src={item.image}
              style={"objectPosition" in item ? { objectPosition: item.objectPosition as string } : undefined}
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="relative z-10">
              <h4 className="text-xl font-bold mb-2 text-white">{item.title}</h4>
              <p className="text-sm text-white/80">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
});
