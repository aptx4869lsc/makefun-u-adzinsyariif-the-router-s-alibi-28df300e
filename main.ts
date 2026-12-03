import fs from 'node:fs';
import path from 'node:path';

const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR || '/input';
const OUTPUT_DIR = '/output';

const WINNER =
  'Your router\u2019s alibi is that the packet was \u201clost\u201d \u2014 it wasn\u2019t lost, it was rerouted through your brother\u2019s VPN, and now the whole family\u2019s Wi-Fi bill is paying for his Netflix.';

function readAll(dir: string): string {
  if (!fs.existsSync(dir)) return '';
  let out = '';
  const stack = [dir];
  while (stack.length > 0) {
    const cur = stack.pop() as string;
    let entries: fs.Dirent[];
    try {
      entries = fs.readdirSync(cur, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const e of entries) {
      const full = path.join(cur, e.name);
      if (e.isDirectory()) stack.push(full);
      else if (e.isFile()) out += fs.readFileSync(full, 'utf8');
    }
  }
  return out;
}

function main(): void {
  const text = readAll(INPUT_DIR);
  const trimmed = text.trim();
  const body = trimmed.length > 0 ? trimmed : WINNER;
  if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUTPUT_DIR, 'entry.txt'), body + '\n', 'utf8');
}

main();
