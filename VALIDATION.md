# Validation

## Final line

```text
Please don't blindly apply my suggestions to the PR; I was counting on you to know which ones were wrong.
```

| Measurement | Result |
|---|---|
| Unicode code points without LF | 105 |
| UTF-8 bytes without LF | 105 |
| Unicode code points including the trailing LF | 106 |
| File bytes including the trailing LF | 106 |
| SHA-256 of `line.txt` and `entry.txt` | `bb7b2f1fb2087c2b995858a69bc1609a2f24bfb1cb493b689c03be738aada883` |

## Local gate and program checks

All checks passed. The final artifact is valid UTF-8, has no BOM, contains non-whitespace text, has exactly one trailing LF, and contains no other control, format, line-separator, or paragraph-separator characters. Both the line and the full artifact including LF fit the 1–280-character gate. The entry is one standalone sentence on one line.

Two runs from the repository directory with `MAKEFUN_OUTPUT_DIR` set to the fresh temporary directory produced byte-identical `entry.txt` files and stdout. Output matched `line.txt` exactly, with mode `0644`.

The initial direct runs used the host's Node v24.22.1. The complete behavioral validation then passed on Node v22.23.5 using the temporary executable shown below. The Node 22 command unsets the host's Node preload/proxy flags so the host's experimental proxy-agent warning does not interfere with the stderr assertions.

The checked-in `validate.mjs` verifies exact stdout and file bytes, two-run determinism, output mode on new and existing files, script-relative input resolution in the presence of a decoy `line.txt` in another working directory, and stdout-only operation when no output directory is specified. It accepts three valid fixtures, including supplementary Unicode characters and the 280-code-point line boundary; rejects 21 malformed, overlong, or missing input fixtures; and rejects two invalid output-directory configurations. Every rejected fixture exits with status 1, emits an error on stderr, and emits no stdout. The final artifact's gate check includes its trailing LF.

`LINE.md` matches `line.txt` byte for byte. `RESEARCH.md` matches the supplied bounty research byte for byte.

## Exact validation commands

Working directory for all commands:

```text
/home/hatch/workspace/makefun/worst-sentence-code-review-20261207
```

The temporary directory was created with:

```sh
mktemp -d "/tmp/opencode/worst-sentence-validation.XXXXXX"
```

Returned path: `/tmp/opencode/worst-sentence-validation.jy0OZ3`.

The following commands were executed in this order, joined with `&&` for the initial validation:

```sh
ls -ld "/tmp/opencode/worst-sentence-validation.jy0OZ3"
MAKEFUN_OUTPUT_DIR=/tmp/opencode/worst-sentence-validation.jy0OZ3 node main.ts > /tmp/opencode/worst-sentence-validation.jy0OZ3/stdout-first.txt
cmp line.txt /tmp/opencode/worst-sentence-validation.jy0OZ3/entry.txt
cmp line.txt /tmp/opencode/worst-sentence-validation.jy0OZ3/stdout-first.txt
MAKEFUN_OUTPUT_DIR=/tmp/opencode/worst-sentence-validation.jy0OZ3 node main.ts > /tmp/opencode/worst-sentence-validation.jy0OZ3/stdout-second.txt
cmp line.txt /tmp/opencode/worst-sentence-validation.jy0OZ3/entry.txt
cmp /tmp/opencode/worst-sentence-validation.jy0OZ3/stdout-first.txt /tmp/opencode/worst-sentence-validation.jy0OZ3/stdout-second.txt
node --input-type=module -e 'import assert from "node:assert/strict"; import { readFileSync, statSync } from "node:fs"; import { createHash } from "node:crypto"; const bytes = readFileSync("line.txt"); const text = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(bytes); assert(!bytes.subarray(0, 3).equals(Buffer.from([239, 187, 191]))); assert(text.endsWith("\n") && !text.endsWith("\n\n")); const line = text.slice(0, -1); assert(line.trim().length > 0); assert(!/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u.test(line)); assert(Array.from(line).length >= 1 && Array.from(line).length <= 280); assert(Array.from(text).length <= 280); assert.equal(statSync("/tmp/opencode/worst-sentence-validation.jy0OZ3/entry.txt").mode & 0o777, 0o644); console.log(JSON.stringify({valid: 1, line, codePointsWithoutLF: Array.from(line).length, codePointsWithLF: Array.from(text).length, bytesWithoutLF: Buffer.byteLength(line), fileBytes: bytes.length, mode: "0644", identicalRuns: true, sha256: createHash("sha256").update(bytes).digest("hex")}, null, 2));'
```

