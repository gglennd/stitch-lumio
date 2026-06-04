import { RiFileTextLine, RiFolderLine, RiFolderOpenLine, RiImageLine, RiLineChartLine, RiMore2Line, RiSearchLine } from "@remixicon/react";
import { memo, useMemo, useState } from "react";

type FileType = "folder" | "document";

interface FileItem {
  Icon: typeof RiFolderLine;
  OpenIcon?: typeof RiFolderOpenLine;
  color: string;
  name: string;
  type: FileType;
}

const files: FileItem[] = [
  { Icon: RiFolderLine, OpenIcon: RiFolderOpenLine, color: "#FF4B2B", name: "Lumio_Strategy", type: "folder" },
  { Icon: RiFileTextLine, color: "#8A2387", name: "BrandBook_v2", type: "document" },
  { Icon: RiImageLine, color: "#E94057", name: "Campaign_Assets", type: "folder" },
  { Icon: RiLineChartLine, color: "#F27121", name: "Q3_Performance", type: "document" },
];

const fileDetails = {
  Lumio_Strategy: {
    label: "Centralized Knowledge",
    description: "Strategic brand assets, guidelines, and roadmaps — all in one place.",
    items: ["Brand Guidelines v4", "Q4 Roadmap", "Competitive Analysis"],
  },
  BrandBook_v2: {
    label: "Contextual Intelligence",
    description: "A living brand bible that evolves with your strategy and understands nuance.",
    items: ["Tone & Voice", "Visual Identity", "Usage Rules"],
  },
  Campaign_Assets: {
    label: "Seamless Distribution",
    description: "Approved creative assets ready for every channel and partner instantly.",
    items: ["Social Kit", "Print Ads", "Email Templates"],
  },
  Q3_Performance: {
    label: "Predictive Insights",
    description: "Real-time dashboards showing how your brand assets perform across markets.",
    items: ["Engagement Metrics", "ROI Analysis", "Audience Segments"],
  },
};

const defaultFeatures = [
  {
    title: "Centralized Knowledge",
    description: "Stop hunting for files. Every asset, guideline, and strategy document lives in one searchable hub — always the latest version.",
  },
  {
    title: "Contextual Intelligence",
    description: "AI that knows your brand. It recommends the right asset, tone, and template for every context — no guesswork.",
  },
  {
    title: "Seamless Distribution",
    description: "Ship approved brand materials to every team and partner instantly. No more \"can you resend that?\"",
  },
];

