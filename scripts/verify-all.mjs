#!/usr/bin/env node
// nr2k27 Zero-Dependency Verification & Regression Suite
// Verifies frontmatter, syntax, zero-BOM, secret hygiene, all bundled test.mjs suites,
// and regression tests for every Justitia Tribunal Red-Line fix.
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SKILLS_DIR = path.join(ROOT, "skills");

const SECRET_RE = /(-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|\b(?:sk-ant-[a-z0-9_-]{10,}|gh[pousr]_[A-Za-z0-9_]{20,}|AKIA[0-9A-Z]{16})\b)/i;

let passed = 0;
let failed = 0;
const ok = (msg) => { passed++; console.log(`  PASS  ${msg}`); };
const fail = (msg) => { failed++; console.error(`  FAIL  ${msg}`); };

console.log("=== 1. Skill Frontmatter, Syntax & Hygiene ===");
const skillDirs = fs.readdirSync(SKILLS_DIR).sort().filter((d) => fs.statSync(path.join(SKILLS_DIR, d)).isDirectory());
assert.equal(skillDirs.length, 24, `Expected 24 promoted skills, got ${skillDirs.length}`);

for (const name of skillDirs) {
  const dir = path.join(SKILLS_DIR, name);
  const mdPath = path.join(dir, "SKILL.md");
  if (!fs.existsSync(mdPath)) { fail(`${name}: missing SKILL.md`); continue; }
  const raw = fs.readFileSync(mdPath, "utf8");
  if (raw.startsWith("\uFEFF")) { fail(`${name}/SKILL.md: contains UTF-8 BOM`); continue; }
  if (!raw.startsWith("---") || !/^name:\s*\S+/m.test(raw) || !/^description:\s*\S+/m.test(raw)) {
    fail(`${name}/SKILL.md: invalid YAML frontmatter`);
    continue;
  }
  if (SECRET_RE.test(raw)) { fail(`${name}/SKILL.md: secret pattern detected`); continue; }
  ok(`${name}/SKILL.md valid`);

  const scriptsDir = path.join(dir, "scripts");
  if (fs.existsSync(scriptsDir)) {
    for (const fn of fs.readdirSync(scriptsDir)) {
      if (!fn.endsWith(".mjs")) continue;
      const sp = path.join(scriptsDir, fn);
      const buf = fs.readFileSync(sp);
      if (buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf) {
        fail(`${name}/scripts/${fn}: contains UTF-8 BOM`);
        continue;
      }
      const r = spawnSync(process.execPath, ["--check", sp], { encoding: "utf8" });
      if (r.status !== 0) fail(`${name}/scripts/${fn}: syntax error: ${r.stderr.trim()}`);
      else ok(`${name}/scripts/${fn} syntax OK`);
    }
  }
}

console.log("\n=== 2. Bundled Skill Test Suites ===");
for (const name of skillDirs) {
  const t = path.join(SKILLS_DIR, name, "scripts", "test.mjs");
  if (!fs.existsSync(t)) continue;
  const r = spawnSync(process.execPath, [t], { cwd: path.join(SKILLS_DIR, name), encoding: "utf8", timeout: 30000 });
  if (r.status !== 0) fail(`${name}/scripts/test.mjs exited ${r.status}: ${(r.stderr || r.stdout).slice(0, 200)}`);
  else ok(`${name}/scripts/test.mjs PASS`);
}