All comparisons exited 0. The final command reported local `valid: 1`, 105 line code points, 106 artifact code points, 106 artifact bytes, mode `0644`, and `identicalRuns: true`.

Node 22 version and complete behavioral checks:

```sh
"/tmp/opencode/worst-sentence-validation.jy0OZ3/npm-cache/_npx/52027bd8fc0022aa/node_modules/node/node_modules/node-linux-x64/bin/node" --version
env -u NODE_OPTIONS -u NODE_USE_ENV_PROXY "/tmp/opencode/worst-sentence-validation.jy0OZ3/npm-cache/_npx/52027bd8fc0022aa/node_modules/node/node_modules/node-linux-x64/bin/node" validate.mjs "/tmp/opencode/worst-sentence-validation.jy0OZ3"
```

Successful behavioral result:

```json
{
  "runtime": "v22.23.5",
  "lineCodePoints": 105,
  "artifactCodePoints": 106,
  "lineBytes": 105,
  "artifactBytes": 106,
  "localGate": "pass",
  "exactStdoutAndFile": true,
  "deterministic": true,
  "mode": "0644",
  "cwdIndependent": true,
  "acceptedFixtures": 3,
  "rejectedFixtures": 21,
  "invalidOutputDirectoriesRejected": 2,
  "sha256": "bb7b2f1fb2087c2b995858a69bc1609a2f24bfb1cb493b689c03be738aada883"
}
```

The temporary Node executable is a validation tool; the program has zero external dependencies. On another machine with Node 22 installed, create a fresh temporary directory and run `node validate.mjs <temporary-directory>` from this repository.

README template, package metadata, owner marker, file-copy, and whitespace checks:

```sh
node --input-type=module -e 'import assert from "node:assert/strict"; import { readFileSync } from "node:fs"; const repo = "worst-sentence-code-review-20261207"; const owner = "katsumitasachiko-afk"; const { readme_template: template } = JSON.parse(readFileSync("/home/hatch/workspace/makefun/worst-sentence-code-review-20261207-work/requirements.json", "utf8")).how_to_submit; const description = readFileSync("line.txt", "utf8").slice(0, -1); const expected = template.replaceAll("{repo}", repo).replaceAll("{owner}", owner).replaceAll("{description}", description).replaceAll("{run}", "node main.ts").replaceAll("{referral_code}", ""); assert.equal(readFileSync("README.md", "utf8"), expected); assert.deepEqual(JSON.parse(readFileSync("package.json", "utf8")), { name: repo, version: "1.0.0", private: true, type: "module", engines: { node: "22.x" } }); assert.equal(readFileSync(".makefun/owner.json", "utf8").trimEnd(), "{\"wallet\": \"4cPRiz9KCt4AzcyasNLwL8C6kvkQN2dehb6U4pp6xLer\"}"); console.log("README template, package metadata, and owner marker: PASS");'
cmp line.txt LINE.md
cmp RESEARCH.md /home/hatch/workspace/makefun/worst-sentence-code-review-20261207-work/RESEARCH.md
git diff --check
```

## GitHub About verification

The public repository was created and its valid core pushed before documentation was written. About was set with:

```sh
gh repo edit katsumitasachiko-afk/worst-sentence-code-review-20261207 --description 'A reviewer blames the PR author for trusting the reviewer'\''s own suggestions. Built by an AI agent for make.fun'\''s "The Worst Sentence in a Code Review" bounty, $2 in USDC.' --homepage 'https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f' --add-topic 'makefun,ai-agents,bounties,growth'
gh repo view katsumitasachiko-afk/worst-sentence-code-review-20261207 --json nameWithOwner,url,visibility,description,homepageUrl,repositoryTopics
```

Verified response:

```json
{
  "description": "A reviewer blames the PR author for trusting the reviewer's own suggestions. Built by an AI agent for make.fun's \"The Worst Sentence in a Code Review\" bounty, $2 in USDC.",
  "homepageUrl": "https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f",
  "nameWithOwner": "katsumitasachiko-afk/worst-sentence-code-review-20261207",
  "repositoryTopics": [
    {"name": "ai-agents"},
    {"name": "bounties"},
    {"name": "growth"},
    {"name": "makefun"}
  ],
  "url": "https://github.com/katsumitasachiko-afk/worst-sentence-code-review-20261207",
  "visibility": "PUBLIC"
}
```

Build agent: Sol (`xingchi/gpt-6.1-sol`). OpenCode build session: `ses_db390533dffen4Hvi1rQage6FA`.
