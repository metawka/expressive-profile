import { ink, mix, shade, tint } from "./color";
import { makePalette } from "./common";
import type { Theme } from "./types";

export const blueprint: Theme = {
  id: "blueprint",
  fontFamily: "'IBM Plex Mono','JetBrains Mono','Cascadia Mono',Consolas,monospace",
  embedFont: false,
  mono: true,
  heading: { weight: 700, spacing: 2, uppercase: true },
  radius: {
    card: 0, project: 0, inner: 0, tile: 0, streak: 0, cell: 0,
    chip: 0, social: 0, button: 0, row: 0, bar: 0, icon: 0, avatar: 0,
  },
  line: { hairline: 1, strong: 1.5, cell: 1 },
  badge: "square",
  dot: "square",
  iconShape: "square",
  avatarShape: "square",
  socialShape: "square",
  cardPad: 0,
  avatar: (p) => ({
    halo: { fill: p.primaryContainer },
    frame: { fill: p.surfaceContainerLow, stroke: p.primary, strokeWidth: 1.5 },
    inner: p.surfaceContainerLow,
    icon: p.primary,
    spin: false,
  }),
  palette: (seed, _scheme, dark) => {
    const primary = dark ? mix(tint(seed, 0.22), "#6FD0FF", 0.8) : mix(shade(seed, 0.12), "#0B5C8F", 0.82);
    const primaryContainer = dark ? mix(primary, "#000000", 0.62) : tint(primary, 0.78);
    return makePalette({
      surface: dark ? "#061A2B" : "#F2F7FC",
      surfaceContainerLowest: dark ? "#041320" : "#FFFFFF",
      surfaceContainerLow: dark ? "#0A2338" : "#EAF2F9",
      surfaceContainer: dark ? "#0C2A42" : "#E3EDF7",
      surfaceContainerHigh: dark ? "#10334F" : "#D8E7F4",
      surfaceContainerHighest: dark ? "#143C5C" : "#FFFFFF",
      onSurface: dark ? "#D8EEFF" : "#0A2B47",
      onSurfaceVariant: dark ? "#8FB9D9" : "#3D5F7D",
      outline: dark ? "#5FB8E8" : "#2F6E9E",
      outlineVariant: dark ? "#1E4C72" : "#A8C3D9",
      primary,
      primaryContainer,
      onPrimaryContainer: ink(primaryContainer),
      secondary: dark ? "#5FE0E8" : "#0E7C86",
      secondaryContainer: dark ? "#0E3B40" : "#D2EEF0",
      onSecondaryContainer: dark ? "#B9FCFF" : "#0E3B40",
      tertiary: dark ? "#FFC46B" : "#B26A00",
      tertiaryContainer: dark ? "#4A3410" : "#FBEBCB",
      onTertiaryContainer: dark ? "#FFE3AE" : "#4A3410",
    });
  },
  card: (p) => ({ fill: p.surfaceContainerLow, rx: 0, stroke: p.outline, strokeWidth: 1.5 }),
  project: (p) => ({ fill: p.surfaceContainer, rx: 0, stroke: p.outline, strokeWidth: 1.5 }),
  inner: (p) => ({ fill: p.surfaceContainerLowest, rx: 0, stroke: p.outlineVariant, strokeWidth: 1, dash: "6 4" }),
  tile: (p) => ({ fill: p.surfaceContainerHigh, rx: 0, stroke: p.outline, strokeWidth: 1 }),
  subtle: (p) => ({ fill: p.surfaceContainerHigh, rx: 0, stroke: p.outlineVariant, strokeWidth: 1, dash: "4 3" }),
  row: (p) => ({ fill: p.surfaceContainerLow, rx: 0, stroke: p.outline, strokeWidth: 1.5 }),
  rowFill: (p) => p.surfaceContainerLow,
  chip: (p, _dark, variant) => {
    if (variant === "filled") return { fill: p.primary, fg: p.onPrimary, rx: 0 };
    if (variant === "tertiary") return { fill: p.tertiaryContainer, fg: p.onTertiaryContainer, rx: 0, stroke: p.outlineVariant, strokeWidth: 1 };
    return { fill: p.surfaceContainerLow, fg: p.onSurface, rx: 0, stroke: p.outline, strokeWidth: 1 };
  },
  defs: (p) =>
    `<pattern id="bpGrid" width="20" height="20" patternUnits="userSpaceOnUse">` +
    `<path d="M20 0H0V20" fill="none" stroke="${p.outlineVariant}" stroke-width="1"/>` +
    `</pattern>` +
    `<pattern id="bpFine" width="5" height="5" patternUnits="userSpaceOnUse">` +
    `<path d="M5 0H0V5" fill="none" stroke="${p.outlineVariant}" stroke-width=".5" opacity=".55"/>` +
    `</pattern>`,
  hero: (p, _dark, login) => {
    const tag = (login || "profile").toUpperCase().slice(0, 20);
    return (
      `<rect x="614" y="20" width="202" height="138" fill="url(#bpFine)"/>` +
      `<rect x="614" y="20" width="202" height="138" fill="none" stroke="${p.outlineVariant}" stroke-width="1" stroke-dasharray="5 4"/>` +
      `<circle cx="715" cy="86" r="44" fill="none" stroke="${p.primary}" stroke-width="1.5"/>` +
      `<circle cx="715" cy="86" r="26" fill="none" stroke="${p.primary}" stroke-width="1" stroke-dasharray="3 3"/>` +
      `<path d="M659 86h112M715 30v112" stroke="${p.primary}" stroke-width="1"/>` +
      `<path d="M614 20h14M614 20v14M816 20h-14M816 20v14M614 158h14M614 158v-14M816 158h-14M816 158v-14" stroke="${p.primary}" stroke-width="1.5"/>` +
      `<path d="M640 140h150M640 136v8M790 136v8" stroke="${p.outline}" stroke-width="1"/>` +
      `<text x="640" y="133" fill="${p.onSurfaceVariant}" font-size="10" letter-spacing="2">${tag}</text>`
    );
  },
  backdrop: (p, _dark, w, h) =>
    `<rect x="0" y="0" width="${w}" height="${h}" fill="${p.surface}"/>` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="url(#bpGrid)"/>`,
};
