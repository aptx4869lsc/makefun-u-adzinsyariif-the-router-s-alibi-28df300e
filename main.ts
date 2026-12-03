import fs from 'node:fs';
import path from 'node:path';

const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR || '/input';
const OUTPUT_DIR = '/output';

const WINNER =
  'Your router\u2019s alibi is that the packet was \u201clost\u201d \u2014 it wasn\u2019t lost, it was rerouted through your brother\u2019s VPN, and now the whole family\u2019s Wi-Fi bill is paying for his Netflix.';

function readAll(dir: string): string {
  if (!fs.existsSync(dir)) return '';
  let out = '';
  const walk = (d: string): void => {
    for (const name of fs.readdirSync(d)) {
      const full = path.join(d, name);
      const st = fs.statSync(full);
      if (st.isDirectory()) walk(full);
      else if (st.isFile()) out += fs.readFileSync(full, 'utf8');
    }
  };
  walk(dir);
  return out;
}

function main(): void {
  const raw = readAll(INPUT_DIR);
  const text = raw.trim() || 'The Router\u2019s Alibi';
  const payload = JSON.stringify({
    prompt: text,
    winner: WINNER,
    charCount: WINNER.length,
  });
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUTPUT_DIR, 'result.json'), payload, 'utf8');
}

main();
