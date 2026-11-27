import { esc, surface } from "../kit";
import { ink, mix, shade, tint } from "./color";
import { makePalette } from "./common";
import type { BevelSpec, Theme } from "./types";

const FACE_LIGHT = "#C0C0C0";
const FACE_DARK = "#3A3A3A";

function raised(dark: boolean): BevelSpec {
  return {
    layers: [
      { light: dark ? "#7C7C7C" : "#FFFFFF", dark: "#000000", width: 1 },
      { light: dark ? "#4C4C4C" : "#DFDFDF", dark: dark ? "#101010" : "#808080", width: 1 },
    ],
  };
}

function windowBevel(dark: boolean): BevelSpec {
  return {
    layers: [
      { light: dark ? "#707070" : "#DFDFDF", dark: "#000000", width: 1 },
      { light: dark ? "#565656" : "#FFFFFF", dark: dark ? "#141414" : "#808080", width: 1 },
    ],
  };
}

function sunken(dark: boolean): BevelSpec {
  return {
    inset: true,
    layers: [
      { light: dark ? "#4A4A4A" : "#FFFFFF", dark: dark ? "#141414" : "#808080", width: 1 },
      { light: dark ? "#383838" : "#DFDFDF", dark: "#000000", width: 1 },
    ],
  };
}

export const windows95: Theme = {
  id: "windows-95",
  fontFamily: "'MS Sans Serif','Tahoma',Geneva,Verdana,sans-serif",
  embedFont: false,
  textScale: 1.06,
  boldScale: 1.08,
  heading: { weight: 700, spacing: 0 },
  radius: {
    card: 0, project: 0, inner: 0, tile: 0, streak: 0, cell: 0,
    chip: 0, social: 0, button: 0, row: 0, bar: 0, icon: 0, avatar: 0,
  },
  line: { hairline: 2, strong: 2, cell: 2 },
  badge: "square",
  dot: "square",
  iconShape: "square",
  avatarShape: "square",
  socialShape: "square",
  cardPad: 0,
  avatar: (p, dark) => ({
    halo: { fill: p.primary },
    frame: { fill: dark ? FACE_DARK : FACE_LIGHT, stroke: "#000000", strokeWidth: 2 },
    inner: p.surfaceContainerLow,
    icon: p.onSurface,
    spin: false,
  }),
  palette: (seed, _scheme, dark) => {
    const primary = dark ? tint(seed, 0.2) : shade(seed, 0.28);
    const primaryContainer = dark ? mix(primary, "#000040", 0.62) : mix(primary, "#000080", 0.68);
    return makePalette({
      surface: dark ? "#173A3A" : "#008080",
      surfaceContainerLowest: dark ? "#101010" : "#FFFFFF",
      surfaceContainerLow: dark ? "#2B2B2B" : FACE_LIGHT,
      surfaceContainer: dark ? "#2B2B2B" : FACE_LIGHT,
      surfaceContainerHigh: dark ? "#3A3A3A" : "#D4D0C8",
      surfaceContainerHighest: dark ? "#141414" : "#FFFFFF",
      onSurface: dark ? "#F2F2F2" : "#000000",
      onSurfaceVariant: dark ? "#BDBDBD" : "#404040",
      outline: dark ? "#000000" : "#000000",
      outlineVariant: dark ? "#5A5A5A" : "#808080",
      primary,
      primaryContainer,
      onPrimaryContainer: ink(primaryContainer),
      secondary: dark ? "#2E9E9E" : "#008080",
      secondaryContainer: dark ? "#1F6F6F" : "#008080",
      onSecondaryContainer: dark ? "#D8FFFF" : "#FFFFFF",
      tertiary: dark ? "#C9C96A" : "#808000",
      tertiaryContainer: dark ? "#55552A" : "#FFFFCC",
      onTertiaryContainer: dark ? "#FFF7C2" : "#000000",
    });
  },
  card: (p, dark) => ({ fill: p.surfaceContainerLow, rx: 0, bevel: windowBevel(dark) }),
  project: (p, dark) => ({ fill: p.surfaceContainer, rx: 0, bevel: windowBevel(dark) }),
  inner: (p, dark) => ({ fill: p.surfaceContainerLowest, rx: 0, bevel: sunken(dark) }),
  tile: (p, dark) => ({ fill: p.surfaceContainerLow, rx: 0, bevel: raised(dark) }),
  subtle: (p, dark) => ({ fill: p.surfaceContainerHigh, rx: 0, bevel: raised(dark) }),
  row: (p, dark) => ({ fill: p.surfaceContainerLow, rx: 0, bevel: windowBevel(dark) }),
  rowFill: (p) => p.surfaceContainerLow,
  chip: (p, dark, variant) => {
    const bevel = raised(dark);
    if (variant === "filled") return { fill: p.primary, fg: p.onPrimary, rx: 0, bevel };
    if (variant === "tertiary") return { fill: p.tertiaryContainer, fg: p.onTertiaryContainer, rx: 0, bevel };
    return { fill: p.surfaceContainerLow, fg: p.onSurface, rx: 0, bevel };
  },
  defs: (p) =>
    `<linearGradient id="winTitle" x1="0" y1="0" x2="1" y2="0">` +
    `<stop offset="0" stop-color="${p.primaryContainer}"/>` +
    `<stop offset="1" stop-color="${mix(p.primaryContainer, "#FFFFFF", 0.28)}"/>` +
    `</linearGradient>`,
  hero: (p, dark, login) => {
    const face = dark ? FACE_DARK : FACE_LIGHT;
    const glyph = dark ? "#F2F2F2" : "#000000";
    const title = `${(login || "profile").slice(0, 22)}.exe`.toUpperCase();
    const btn = (x: number) => surface({ fill: face, rx: 0, bevel: raised(dark) }, x, 3, 16, 14);
    return (
      `<rect x="0" y="0" width="840" height="20" fill="url(#winTitle)"/>` +
      `<rect x="0" y="20" width="840" height="1" fill="#000000"/>` +
      `<rect x="5" y="4" width="12" height="12" fill="${face}" stroke="#000000"/>` +
      `<rect x="7" y="6" width="8" height="8" fill="${p.primary}"/>` +
      `<text x="23" y="14" fill="#FFFFFF" font-size="11" font-weight="700">${esc(title)}</text>` +
      btn(748) + btn(768) + btn(788) +
      `<path d="M752 10h8" stroke="${glyph}" stroke-width="1"/>` +
      `<rect x="772.5" y="6.5" width="7" height="7" fill="none" stroke="${glyph}" stroke-width="1"/>` +
      `<path d="M792 6l8 8M800 6l-8 8" stroke="${glyph}" stroke-width="1"/>`
    );
  },
  backdrop: (p, _dark, w, h) => `<rect x="0" y="0" width="${w}" height="${h}" fill="${p.surface}"/>`,
};
