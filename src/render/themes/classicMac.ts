import { esc } from "../kit";
import { shade, tint } from "./color";
import { makePalette } from "./common";
import type { Theme } from "./types";

export const classicMac: Theme = {
  id: "classic-mac",
  fontFamily: "'Chicago','Geneva','Charcoal','Tahoma',Verdana,sans-serif",
  embedFont: false,
  textScale: 1.06,
  boldScale: 1.1,
  heading: { weight: 700, spacing: 0 },
  radius: {
    card: 0, project: 0, inner: 0, tile: 0, streak: 0, cell: 0,
    chip: 0, social: 0, button: 0, row: 0, bar: 0, icon: 0, avatar: 0,
  },
  line: { hairline: 1.5, strong: 2, cell: 1.5 },
  badge: "square",
  dot: "square",
  iconShape: "square",
  avatarShape: "square",
  socialShape: "square",
  cardPad: 4,
  avatar: (p) => ({
    halo: { fill: "url(#macDither)" },
    frame: { fill: p.surface, stroke: p.onSurface, strokeWidth: 2 },
    inner: p.surface,
    icon: p.onSurface,
    spin: false,
  }),
  palette: (seed, _scheme, dark) => {
    const primary = dark ? tint(seed, 0.32) : shade(seed, 0.18);
    const inkColor = dark ? "#FFFFFF" : "#000000";
    const paper = dark ? "#000000" : "#FFFFFF";
    return makePalette({
      surface: paper,
      surfaceContainerLowest: paper,
      surfaceContainerLow: paper,
      surfaceContainer: paper,
      surfaceContainerHigh: dark ? "#141414" : "#F2F2F2",
      surfaceContainerHighest: paper,
      onSurface: inkColor,
      onSurfaceVariant: dark ? "#C8C8C8" : "#3C3C3C",
      outline: inkColor,
      outlineVariant: inkColor,
      primary,
      primaryContainer: inkColor,
      onPrimaryContainer: paper,
      secondary: dark ? "#C8C8C8" : "#000000",
      secondaryContainer: dark ? "#4A4A4A" : "#C0C0C0",
      onSecondaryContainer: inkColor,
      tertiary: dark ? "#FFFFFF" : "#000000",
      tertiaryContainer: dark ? "#1F1F1F" : "#E8E8E8",
      onTertiaryContainer: inkColor,
      error: dark ? "#FF8A80" : "#B3261E",
    });
  },
  card: (p) => ({ fill: p.surface, rx: 0, stroke: p.onSurface, strokeWidth: 2 }),
  project: (p) => ({ fill: p.surface, rx: 0, stroke: p.onSurface, strokeWidth: 2, shadow: { dx: 2, dy: 2, color: p.onSurface } }),
  inner: (p) => ({ fill: p.surface, rx: 0, stroke: p.onSurface, strokeWidth: 1.5 }),
  tile: (p) => ({ fill: p.surface, rx: 0, stroke: p.onSurface, strokeWidth: 1.5 }),
  subtle: (p) => ({ fill: p.surfaceContainerHigh, rx: 0, stroke: p.onSurface, strokeWidth: 1.5 }),
  row: (p) => ({ fill: p.surface, rx: 0, stroke: p.onSurface, strokeWidth: 2 }),
  rowFill: (p) => p.surface,
  chip: (p, _dark, variant) => {
    if (variant === "filled") return { fill: p.onSurface, fg: p.surface, rx: 0 };
    if (variant === "tertiary") return { fill: p.surfaceContainerHigh, fg: p.onSurface, rx: 0, stroke: p.onSurface, strokeWidth: 1.5 };
    return { fill: p.surface, fg: p.onSurface, rx: 0, stroke: p.onSurface, strokeWidth: 1.5 };
  },
  defs: (p) =>
    `<pattern id="macDither" width="4" height="4" patternUnits="userSpaceOnUse">` +
    `<rect width="4" height="4" fill="${p.surface}"/>` +
    `<rect width="2" height="2" fill="${p.onSurface}"/>` +
    `<rect x="2" y="2" width="2" height="2" fill="${p.onSurface}"/>` +
    `</pattern>` +
    `<pattern id="macStripe" width="6" height="6" patternUnits="userSpaceOnUse">` +
    `<rect width="6" height="6" fill="${p.surface}"/>` +
    `<rect width="6" height="3" fill="${p.onSurface}"/>` +
    `</pattern>`,
  hero: (p, _dark, login) => {
    const label = (login || "profile").slice(0, 24);
    return (
      `<rect x="0" y="0" width="840" height="18" fill="url(#macStripe)"/>` +
      `<rect x="300" y="2" width="240" height="14" fill="${p.surface}"/>` +
      `<text x="420" y="13" text-anchor="middle" fill="${p.onSurface}" font-size="12" font-weight="700">${esc(label)}</text>` +
      `<rect x="4" y="2" width="14" height="14" fill="${p.surface}" stroke="${p.onSurface}"/>` +
      `<rect x="7" y="5" width="8" height="8" fill="none" stroke="${p.onSurface}"/>` +
      `<rect x="822" y="2" width="14" height="14" fill="${p.surface}" stroke="${p.onSurface}"/>` +
      `<rect x="825" y="5" width="8" height="8" fill="${p.onSurface}"/>`
    );
  },
};
