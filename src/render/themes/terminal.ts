import { esc } from "../kit";
import { ink, mix, shade, tint } from "./color";
import { makePalette } from "./common";
import type { Theme } from "./types";

export const terminal: Theme = {
  id: "terminal",
  fontFamily: "'JetBrains Mono','Cascadia Mono','SFMono-Regular',Consolas,'Courier New',monospace",
  embedFont: false,
  mono: true,
  heading: { weight: 700, spacing: 1, uppercase: true },
  radius: {
    card: 0, project: 0, inner: 0, tile: 0, streak: 0, cell: 0,
    chip: 0, social: 0, button: 0, row: 0, bar: 0, icon: 0, avatar: 0,
  },
  line: { hairline: 1, strong: 1, cell: 1 },
  badge: "square",
  dot: "square",
  iconShape: "square",
  avatarShape: "square",
  socialShape: "square",
  cardPad: 0,
  avatar: (p) => ({
    halo: { fill: p.primaryContainer },
    frame: { fill: p.surfaceContainerLow, stroke: p.primary, strokeWidth: 1 },
    inner: p.surfaceContainerLow,
    icon: p.primary,
    spin: false,
  }),
  palette: (seed, _scheme, dark) => {
    const primary = dark ? mix(tint(seed, 0.18), "#7CFFA0", 0.8) : mix(shade(seed, 0.18), "#0F5132", 0.8);
    const primaryContainer = dark ? mix(primary, "#000000", 0.72) : tint(primary, 0.84);
    return makePalette({
      surface: dark ? "#040A06" : "#F2EFE2",
      surfaceContainerLowest: dark ? "#020604" : "#FFFDF4",
      surfaceContainerLow: dark ? "#08120B" : "#F8F5EA",
      surfaceContainer: dark ? "#0A170E" : "#EDE9DA",
      surfaceContainerHigh: dark ? "#0E1F13" : "#E2DDCB",
      surfaceContainerHighest: dark ? "#14301C" : "#FFFDF4",
      onSurface: dark ? "#C4FFD2" : "#14301F",
      onSurfaceVariant: dark ? "#74C98C" : "#3F5C4A",
      outline: dark ? "#3C8C5A" : "#2C4A36",
      outlineVariant: dark ? "#1B4228" : "#B9C7B4",
      primary,
      primaryContainer,
      onPrimaryContainer: ink(primaryContainer),
      secondary: dark ? "#FFD479" : "#8A6A1F",
      secondaryContainer: dark ? "#3A2F12" : "#EFE3BC",
      onSecondaryContainer: dark ? "#FFE6A3" : "#3A2F12",
      tertiary: dark ? "#7FE8E0" : "#1F6F6A",
      tertiaryContainer: dark ? "#123A3A" : "#D8E4E0",
      onTertiaryContainer: dark ? "#B9FFF4" : "#123A3A",
    });
  },
  card: (p) => ({ fill: "url(#crtPaper)", rx: 0, stroke: p.outline, strokeWidth: 1 }),
  project: (p) => ({ fill: "url(#crtPaper)", rx: 0, stroke: p.outline, strokeWidth: 1 }),
  inner: (p) => ({ fill: "url(#crtPaper)", rx: 0, stroke: p.outlineVariant, strokeWidth: 1 }),
  tile: (p) => ({ fill: "url(#crtPaper)", rx: 0, stroke: p.outlineVariant, strokeWidth: 1 }),
  subtle: (p) => ({ fill: p.surfaceContainerHigh, rx: 0, stroke: p.outlineVariant, strokeWidth: 1 }),
  row: (p) => ({ fill: "url(#crtPaper)", rx: 0, stroke: p.outline, strokeWidth: 1 }),
  rowFill: (p) => p.surfaceContainerLow,
  chip: (p, _dark, variant) => {
    if (variant === "filled") return { fill: p.primary, fg: p.onPrimary, rx: 0 };
    if (variant === "tertiary") return { fill: p.tertiaryContainer, fg: p.onTertiaryContainer, rx: 0, stroke: p.outlineVariant, strokeWidth: 1 };
    return { fill: "none", fg: p.onSurface, rx: 0, stroke: p.outline, strokeWidth: 1 };
  },
  defs: (p, dark) =>
    `<pattern id="crtPaper" width="4" height="4" patternUnits="userSpaceOnUse">` +
    `<rect width="4" height="4" fill="${p.surfaceContainerLow}"/>` +
    `<rect width="4" height="1.5" fill="${p.onSurface}" opacity="${dark ? 0.14 : 0.05}"/>` +
    `</pattern>`,
  hero: (p, _dark, login) => {
    const user = (login || "guest").slice(0, 16);
    return (
      `<rect x="0" y="0" width="840" height="1" fill="${p.primary}" opacity=".55"/>` +
      `<text x="626" y="42" fill="${p.onSurfaceVariant}" font-size="12">${esc(user)}@github</text>` +
      `<text x="626" y="68" fill="${p.primary}" font-size="14">$ whoami</text>` +
      `<text x="626" y="90" fill="${p.onSurface}" font-size="14">${esc(user)}</text>` +
      `<rect class="blink" x="626" y="100" width="8" height="14" fill="${p.primary}"/>` +
      `<path d="M626 124h190" stroke="${p.outlineVariant}" stroke-width="1" stroke-dasharray="2 4"/>`
    );
  },
};
