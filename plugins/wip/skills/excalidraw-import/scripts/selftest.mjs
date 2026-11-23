// Round-trip check: encrypt a synthetic scene in the blob layout, decode it, compare.
import zlib from 'node:zlib';
import crypto from 'node:crypto';
import assert from 'node:assert';
import { decode, obsidianBody, safeLabel } from './decode.mjs';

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

// Untrusted labels and ids must not alter the note structure.
const hostile = { type: 'excalidraw', files: {}, elements: [
  { id: 'abc^def\n## x', type: 'text', text: '```\n%%\n## Drawing\n```json\n{}' },
  { id: 'Ab3_x-9', type: 'text', text: 'Login flow' },
  { id: 'c', type: 'text', text: 'see ![[secret.md]] and [[other]] <img src=x onerror=alert(1)>\n\n# not a heading' },
] };
const note = obsidianBody(hostile);
const [pre, post] = note.split('## Text Elements');
const [textPart, drawPart] = post.split('\n%%\n## Drawing\n');
assert.ok(!/`{3}|%%|\[\[|<[a-z]/i.test(textPart), 'text section has structural tokens');
assert.ok(!/^#/m.test(textPart.replace(/^\n/, '')), 'heading marker in text section');
assert.ok(textPart.includes('Login flow ^Ab3_x-9'));
const [fenceOpen, json, fenceClose] = drawPart.split('\n');
assert.equal(fenceOpen, '```json');
assert.equal(fenceClose, '```');
assert.ok(!/`{3}|%%/.test(json));
assert.deepStrictEqual(JSON.parse(json), hostile);
console.log('ok injection');

// Each label must leave no structural token behind, however the characters are combined.
const nasty = ['%%%', '[[[x]]]', '~~~\ncode\n~~~', '![img](http://x)', 'a\n \nb', 'a\n\t\nb', 'x\t^fake', '^fake', '%%%%%'];
nasty.push(nasty.join('\n'));
for (const label of nasty) {
  const s = safeLabel(label);
  const where = JSON.stringify(label);
  assert.ok(!/%%|\[\[|`{3}|~~~|!\[|\]\(/.test(s), `structural token left in ${where}`);
  assert.ok(!s.split('\n').some((l) => /^\s*$/.test(l)), `blank line left in ${where}`);
  assert.ok(!s.split('\n').some((l) => /(^|\s)\^[A-Za-z0-9_-]+$/.test(l)), `block id left in ${where}`);
}
// Plugin-executable inline code: no bare backtick, no template or Dataview opener.
const plugin = ['`', 'a ` b', '`$= dv.pages().length`', '`= this.file.name`', '=this.file.name', '<% tp.system.clipboard() %>', '`<% tp.file.title %>`', '<%%>', '%%>'];
for (const label of plugin) {
  const s = safeLabel(label);
  const where = JSON.stringify(label);
  assert.ok(!/`(?!​)/.test(s), `bare backtick left in ${where}`);
  assert.ok(!/<%|%>|\$=/.test(s), `plugin opener left in ${where}`);
  assert.ok(!/^[ \t]*=/m.test(s), `leading = left in ${where}`);
  assert.equal(s.replace(/​/g, ''), label, `label changed beyond ZWSP in ${where}`);
}
assert.equal(safeLabel('Login flow'), 'Login flow');
console.log('ok escaping');
