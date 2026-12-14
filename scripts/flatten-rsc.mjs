// Next 16 (output: "export" + trailingSlash) пише дані сегментів як
//   services/__next.services/__PAGE__.txt
// а клієнт при prefetch запитує
//   services/__next.services.__PAGE__.txt
// Кладемо поряд «плоскі» копії, щоб prefetch не отримував 404.
import { readdirSync, statSync, copyFileSync, existsSync } from "node:fs";
import { join, relative, sep } from "node:path";

const OUT = "out";
let n = 0;

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) {
      if (name.startsWith("__next.")) flatten(p, dir);
      else walk(p);
    }
  }
}

function flatten(segDir, parent) {
  const stack = [segDir];
  while (stack.length) {
    const d = stack.pop();
    for (const name of readdirSync(d)) {
      const p = join(d, name);
      if (statSync(p).isDirectory()) stack.push(p);
      else if (name.endsWith(".txt")) {
        const flat = relative(parent, p).split(sep).join(".");
        const target = join(parent, flat);
        if (!existsSync(target)) {
          copyFileSync(p, target);
          n++;
        }
      }
    }
  }
}

walk(OUT);
console.log(`flatten-rsc: ${n} files`);
