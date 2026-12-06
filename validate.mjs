import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import {
  chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, statSync, writeFileSync,
} from 'node:fs';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

assert(process.argv[2], 'Pass an existing temporary validation directory');
const scratch = resolve(process.argv[2]);
assert(statSync(scratch).isDirectory());
const repo = fileURLToPath(new URL('.', import.meta.url));
const root = mkdtempSync(join(scratch, 'cases-'));
const main = readFileSync(new URL('./main.ts', import.meta.url));
const bytes = readFileSync(new URL('./line.txt', import.meta.url));
const text = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes);
assert(!bytes.subarray(0, 3).equals(Buffer.from([0xef, 0xbb, 0xbf])));
assert(text.endsWith('\n') && !text.endsWith('\n\n'));
const line = text.slice(0, -1);
assert(line.trim().length > 0);
assert(!/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u.test(line));
assert(Array.from(line).length >= 1 && Array.from(line).length <= 280);
assert(Array.from(text).length <= 280, 'The actual artifact including LF must fit the gate');
assert.deepEqual(readFileSync(new URL('./LINE.md', import.meta.url)), bytes);

function run(script, outputDir, cwd = repo) {
  const env = { ...process.env };
  delete env.MAKEFUN_OUTPUT_DIR;
  if (outputDir !== undefined) env.MAKEFUN_OUTPUT_DIR = outputDir;
  const result = spawnSync(process.execPath, [script], { cwd, env, timeout: 10000 });
  assert.ifError(result.error);
  return result;
}

function success(result, expected) {
  assert.equal(result.status, 0, result.stderr.toString());
  assert.equal(result.stderr.length, 0);
  assert.deepEqual(result.stdout, expected);
}

function failure(result) {
  assert.equal(result.status, 1);
  assert.equal(result.stdout.length, 0);
  assert.match(result.stderr.toString(), /^Error: .+/);
}

const output = join(root, 'output');
mkdirSync(output);
const entry = join(output, 'entry.txt');
const mainPath = fileURLToPath(new URL('./main.ts', import.meta.url));
const first = run(mainPath, output);
success(first, bytes);
assert.deepEqual(readFileSync(entry), bytes);
assert.equal(statSync(entry).mode & 0o777, 0o644);
chmodSync(entry, 0o600);
const second = run(mainPath, output);
success(second, bytes);
assert.deepEqual(second.stdout, first.stdout);
assert.deepEqual(readFileSync(entry), bytes);
assert.equal(statSync(entry).mode & 0o777, 0o644);
writeFileSync(join(root, 'line.txt'), 'This working-directory decoy must be ignored.\n');
success(run(mainPath, undefined, root), bytes);
failure(run(mainPath, join(root, 'missing-output')));
failure(run(mainPath, join(root, 'line.txt')));

const valid = [
  ['minimum', 'x\n'],
  ['unicode', 'A reviewer says café 😀.\n'],
  ['maximum-code-points', `${'😀'.repeat(280)}\n`],
];
const invalid = [
  ['bom', Buffer.from([0xef, 0xbb, 0xbf, 0x78, 0x0a])],
  ['empty', ''],
  ['only-lf', '\n'],
  ['whitespace', ' \u00a0 \n'],
  ['missing-lf', 'x'],
  ['double-lf', 'x\n\n'],
  ['crlf', 'x\r\n'],
  ['internal-lf', 'x\ny\n'],
  ['tab', 'x\ty\n'],
  ['null', 'x\u0000y\n'],
  ['delete-control', 'x\u007fy\n'],
  ['c1-control', 'x\u0085y\n'],
  ['format', 'x\u200by\n'],
  ['bidi-format', 'x\u202ey\n'],
  ['internal-bom', 'x\ufeffy\n'],
  ['line-separator', 'x\u2028y\n'],
  ['paragraph-separator', 'x\u2029y\n'],
  ['malformed-utf8', Buffer.from([0xc3, 0x28, 0x0a])],
  ['too-many-ascii', `${'x'.repeat(281)}\n`],
  ['too-many-code-points', `${'😀'.repeat(281)}\n`],
  ['missing-file', undefined],
];

for (const [accepted, cases] of [[true, valid], [false, invalid]]) {
  for (const [name, input] of cases) {
    const dir = join(root, name);
    mkdirSync(dir);
    writeFileSync(join(dir, 'main.ts'), main);
    writeFileSync(join(dir, 'package.json'), '{"type":"module"}\n');
    if (input !== undefined) writeFileSync(join(dir, 'line.txt'), input);
    const result = run(join(dir, 'main.ts'), dir, root);
    if (accepted) {
      const expected = Buffer.from(input);
      success(result, expected);
      assert.deepEqual(readFileSync(join(dir, 'entry.txt')), expected);
    } else {
      failure(result);
      assert(!existsSync(join(dir, 'entry.txt')));
    }
  }
}

console.log(JSON.stringify({
  runtime: process.version,
  lineCodePoints: Array.from(line).length,
  artifactCodePoints: Array.from(text).length,
  lineBytes: Buffer.byteLength(line),
  artifactBytes: bytes.length,
  localGate: 'pass',
  exactStdoutAndFile: true,
  deterministic: true,
  mode: '0644',
  cwdIndependent: true,
  acceptedFixtures: valid.length,
  rejectedFixtures: invalid.length,
  invalidOutputDirectoriesRejected: 2,
  sha256: createHash('sha256').update(bytes).digest('hex'),
}, null, 2));
