// Round-trip check: encrypt a synthetic scene in the blob layout, decode it, compare.
import zlib from 'node:zlib';
import crypto from 'node:crypto';
import assert from 'node:assert';
import { decode, obsidianBody } from './decode.mjs';

const chunk = (b) => { const h = Buffer.alloc(4); h.writeUInt32BE(b.length); return Buffer.concat([h, b]); };
const ver = Buffer.from([0, 0, 0, 1]);
const scene = { type: 'excalidraw', elements: [{ id: 'a', type: 'text', text: 'hi\nthere' }, { id: 'b', type: 'rectangle', isDeleted: true }], files: {} };
const inner = zlib.deflateSync(Buffer.concat([ver, chunk(Buffer.from('{}')), chunk(Buffer.from(JSON.stringify(scene)))]));
const key = crypto.randomBytes(16);
const iv = crypto.randomBytes(12);
const c = crypto.createCipheriv('aes-128-gcm', key, iv);
const ct = Buffer.concat([c.update(inner), c.final(), c.getAuthTag()]);
const raw = Buffer.concat([ver, chunk(Buffer.from('{}')), chunk(iv), chunk(ct)]);
const out = decode(raw, key.toString('base64url'));
assert.deepStrictEqual(out, scene);
assert.match(obsidianBody(out), /hi\nthere \^a/);
console.log('ok');
