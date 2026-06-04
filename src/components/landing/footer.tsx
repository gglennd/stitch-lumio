import { RiGlobalLine, RiLinksLine, RiShareLine } from "@remixicon/react";
import { memo } from "react";

const footerSections = [
  {
    title: "Product",
    links: ["Platform", "Intelligence", "Studio", "Integrations"],
  },
  {
    title: "Company",
    links: ["About Us", "Careers", "Newsroom", "Contact"],
  },
  {
    title: "Resources",
    links: ["Blog", "Documentation", "Community", "Support"],
  },
];

const currentYear = new Date().getFullYear();

export const Footer = memo(() => {
  return (
    <footer className="bg-foreground text-background pt-32 pb-16 px-10 rounded-t-[64px] relative z-20">
      <div className="max-w-[1728px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-32 mb-32">
          <div className="flex flex-col gap-8">
            <div className="size-10 rounded-full border border-background/20 flex items-center justify-center shrink-0">
              <span className="text-background font-bold text-lg leading-none">L</span>
            </div>
            <p className="text-sm text-background/50 max-w-xs">
              The operating system for modern creative teams. Ship on-brand work, faster.
            </p>
            <div className="flex gap-4">
              <a className="size-10 rounded-full border border-background/10 flex items-center justify-center hover:bg-background/10 transition-colors" href="#">
                <RiShareLine className="text-background/60 size-5" />
              </a>
              <a className="size-10 rounded-full border border-background/10 flex items-center justify-center hover:bg-background/10 transition-colors" href="#">
                <RiGlobalLine className="text-background/60 size-5" />
              </a>
              <a className="size-10 rounded-full border border-background/10 flex items-center justify-center hover:bg-background/10 transition-colors" href="#">
                <RiLinksLine className="text-background/60 size-5" />
              </a>
            </div>
          </div>
          {footerSections.map(section => (
            <div key={section.title}>
              <h4 className="text-background mb-6 uppercase tracking-widest text-[10px] font-semibold">{section.title}</h4>
              <ul className="flex flex-col gap-4">
                {section.links.map(link => (
                  <li key={link}>
                    <a className="text-sm text-background/60 hover:text-background transition-colors" href="#">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="pt-8 border-t border-background/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[11px] text-background/40 font-semibold">
            {"\u00A9"}
            {" "}
            {currentYear}
            {" "}
            Lumio Inc. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a className="text-[11px] text-background/40 hover:text-background transition-colors font-semibold" href="#">Privacy Policy</a>
            <a className="text-[11px] text-background/40 hover:text-background transition-colors font-semibold" href="#">Terms of Service</a>
            <a className="text-[11px] text-background/40 hover:text-background transition-colors font-semibold" href="#">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
});
