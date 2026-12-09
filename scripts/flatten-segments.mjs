// After a static export, the router prefetches segment files by flat names such as
// `__next.products.$d$slug.__PAGE__.txt`, while the export writes them as nested folders
// (`__next.products/$d$slug/__PAGE__.txt`). Static hosts have no rewrite for that, so we
// add a flat copy of every nested segment file next to it.
import { cpSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const outDir = process.argv[2] ?? "out";
let copied = 0;

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (!statSync(full).isDirectory()) continue;
    if (name.startsWith("__next.")) flatten(dir, full);
    else walk(full);
  }
}

function flatten(parent, segDir) {
  const stack = [segDir];
  while (stack.length) {
    const d = stack.pop();
    for (const name of readdirSync(d)) {
      const full = join(d, name);
      if (statSync(full).isDirectory()) stack.push(full);
      else if (name.endsWith(".txt")) {
        const flat = relative(parent, full).split(sep).join(".");
        cpSync(full, join(parent, flat));
        copied++;
      }
    }
  }
}

walk(outDir);
console.log(`flatten-segments: wrote ${copied} flat segment files in ${outDir}`);
