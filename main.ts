import * as fs from 'node:fs';
import * as path from 'node:path';

function getEntryText(): string {
  return 'You are a senior TypeScript engineer building [APP] with [STACK]. Rules: strict mode on, no any, no @ts-ignore, no as unknown as; every function has explicit return types; all errors handled with Result types, never swallowed; every public function has a unit test; no new dependency without a one-line justification. Build order: 1) types and interfaces first, 2) pure logic with tests, 3) I/O and UI last. Before calling it done, run npm run build && npm run lint && npm test with zero errors and zero warnings, then show the failing-then-passing test output as proof. If any step fails, fix the code, never the test or the gate. Output only the finished code and the proof log.';
}

function ensureOutputDir(dirPath: string): void {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function writeEntryFile(outputPath: string, content: string): void {
  ensureOutputDir(path.dirname(outputPath));
  fs.writeFileSync(outputPath, content, 'utf8');
}

function main(): void {
  const outputPath = path.join('/output', 'entry.txt');
  const text = getEntryText();
  writeEntryFile(outputPath, text);
  console.log(`Refactored main.ts successfully wrote ${text.length} characters to ${outputPath}`);
}

main();
