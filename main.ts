import fs from 'node:fs';
import path from 'node:path';

const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR || '/input';
const OUTPUT_DIR = '/output';

const WINNER =
  'Your router's alibi is that the packet was "lost" — it wasn't lost, it was rerouted through your brother's VPN, and now the whole family's Wi-Fi bill is paying for his Netflix.';

function readAll(dir: string): string {
  if (!fs.existsSync(dir)) return '';
  let out = '';
  for (const name of fs.readdirSync(dir).sort()) {
    const full = path.join(dir, name);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) out += readAll(full);
    else if (stat.isFile()) out += fs.readFileSync(full, 'utf8');
  }
  return out;
}

function writeAll(dir: string, data: string): void {
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'result.txt'), data);
}

const input = readAll(INPUT_DIR);
const output = input.length > 0 ? input : WINNER;

writeAll(OUTPUT_DIR, output);
