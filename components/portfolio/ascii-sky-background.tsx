"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { AsciiSky } from "@/lib/ascii-sky/react";
import type { SkyTheme } from "@/lib/ascii-sky";

/**
 * Top sky backdrop powered by ascii-sky, synced with the active light/dark theme.
 */
export const AsciiSkyBackground = React.memo(function AsciiSkyBackground() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const skyTheme: SkyTheme = resolvedTheme === "dark" ? "dark" : "light";

  return (
    <div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-0 pointer-events-none select-none overflow-hidden"
      style={{
        maskImage: "linear-gradient(to bottom, black 65%, transparent 100%)",
        WebkitMaskImage: "linear-gradient(to bottom, black 65%, transparent 100%)",
      }}
    >
      <AsciiSky theme={skyTheme} assets="/ascii-sky/" />
    </div>
  );
});
