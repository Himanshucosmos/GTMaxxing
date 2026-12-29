import fs from "fs";
import path from "path";

const ROOT = process.cwd();
let failures = 0;

function pass(msg) {
  console.log(`PASS: ${msg}`);
}

function fail(msg) {
  console.error(`FAIL: ${msg}`);
  failures += 1;
}

function checkExists(relPath) {
  const full = path.join(ROOT, relPath);
  if (fs.existsSync(full)) {
    pass(`File exists: ${relPath}`);
  } else {
    fail(`Missing required file: ${relPath}`);
  }
}

function walkFiles(dir, exts, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, exts, out);
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      out.push(full);
    }
  }
  return out;
}

// 1. Required SEO / AEO / Cloudflare files
[
  "public/llms.txt",
  "public/llms-full.txt",
  "src/app/sitemap.ts",
  "src/app/robots.ts",
  "src/app/opengraph-image.tsx",
  "src/app/faq/page.tsx",
  "src/app/api/progress/route.ts",
  "wrangler.jsonc",
  "open-next.config.ts",
  "custom-worker.ts",
  ".agents/skills/vibe-router/SKILL.md",
  ".agents/skills/gtmaxxing-curriculum/SKILL.md",
  ".agents/skills/humanizer/SKILL.md",
  ".open-next/worker.js",
].forEach(checkExists);

// 2. Zero long hyphens & zero gtmaxxing.com domain leftovers
const sourceFiles = [
  ...walkFiles(path.join(ROOT, "src"), [".ts", ".tsx"]),
  ...walkFiles(path.join(ROOT, "public"), [".txt"]),
  path.join(ROOT, "custom-worker.ts"),
];

const ALLOWED_DASH_FILES = new Set([
  path.join(ROOT, "src/components/tools/ColdEmailLinter.tsx"),
  path.join(ROOT, "src/app/api/vault/sync/route.ts"),
]);

let dashHits = 0;
let oldDomainHits = 0;

for (const file of sourceFiles) {
  const text = fs.readFileSync(file, "utf-8");
  if (!ALLOWED_DASH_FILES.has(file) && /[—–]/.test(text)) {
    fail(`Long hyphen found in ${path.relative(ROOT, file)}`);
    dashHits += 1;
  }
  if (/gtmaxxing\.com/i.test(text)) {
    fail(`Legacy domain gtmaxxing.com found in ${path.relative(ROOT, file)}`);
    oldDomainHits += 1;
  }
}

if (dashHits === 0) pass("Zero forbidden long hyphens across src/, public/, and custom-worker.ts");
if (oldDomainHits === 0) pass("Canonical domain 100% migrated to gtmaxxing.org");

// 3. Check wrangler.jsonc has KV binding + cron trigger
const wranglerRaw = fs.readFileSync(path.join(ROOT, "wrangler.jsonc"), "utf-8");
if (wranglerRaw.includes("GTMAXXING_KV") && wranglerRaw.includes("0 9 * * 1")) {
  pass("wrangler.jsonc includes GTMAXXING_KV binding and Monday cron trigger");
} else {
  fail("wrangler.jsonc missing GTMAXXING_KV or cron trigger");
}

if (failures > 0) {
  console.error(`\nRelease check failed with ${failures} issue(s).`);
  process.exit(1);
}

console.log("\nALL RELEASE CHECKS PASSED. GTMaxxing is ready for Cloudflare Workers.");
