import { chmodSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

try {
  const bytes = readFileSync(new URL('./line.txt', import.meta.url));

  if (bytes.subarray(0, 3).equals(Buffer.from([0xef, 0xbb, 0xbf]))) {
    throw new Error('line.txt must not have a UTF-8 BOM');
  }

  const text = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes);
  if (!text.endsWith('\n') || text.endsWith('\n\n')) {
    throw new Error('line.txt must have exactly one trailing LF');
  }

  const line = text.slice(0, -1);
  if (line.trim().length === 0) {
    throw new Error('line.txt must contain non-whitespace text');
  }
  if (/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u.test(line)) {
    throw new Error('line.txt must be one line without control or format characters');
  }
  if (Array.from(line).length > 280) {
    throw new Error('line.txt must not exceed 280 Unicode code points without its LF');
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (outputDir !== undefined) {
    if (!statSync(outputDir).isDirectory()) {
      throw new Error('MAKEFUN_OUTPUT_DIR must name an existing directory');
    }
    const outputPath = join(outputDir, 'entry.txt');
    writeFileSync(outputPath, bytes, { mode: 0o644 });
    chmodSync(outputPath, 0o644);
  }

  process.stdout.on('error', (error) => {
    console.error(`Error: ${error.message}`);
    process.exitCode = 1;
  });
  process.stdout.write(bytes);
} catch (error) {
  console.error(`Error: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
}
