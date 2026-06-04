import { RiCheckLine, RiSparkling2Line } from "@remixicon/react";
import { memo, useCallback, useState } from "react";

const features = [
  {
    title: "Automated Brand Alignment",
    description: "Every generated asset is automatically vetted against your brand identity before it reaches a stakeholder.",
    prompt: "Write a product launch email for our new analytics dashboard using our confident, approachable brand voice.",
  },
  {
    title: "Contextual Layouts",
    description: "Layouts that adapt to the medium — social, print, digital — without losing brand coherence.",
    prompt: "Design an Instagram carousel for our sustainable packaging line — bold visuals, minimal copy.",
  },
  {
    title: "Multi-Channel Distribution",
    description: "Deploy approved creative across every platform simultaneously. One publish, everywhere.",
    prompt: "Adapt our Q4 campaign for LinkedIn, Twitter, and email while maintaining consistent messaging.",
  },
  {
    title: "Predictive Analytics",
    description: "See how your visual assets will perform before they go live. Data-driven creative decisions.",
    prompt: "Analyze which recent campaign visuals drove the highest engagement and suggest optimizations.",
  },
];

export const Studio = memo(() => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);

  const activeFeature = features[activeIndex]!;

  const handleGenerate = useCallback(() => {
    if (isGenerating)
      return;
    setIsGenerating(true);
    setGenerated(false);
    setTimeout(() => {
      setIsGenerating(false);
      setGenerated(true);
    }, 2000);
  }, [isGenerating]);

  return (
    <section id="studio" className="py-[120px] px-10 max-w-[1728px] mx-auto bg-background scroll-mt-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[100px] items-center">
        <div className="flex flex-col justify-center h-full max-w-lg order-2 lg:order-1">
          <h3 className="text-[32px] leading-[1.2] font-bold tracking-tight text-foreground mb-12">
            Generate, align, and distribute
            <br />
            in one workflow.
          </h3>
          <div className="relative pl-8 border-l-[3px] border-line flex flex-col gap-10">
            <div
              className="absolute left-[-3px] w-[3px] bg-gradient-to-b from-[#FF416C] to-[#FF4B2B] transition-all duration-500 ease-out"
              style={{
                top: `calc(${activeIndex} * 25%)`,
                height: "25%",
              }}
            />
            {features.map((feature, index) => (
              <button
                key={feature.title}
                type="button"
                onClick={() => {
                  setActiveIndex(index);
                  setGenerated(false);
                }}
                className={`text-left transition-all duration-300 cursor-pointer ${
                  index === activeIndex ? "" : "opacity-60 hover:opacity-100"
                }`}
              >
                <h4 className="text-xl font-bold mb-2 text-foreground">{feature.title}</h4>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-tr from-[#E0EAFC] to-[#CFDEF3] rounded-[40px] p-8 h-[700px] flex items-center justify-center relative overflow-hidden border border-line/30 shadow-inner order-1 lg:order-2">
          <div className="w-full max-w-lg bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/50">
            <div className="flex items-center gap-3 mb-6">
              <div className="size-6 rounded-full border border-foreground flex items-center justify-center shrink-0">
                <span className="text-foreground font-bold text-[10px] leading-none">L</span>
              </div>
              <span className="text-xs font-bold text-muted-foreground">LUMIO STUDIO</span>
            </div>
            <div className="bg-white/60 backdrop-blur-md rounded-xl p-4 mb-6 border border-white/50 shadow-sm min-h-[80px] transition-all duration-300">
              {isGenerating
                ? (
                    <div className="flex items-center gap-3">
                      <span className="size-2 rounded-full bg-[#FF416C] animate-pulse" />
                      <span className="size-2 rounded-full bg-[#FF4B2B] animate-pulse" style={{ animationDelay: "0.2s" }} />
                      <span className="size-2 rounded-full bg-[#FF416C] animate-pulse" style={{ animationDelay: "0.4s" }} />
                      <span className="text-sm text-muted-foreground ml-2">Generating on-brand asset...</span>
                    </div>
                  )
                : generated
                  ? (
                      <div className="flex items-start gap-3">
                        <div className="size-5 rounded-full bg-green-500 flex items-center justify-center shrink-0 mt-0.5">
                          <RiCheckLine className="text-white size-3" />
                        </div>
                        <div>
                          <p className="text-sm text-foreground font-medium mb-1">Asset ready</p>
                          <p className="text-xs text-muted-foreground">
                            Your on-brand
                            {" "}
                            {activeFeature.title.toLowerCase()}
                            {" "}
                            asset has been created and is ready for review.
                          </p>
                        </div>
                      </div>
                    )
                  : (
                      <p className="text-sm text-foreground leading-relaxed">
                        {activeFeature.prompt}
                      </p>
                    )}
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleGenerate}
                disabled={isGenerating}
                className={`size-8 rounded-full flex items-center justify-center shadow-md transition-all duration-300 ${
                  isGenerating
                    ? "bg-gradient-to-r from-[#FF416C]/50 to-[#FF4B2B]/50 cursor-not-allowed scale-90"
                    : "bg-gradient-to-r from-[#FF416C] to-[#FF4B2B] hover:scale-110 hover:shadow-lg cursor-pointer"
                }`}
              >
                <RiSparkling2Line className={`text-white size-4 transition-transform duration-300 ${isGenerating ? "animate-spin" : ""}`} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
