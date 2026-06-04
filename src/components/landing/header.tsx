import { RiArrowRightLine } from "@remixicon/react";
import { memo } from "react";

import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";

const navLinks = [
  { label: "Product", href: "#brand-os" },
  { label: "Solutions", href: "#studio" },
  { label: "About", href: "#manifesto" },
  { label: "Blog", href: "#updates" },
];

export const Header = memo(() => {
  return (
    <header className="fixed top-6 left-0 right-0 z-50 flex items-center justify-center px-4 w-full pointer-events-none">
      <div className="pointer-events-auto w-full max-w-[700px] flex items-center justify-between bg-foreground/95 backdrop-blur-2xl rounded-full px-1.5 py-1 shadow-2xl shadow-black/15 border border-white/15 h-14">
        <div className="flex items-center gap-1 pl-1">
          <a
            href="#"
            className="size-[34px] rounded-full border border-background/80 flex items-center justify-center shrink-0 ml-1"
          >
            <span className="text-background font-bold text-sm leading-none">L</span>
          </a>
          <NavigationMenu>
            <NavigationMenuList className="hidden md:flex gap-0">
              {navLinks.map(link => (
                <NavigationMenuItem key={link.label}>
                  <NavigationMenuLink
                    asChild
                    className="inline-flex h-8 w-max items-center justify-center rounded-lg px-3 py-1.5 text-[11px] font-semibold text-background/70 tracking-[0.12em] uppercase transition-all outline-none hover:text-background hover:bg-background/10 focus:text-background focus:bg-background/10 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 data-active:text-background data-active:bg-background/10 data-active:hover:bg-background/10 data-active:focus:bg-background/10 data-open:text-background data-open:bg-background/10 data-popup-open:text-background data-popup-open:bg-background/10"
                  >
                    <a href={link.href}>
                      {link.label}
                    </a>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Button
            variant="default"
            size="sm"
            className="rounded-full bg-background text-foreground hover:bg-background/90 shadow-sm text-[10px] h-8 font-semibold uppercase tracking-wider mr-1 transition-all duration-300"
          >
            Book a demo
            <RiArrowRightLine data-icon="inline-end" />
          </Button>
        </div>
      </div>
    </header>
  );
});