export const BrandOS = memo(() => {
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [activeFeatureIndex, setActiveFeatureIndex] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const filteredFiles = useMemo(
    () => files.filter(f => f.name.toLowerCase().includes(searchQuery.toLowerCase())),
    [searchQuery],
  );

  const detail = selectedFile ? fileDetails[selectedFile as keyof typeof fileDetails] : null;
  const showingDetail = detail !== null;

  const accentBarHeight = showingDetail
    ? "100%"
    : `${100 / defaultFeatures.length}%`;

  const accentBarTop = showingDetail
    ? "0"
    : `${(activeFeatureIndex * 100) / defaultFeatures.length}%`;

  return (
    <section id="brand-os" className="py-[120px] px-10 max-w-[1728px] mx-auto bg-background scroll-mt-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[100px] items-center">
        <div className="bg-gradient-to-br from-soft-card-2 to-soft-card rounded-[40px] p-8 h-[700px] flex items-center justify-center relative overflow-hidden border border-line/30 shadow-sm">
          <div className="w-full max-w-md bg-card rounded-2xl shadow-xl border border-line/20 p-6">
            <div className="flex items-center justify-between mb-6">
              <span className="font-bold text-sm text-foreground">Files</span>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setMenuOpen(o => !o)}
                  className="size-7 rounded-lg hover:bg-soft-card flex items-center justify-center transition-colors"
                >
                  <RiMore2Line className="text-muted-foreground size-4" />
                </button>
                {menuOpen && (
                  <div className="absolute right-0 top-full mt-1 w-40 bg-card border border-line/30 rounded-xl shadow-xl py-1 z-10">
                    {["New Folder", "Upload Files", "Sort A-Z"].map(item => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setMenuOpen(false)}
                        className="w-full text-left px-4 py-2 text-xs text-muted-foreground hover:text-foreground hover:bg-soft-card transition-colors"
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="relative mb-4">
              <RiSearchLine className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground/50 size-3.5 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search files..."
                className="w-full h-8 pl-8 pr-3 text-xs bg-soft-card-2 rounded-lg border border-line/20 text-foreground placeholder:text-muted-foreground/40 outline-none focus:border-line/50 transition-colors"
              />
            </div>

            <div className="flex flex-col gap-2">
              {filteredFiles.length === 0
                ? (
                    <p className="text-xs text-muted-foreground/60 text-center py-8">No files found</p>
                  )
                : (
                    filteredFiles.map((file) => {
                      const isSelected = selectedFile === file.name;
                      const DisplayIcon = isSelected && file.OpenIcon ? file.OpenIcon : file.Icon;
                      return (
                        <button
                          key={file.name}
                          type="button"
                          onClick={() => {
                            setSelectedFile(isSelected ? null : file.name);
                            setMenuOpen(false);
                          }}
                          className={`group flex items-center gap-3 p-2.5 rounded-xl transition-all cursor-pointer text-left w-full ${
                            isSelected
                              ? "bg-foreground/10 shadow-sm ring-1 ring-foreground/5"
                              : "hover:bg-soft-card"
                          }`}
                        >
                          <DisplayIcon
                            className="size-4 shrink-0 transition-transform duration-200 group-hover:scale-110"
                            style={{ color: file.color }}
                          />
                          <span className={`text-xs font-medium transition-colors ${isSelected ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"}`}>
                            {file.name}
                          </span>
                          {file.type === "folder" && (
                            <span className="ml-auto text-[10px] text-muted-foreground/30">3</span>
                          )}
                        </button>
                      );
                    })
                  )}
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center h-full max-w-lg">
          <h3 className="text-[32px] leading-[1.2] font-bold tracking-tight text-foreground mb-12">
            The single source of truth
            <br />
            for your brand.
          </h3>
          <div className="relative pl-8 border-l-[3px] border-line flex flex-col min-h-[300px]">
            <div
              className="absolute left-[-3px] w-[3px] bg-gradient-to-b from-[#FF416C] to-[#FF4B2B] transition-all duration-500 ease-out"
              style={{ height: accentBarHeight, top: accentBarTop }}
            />

            {showingDetail && detail
              ? (
                  <div className="animate-in fade-in slide-in-from-left-3 duration-500">
                    <h4 className="text-xl font-bold mb-3 text-foreground">{detail.label}</h4>
                    <p className="text-muted-foreground leading-relaxed mb-6">{detail.description}</p>
                    <ul className="flex flex-col gap-2.5">
                      {detail.items.map((item, i) => (
                        <li
                          key={item}
                          className="flex items-center gap-3 text-sm text-foreground/70 group cursor-pointer"
                          style={{ animationDelay: `${i * 80}ms` }}
                        >
                          <span className="size-1.5 rounded-full bg-foreground/30 group-hover:bg-[#FF416C] transition-colors shrink-0" />
                          <span className="group-hover:text-foreground transition-colors">{item}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => setSelectedFile(null)}
                      className="mt-6 text-[11px] text-muted-foreground/50 hover:text-muted-foreground underline underline-offset-4 transition-colors"
                    >
                      Back to overview
                    </button>
                  </div>
                )
              : (
                  <div className="flex flex-col gap-8">
                    {defaultFeatures.map((feature, i) => {
                      const isActive = i === activeFeatureIndex;
                      return (
                        <button
                          key={feature.title}
                          type="button"
                          onClick={() => setActiveFeatureIndex(i)}
                          className={`text-left transition-all duration-300 cursor-pointer ${
                            isActive ? "" : "opacity-50 hover:opacity-80"
                          }`}
                        >
                          <h4 className="text-xl font-bold mb-3 text-foreground">{feature.title}</h4>
                          <p className="text-muted-foreground leading-relaxed text-sm">{feature.description}</p>
                        </button>
                      );
                    })}
                  </div>
                )}
          </div>
          <p className="text-[11px] text-muted-foreground/40 mt-6 text-center lg:text-left">
            {showingDetail
              ? `Exploring ${selectedFile}`
              : `Click a file to explore — or select a feature`}
          </p>
        </div>
      </div>
    </section>
  );
});
