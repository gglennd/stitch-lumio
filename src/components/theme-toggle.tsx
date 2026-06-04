import { RiMoonLine, RiSunLine } from "@remixicon/react";

import { useTheme } from "@/components/theme-provider";
import { Toggle } from "@/components/ui/toggle";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <Toggle
      aria-label="Toggle theme"
      pressed={theme === "dark"}
      onPressedChange={toggleTheme}
      className="text-background data-[state=on]:bg-background/0 data-[state=on]:text-background hover:bg-background/10 hover:text-background"
    >
      {theme === "dark"
        ? (
            <RiMoonLine size={16} />
          )
        : (
            <RiSunLine size={16} />
          )}
    </Toggle>
  );
}
