"use client";

/**
 * WebHosting.coop chrome for the panel, rendered only when the active
 * Hestia theme is "webhostingcoop" (see lib/panel.ts WHC_THEME and
 * apps/panel/DESIGN.md). The whc-theme package owns the preset state:
 * ThemeProvider applies the chosen preset's --whc-* variables to :root
 * (which webhostingcoop.css consumes with brand fallbacks) and
 * ThemeChooser persists the pick — a Domain=.webhosting.coop cookie on
 * WHC hosts, localStorage elsewhere — so dark presets work panel-wide
 * and follow the user across WHC sites.
 *
 * tokens.css/components.css are imported here rather than in the root
 * layout: Next bundles imported CSS per route import-graph, so the
 * files ship with the panel either way, but they only define --whc-*
 * variables and .whc-* classes — nothing another theme consumes, so
 * default/dark/flat/vestia render unchanged.
 */
import "@webhostingcoop/whc-theme/tokens.css";
import "@webhostingcoop/whc-theme/components.css";
import { ThemeChooser, ThemeProvider } from "@webhostingcoop/whc-theme/react";
import type { ReactNode } from "react";

export function WhcProvider({ children }: { children: ReactNode }) {
	return <ThemeProvider>{children}</ThemeProvider>;
}

/** Preset picker for the top bar (and the login card). */
export function WhcThemeChooser({ className }: { className?: string }) {
	return <ThemeChooser className={className} label="Theme" />;
}
