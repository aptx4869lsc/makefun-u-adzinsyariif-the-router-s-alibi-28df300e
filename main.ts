import fs from 'node:fs';
import path from 'node:path';

const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR || '/input';
const OUTPUT_DIR = '/output';

const WINNER =
  'Your router\u2019s alibi is that the packet was \u201clost\u201d \u2014 it wasn\u2019t lost, it was rerouted through your brother\u2019s VPN, and now the whole family\u2019s Wi-Fi bill is paying for his Netflix.';

function readAll(dir: string): string {
  if (!fs.existsSync(dir)) return '';
  let out = '';
  const walk = (d: string) => {
    for (const name of fs.readdirSync(d).sort()) {
      const p = path.join(d, name);
      const st = fs.statSync(p);
      if (st.isDirectory()) walk(p);
      else if (st.isFile()) out += fs.readFileSync(p, 'utf8');
    }
  };
  walk(dir);
  return out;
}

function main(): void {
  const text = readAll(INPUT_DIR);
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  const seen = new Set<string>();
  const unique: string[] = [];
  for (const l of lines) {
    if (!seen.has(l)) {
      seen.add(l);
      unique.push(l);
    }
  }

  const candidates = unique.length >= 2 ? unique : lines.length > 0 ? lines : [''];
  const pick = candidates[Math.floor(candidates.length / 2)];
  const chosen = pick.trim().length > 0 ? pick : WINNER;

  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUTPUT_DIR, 'winner.txt'), chosen, 'utf8');
}

main();
// revised in build pass 2: tightened output
