#!/usr/bin/env node
// Decode an excalidraw.com share link into scene JSON.
// Usage: decode.mjs <share-url> <out-dir> [--obsidian]
//        decode.mjs --file <raw.bin> --key <base64url-key> <out-dir> [--obsidian]
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import crypto from 'node:crypto';

// Blob layout: 4-byte version, then length-prefixed chunks (4-byte BE length + bytes).
export function chunks(buf) {
  const out = [];
  let o = 4;
  while (o + 4 <= buf.length) {
    const n = buf.readUInt32BE(o);
    o += 4;
    out.push(buf.subarray(o, o + n));
    o += n;
  }
  return out;
}

// outer chunks: [encodingMeta, iv, ciphertext||tag]; plaintext is zlib-deflated inner chunks: [meta, sceneJson]
export function decode(raw, keyB64url) {
  const [, iv, ct] = chunks(raw);
  const key = Buffer.from(keyB64url, 'base64url');
  const d = crypto.createDecipheriv('aes-128-gcm', key, iv);
  d.setAuthTag(ct.subarray(ct.length - 16));
  const plain = Buffer.concat([d.update(ct.subarray(0, ct.length - 16)), d.final()]);
  const [, body] = chunks(zlib.inflateSync(plain));
  return JSON.parse(body.toString('utf8'));
}

export function obsidianBody(scene) {
  const live = scene.elements.filter((e) => !e.isDeleted);
  const texts = live.filter((e) => e.type === 'text').map((e) => `${e.text} ^${e.id}`).join('\n\n');
  return [
    '==⚠  Switch to EXCALIDRAW VIEW in the MORE OPTIONS menu of this document. ⚠==',
    '', '', '# Excalidraw Data', '', '## Text Elements', texts, '',
    '%%', '## Drawing', '```json', JSON.stringify(scene), '```', '%%', '',
  ].join('\n');
}

async function main() {
  const args = process.argv.slice(2);
  const obsidian = args.includes('--obsidian');
  const pos = args.filter((a) => !a.startsWith('--'));
  let raw, key, outDir;
  const fi = args.indexOf('--file');
  if (fi >= 0) {
    raw = fs.readFileSync(args[fi + 1]);
    key = args[args.indexOf('--key') + 1];
    outDir = pos.at(-1);
  } else {
    const m = /#json=([A-Za-z0-9_-]+),([A-Za-z0-9_-]+)/.exec(pos[0] ?? '');
    if (!m) { console.error('expected a share link containing #json=<id>,<key>'); process.exit(2); }
    const res = await fetch(`https://json.excalidraw.com/api/v2/${m[1]}`);
    if (!res.ok) { console.error(`fetch failed: HTTP ${res.status}`); process.exit(1); }
    raw = Buffer.from(await res.arrayBuffer());
    key = m[2];
    outDir = pos[1];
  }
  fs.mkdirSync(outDir, { recursive: true });
  const scene = decode(raw, key);
  fs.writeFileSync(path.join(outDir, 'scene.json'), JSON.stringify(scene));
  if (obsidian) fs.writeFileSync(path.join(outDir, 'scene.obsidian.md'), obsidianBody(scene));
  const live = scene.elements.filter((e) => !e.isDeleted);
  const counts = {};
  for (const e of live) counts[e.type] = (counts[e.type] ?? 0) + 1;
  console.log(JSON.stringify({ elements: live.length, types: counts, files: Object.keys(scene.files ?? {}).length }));
  console.log(live.filter((e) => e.type === 'text').map((e) => e.text.replace(/\n/g, ' / ')).join('\n'));
}

if (import.meta.url === `file://${process.argv[1]}`) await main();
