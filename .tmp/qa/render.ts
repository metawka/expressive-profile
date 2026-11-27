import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import core from "../../src/render/core-icons.json";
import { defaults, render, THEME_IDS, type Icons } from "../../src/render";

const store = structuredClone(core) as Icons;
Object.assign(store.symbol, JSON.parse(readFileSync("public/symbols.json", "utf8")));
Object.assign(store.brand, JSON.parse(readFileSync("public/brands.json", "utf8")));

const c = defaults("peshk0v", "en");
c.motion = false;
c.hero.name = "";
c.hero.subtitle = "Building tiny utilities that solve real-world problems, one small tool at a time.";
c.hero.chips = [
  { icon: "location_on", label: "Paris, France" },
  { icon: "code", label: "TypeScript Â· Python" },
];

const days = Array.from({ length: 3 }, (_, w) =>
  Array.from({ length: 7 }, (_, d) => {
    const n = w * 7 + d;
    return { c: [0, 1, 2, 4, 0, 3, 1][n % 7], day: (n % 28) + 1, today: n === 9 };
  }),
);
const repos = [
  { name: "persona-gh", url: "https://github.com/peshk0v/persona-gh", text: "Multi-theme GitHub profile README generator.", fork: false, stars: 12, language: "TypeScript", topics: ["readme", "generator"] },
  { name: "Zapret-Zen", url: "https://github.com/peshk0v/Zapret-Zen", text: "Small network utility for Windows.", fork: false, stars: 34, language: "C#", topics: ["windows"] },
  { name: "dotfiles", url: "https://github.com/peshk0v/dotfiles", text: "My portable configuration.", fork: true, stars: 3, language: "PowerShell", topics: [] },
];
const data = {
  stars: 128, contributions: 842, repos: 12, followers: 34,
  languages: [["TypeScript", 60], ["Python", 25], ["CSS", 15]] as [string, number][],
  days, streak: { current: 5, longest: 21 }, pins: repos, all: repos,
};

mkdirSync(".tmp/qa", { recursive: true });
const src = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg, "utf8").toString("base64")}`;

const pick = ["hero-light", "hero-dark", "about-light", "about-dark", "stack-light", "project-persona-gh-light", "project-persona-gh-dark", "stats-light", "stats-dark", "streak-light", "social-1-light", "social-l-light", "button-1-light", "credit-light"];

for (const id of THEME_IDS) {
  const files = render({ ...c, theme: id }, data, store, null, ["light", "dark"]);
  const pieces: string[] = [];
  for (const name of pick) {
    const svg = files[`assets/${name}.svg`];
    if (!svg) continue;
    pieces.push(`<figure><figcaption>${name}</figcaption><img src="${src(svg)}" width="840"></figure>`);
  }
  writeFileSync(
    `.tmp/qa/${id}.html`,
    `<!doctype html><meta charset="utf-8"><style>
    body{margin:0;padding:20px;background:#777;font:12px system-ui;color:#fff}
    .grid{display:grid;grid-template-columns:840px 840px;gap:20px;justify-content:center}
    figure{margin:0;display:flex;flex-direction:column;gap:5px}
    img{display:block;background:#fff}
    figcaption{opacity:.9}
    </style><div class="grid">${pieces.join("")}</div>`,
  );
  console.log(id, pieces.length);
}

