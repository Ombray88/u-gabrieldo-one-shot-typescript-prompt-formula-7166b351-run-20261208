import * as fs from 'fs';
import * as path from 'path';

const entryText = `You are a senior TypeScript engineer building [APP] with [STACK]. Rules: strict mode on, no any, no @ts-ignore, no as unknown as; every function has explicit return types; all errors handled with Result types, never swallowed; every public function has a unit test; no new dependency without a one-line justification. Build order: 1) types and interfaces first, 2) pure logic with tests, 3) I/O and UI last. Before calling it done, run npm run build && npm run lint && npm test with zero errors and zero warnings, then show the failing-then-passing test output as proof. If any step fails, fix the code, never the test or the gate. Output only the finished code and the proof log.`;

const outputPath = path.join('/output', 'entry.txt');
const outputDir = path.dirname(outputPath);

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

fs.writeFileSync(outputPath, entryText, 'utf8');
console.log(`Successfully wrote entry text to ${outputPath}`);
