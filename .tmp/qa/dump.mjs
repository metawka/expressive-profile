import { readFileSync } from "node:fs";
const s = readFileSync(".tmp/qa/windows-95.html", "utf8");
const all = [...s.matchAll(/data:image\/svg\+xml;base64,([^"]+)/g)];
const svg = Buffer.from(all[5][1], "base64").toString();
const body = svg.slice(svg.indexOf("</style>") + 8);
console.log(body.slice(0, 1800));