console.log("\n=== 3. Justitia Tribunal Red-Line Regression Tests ===");
async function runRegressions() {
  // 3a. si-algo binary allowlist blocks sh -c / node -e
  const siAlgo = await import(path.join(SKILLS_DIR, "si-algo/scripts/si-algo.mjs"));
  assert.throws(() => siAlgo.runReadOnlyAgentCmd("sh -c echo", "hi"), /Allowlist/);
  assert.throws(() => siAlgo.runReadOnlyAgentCmd("node -e 1", "hi"), /Allowlist/);
  ok("si-algo blocks non-allowlisted binaries (sh, node)");

  // 3b. permission-allowlist blocks find -exec, node --test, git log --output
  const allow = await import(path.join(SKILLS_DIR, "permission-allowlist/scripts/allowlist.mjs"));
  assert.equal(allow.classifyRule("Bash(find . -exec rm {} ;)").safe, false);
  assert.equal(allow.classifyRule("Bash(node --test evil.mjs)").safe, false);
  assert.equal(allow.classifyRule("Bash(git log --output=/tmp/pwn)").safe, false);
  assert.equal(allow.classifyRule("Bash(git status)").safe, true);
  ok("permission-allowlist blocks find, node --test, and --output");

  // 3c. lockdown-audit-chain blocks npm test / node --test in lockdown
  const lock = await import(path.join(SKILLS_DIR, "lockdown-audit-chain/scripts/lockdown-audit.mjs"));
  const rLock = lock.evaluateCommandSafety("npm test", { lockdownActive: true });
  assert.equal(rLock.allowed, false);
  const rLock2 = lock.evaluateCommandSafety("git status", { lockdownActive: true });
  assert.equal(rLock2.allowed, true);
  ok("lockdown-audit-chain blocks npm test in lockdown while allowing git status");

  // 3d. shop-csv-analyst strips IBAN/PayPal PII and guards CSV formulas
  const shop = await import(path.join(SKILLS_DIR, "shop-csv-analyst/scripts/analyze-sales.mjs"));
  const csvSample = "Product,Price,Currency,IBAN,PayPal\n=HYPERLINK(\"evil\"),19.00,EUR,AT1234567890,buyer@example.com\n";
  const res = shop.analyzeCsvText(csvSample);
  assert.ok(res.stripped_pii_columns.includes("IBAN"));
  assert.ok(res.stripped_pii_columns.includes("PayPal"));
  const kpiCsv = shop.toKpiCsv(res);
  assert.ok(kpiCsv.includes(`"'=HYPERLINK`), "Formula injection must be prefixed with apostrophe");
  ok("shop-csv-analyst BOM-free, strips IBAN/PayPal PII, and guards CSV formulas");

  // 3e. creator-launchpad handles empty includes and guards CSV formulas
  const launch = await import(path.join(SKILLS_DIR, "creator-launchpad/scripts/launchpad.mjs"));
  const up = launch.buildUpsellPlan({ products: [{ slug: "a", price: 10 }], bundles: [{ slug: "b", price: 15, includes: [] }] });
  assert.equal(up[0].worthwhile, false);
  assert.equal(up[0].upsellTrigger, null);
  const bufCsv = launch.buildBufferCsv([{ text: "=CMD()", postingTime: "2026-12-30T10:00Z" }]);
  assert.ok(bufCsv.includes("'=CMD()"));
  ok("creator-launchpad handles empty includes safely and guards CSV formulas");

  // 3f. x-heavy-ranker recognizes € entity tokens
  const seo = await import(path.join(SKILLS_DIR, "x-heavy-ranker/scripts/seo-scorer.mjs"));
  const scored = seo.scoreXPost("Zero-Dep Tool spart 500 € pro Monat bei Claude API Caching.");
  assert.ok(scored.score >= 70, `Expected solid score, got ${scored.score}`);
  ok("x-heavy-ranker recognizes € currency tokens cleanly");

  // 3g. frequenz-labor-builder blocks unsafe >16kHz render via CLI
  const fq = spawnSync(process.execPath, [
    path.join(SKILLS_DIR, "frequenz-labor-builder/scripts/frequenz-gen.mjs"),
    "render", "--carrier", "19000", "--out", "/tmp/nr2k27-should-not-exist.wav"
  ], { encoding: "utf8" });
  assert.equal(fq.status, 1, "Unsafe >16kHz frequency must be blocked with exit 1");
  ok("frequenz-labor-builder blocks unsafe >16 kHz render via validatePreset()");

  // 3h. ableton-midi-coproducer safety CLI enforces <= -6.0 dBFS
  const ab = spawnSync(process.execPath, [
    path.join(SKILLS_DIR, "ableton-midi-coproducer/scripts/midi-check.mjs"),
    "safety", "--pre-master", "-4.0"
  ], { encoding: "utf8" });
  assert.equal(ab.status, 1, "Pre-master > -6.0 dBFS must fail safety check");
  ok("ableton-midi-coproducer safety CLI enforces <= -6.0 dBFS headroom");

  // 3i. tekno-werkbank rejects totalBars < 232
  const tw = await import(path.join(SKILLS_DIR, "tekno-werkbank/scripts/tekno-blueprint.mjs"));
  const bp = tw.generateTrackPlan({ bpm: 180, bars: 180 });
  assert.ok(Array.isArray(bp.errors) && bp.errors.some((e) => e.includes("232")));
  ok("tekno-werkbank rejects totalBars < 232");

  // 3j. brier-calibration-loop rejects missing max_loss
  const br = await import(path.join(SKILLS_DIR, "brier-calibration-loop/scripts/calibrate.mjs"));
  const cal = br.evaluatePredictions([{ category: "macro", prob: 0.7, outcome: 1 }]);
  assert.ok(cal.traps.length > 0, "Missing max_loss must be trapped");
  ok("brier-calibration-loop traps records missing explicit max_loss");

  // 3k. variant-arena blocks shell metacharacters without --shell
  const va = await import(path.join(SKILLS_DIR, "variant-arena/scripts/arena.mjs"));
  const ar = va.runArena({ candidates: [{ name: "a", cmd: "echo ok; echo pwn" }, { name: "b", cmd: "echo ok" }], rounds: 1 });
  assert.equal(ar.results.find((x) => x.name === "a").passed, false);
  ok("variant-arena blocks shell metacharacters unless --shell is explicitly passed");
}

await runRegressions();
console.log(`\nSummary: passed=${passed} failed=${failed}`);
process.exit(failed ? 1 : 0);
