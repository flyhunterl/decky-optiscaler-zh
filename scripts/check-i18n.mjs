import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

// Run after upstream merges: node scripts/check-i18n.mjs
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = file => ts.createSourceFile(file, fs.readFileSync(file, "utf8"), ts.ScriptTarget.Latest, true);
const walk = (node, visit) => { visit(node); ts.forEachChild(node, child => walk(child, visit)); };
const location = (node, source) => `${path.relative(root, source.fileName)}:${source.getLineAndCharacterOfPosition(node.getStart(source)).line + 1}`;
const placeholders = text => [...new Set([...text.matchAll(/\{(\w+)\}/g)].map(match => match[1]))].sort();
const errors = [], candidates = [], dynamic = [];
const dictionary = new Map();
const dictionarySource = read(path.join(root, "src/i18n/zh.ts"));
walk(dictionarySource, node => {
  if (!ts.isPropertyAssignment(node) || !ts.isStringLiteral(node.name) || !ts.isStringLiteral(node.initializer)) return;
  const key = node.name.text, value = node.initializer.text, at = location(node, dictionarySource);
  if (dictionary.has(key)) errors.push(`${at}: duplicate key ${JSON.stringify(key)}`);
  dictionary.set(key, value);
  if (JSON.stringify(placeholders(key)) !== JSON.stringify(placeholders(value))) errors.push(`${at}: translation placeholders differ: ${key}`);
});
const files = [];
const collect = directory => {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) collect(file);
    else if (/\.tsx?$/.test(file) && !/\.test\.|\.d\.ts$/.test(file) && entry.name !== "generatedSchema.ts") files.push(file);
  }
};
collect(path.join(root, "src"));
const isTranslation = node => ts.isCallExpression(node) && ts.isIdentifier(node.expression) && node.expression.text === "t";
const containsTranslation = node => { let found = false; walk(node, child => { if (isTranslation(child)) found = true; }); return found; };
const comparisons = new Set([ts.SyntaxKind.EqualsEqualsToken, ts.SyntaxKind.EqualsEqualsEqualsToken, ts.SyntaxKind.ExclamationEqualsToken, ts.SyntaxKind.ExclamationEqualsEqualsToken]);
const uiProperties = new Set(["label", "description", "title", "placeholder", "strTitle", "strOKButtonText", "strCancelButtonText", "onOKActionDescription"]);
const technicalText = text => !/[A-Za-z]/.test(text) || /^(?:Decky OptiScaler|OptiScaler|OptiPatcher|REFramework|Steam Deck|Proton|FSR.*|DLSS.*|XeSS.*|XeFG|OptiFG.*|FidelityFX|FFX|GPU|Wine\/Proton|fps|FPS|KB ·|LoadAsiPlugins|FGType|WINEDLLOVERRIDES|[\w.-]+\.(?:dll|asi|ini|log|exe)|[\w.-]+\/|7z|7zz|7za|7zr|bsdtar)$/.test(text);
let calls = 0;
for (const file of files) {
  if (file.includes(`${path.sep}i18n${path.sep}`) || path.basename(file) === "i18n.ts") continue;
  const source = read(file);
  for (const diagnostic of source.parseDiagnostics) errors.push(`${path.relative(root, file)}: ${ts.flattenDiagnosticMessageText(diagnostic.messageText, " ")}`);
  walk(source, node => {
    const at = location(node, source);
    if (isTranslation(node)) {
      calls++;
      const key = node.arguments[0];
      if (!key || !ts.isStringLiteralLike(key)) {
        if (key && ts.isTemplateExpression(key)) errors.push(`${at}: use {name} placeholders instead of a dynamic template key`);
        else dynamic.push(`${at}: ${node.getText(source)}`);
        return;
      }
      if (!dictionary.has(key.text)) errors.push(`${at}: missing translation: ${JSON.stringify(key.text)}`);
      if (key.text.includes("${")) errors.push(`${at}: literal template interpolation in key`);
      const vars = node.arguments[1];
      const supplied = vars && ts.isObjectLiteralExpression(vars) ? vars.properties.map(property => property.name?.text) : vars && ts.isArrayLiteralExpression(vars) ? vars.elements.map((_, index) => String(index)) : [];
      for (const variable of placeholders(key.text)) if (!supplied.includes(variable)) errors.push(`${at}: missing variable {${variable}}`);
    }
    if (ts.isBinaryExpression(node) && comparisons.has(node.operatorToken.kind) && (containsTranslation(node.left) || containsTranslation(node.right))) errors.push(`${at}: translation used in a logic comparison`);
    if (ts.isPropertyAssignment(node) && node.name.getText(source) === "data" && containsTranslation(node.initializer)) errors.push(`${at}: translation used as an enum data value`);
    if (ts.isJsxText(node) && !technicalText(node.text.replace(/\s+/g, " ").trim())) candidates.push(`${at}: ${node.text.replace(/\s+/g, " ").trim()}`);
    if (ts.isJsxAttribute(node) && uiProperties.has(node.name.getText(source)) && node.initializer && ts.isStringLiteral(node.initializer) && !technicalText(node.initializer.text)) candidates.push(`${at}: ${node.initializer.text}`);
  });
}
console.log(`Dictionary: ${dictionary.size} keys; t(): ${calls} calls; dynamic presentation lookups: ${dynamic.length}.`);
console.log(`Untranslated UI candidates (review technical identifiers before translating): ${candidates.length}`);
for (const item of candidates) console.log(`REVIEW ${item}`);
if (process.argv.includes("--dynamic")) for (const item of dynamic) console.log(`DYNAMIC ${item}`);
for (const error of errors) console.error(`ERROR ${error}`);
console.log(errors.length ? `FAIL: ${errors.length} i18n errors.` : "PASS: keys, placeholders, enum data and comparisons.");
process.exitCode = errors.length ? 1 : 0;
