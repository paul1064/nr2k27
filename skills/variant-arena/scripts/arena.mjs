#!/usr/bin/env node
// Variant-Arena — deterministic interleaved A/B benchmark gated by hard exit-code + stdout regex signals.
import { spawnSync } from "node:child_process";
import { performance } from "node:perf_hooks";
import path from "node:path";
import { fileURLToPath } from "node:url";

export function tokenizeCommand(cmd) {
  const tokens = [];
  let cur = "";
  let quote = null;
  for (let i = 0; i < cmd.length; i++) {
    const ch = cmd[i];
    if (quote) {
      if (ch === "\\" && i + 1 < cmd.length && cmd[i + 1] === quote) {
        cur += cmd[++i];
      } else if (ch === quote) {
        quote = null;
      } else {
        cur += ch;
      }
    } else if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (/\s/.test(ch)) {
      if (cur) {
        tokens.push(cur);
        cur = "";
      }
    } else {
      cur += ch;
    }
  }
  if (cur) tokens.push(cur);
  return tokens;
}

export function runArena({ candidates, rounds = 3, stdoutRegex = null, timeoutMs = 30000, allowShell = false }) {
  if (!Array.isArray(candidates) || candidates.length < 2 || rounds < 1) {
    throw new Error("Mindestens 2 Kandidaten und rounds >= 1 erforderlich");
  }
  let re = null;
  if (stdoutRegex) {
    try { re = new RegExp(stdoutRegex, "m"); }
    catch (err) { throw new Error(`Ungültiges --stdout-Regex: ${err.message}`); }
  }
  const state = candidates.map((c) => ({
    name: c.name,
    cmd: c.cmd,
    args: c.args ?? null,
    passed: true,
    reason: "",
    samplesMs: [],
  }));

  const execOnce = (c) => {
    const t0 = performance.now();
    let r;
    if (Array.isArray(c.args)) {
      r = spawnSync(c.cmd, c.args, { encoding: "utf8", timeout: timeoutMs, maxBuffer: 32 << 20 });
    } else if (!/[|&;<>`$()]/.test(c.cmd)) {
      const parts = tokenizeCommand(c.cmd);
      r = spawnSync(parts[0], parts.slice(1), { encoding: "utf8", timeout: timeoutMs, maxBuffer: 32 << 20 });
    } else if (allowShell) {
      r = spawnSync(c.cmd, { shell: true, encoding: "utf8", timeout: timeoutMs, maxBuffer: 32 << 20 });
    } else {
      return { ok: false, ms: 0, reason: "Shell-Metazeichen blockiert (nutze explizit --shell)" };
    }
    const ms = performance.now() - t0;
    const out = (r.stdout || "") + (r.stderr || "");
    if (r.error) return { ok: false, ms, reason: r.error.message };
    if (r.status !== 0) return { ok: false, ms, reason: `Exit ${r.status}` };
    if (re && !re.test(out)) return { ok: false, ms, reason: `Signal /${stdoutRegex}/ fehlt` };
    return { ok: true, ms, reason: "" };
  };

  for (let round = -1; round < rounds; round++) {
    for (const s of state) {
      if (!s.passed) continue;
      const r = execOnce(s);
      if (!r.ok) {
        s.passed = false;
        s.reason = r.reason;
        continue;
      }
      if (round >= 0) s.samplesMs.push(r.ms);
    }
  }

  const results = state.map((s) => {
    const sorted = [...s.samplesMs].sort((a, b) => a - b);
    const medianMs = sorted.length ? sorted[Math.floor(sorted.length / 2)] : null;
    const meanMs = sorted.length ? sorted.reduce((a, b) => a + b, 0) / sorted.length : null;
    return {
      name: s.name,
      passed: s.passed,
      reason: s.reason,
      rounds: sorted.length,
      median_ms: medianMs !== null ? +medianMs.toFixed(2) : null,
      mean_ms: meanMs !== null ? +meanMs.toFixed(2) : null,
    };
  });

  const valid = results.filter((r) => r.passed).sort((a, b) => a.median_ms - b.median_ms);
  return { winner: valid[0]?.name ?? null, results };
}

export function runArenaCli(rawArgv = process.argv.slice(2)) {
  const argv = [...rawArgv];
  if (argv.includes("--help") || argv.includes("-h")) {
    console.log('Usage: arena.mjs --candidate a="cmd1" --candidate b="cmd2" [--rounds N] [--stdout RE] [--json]');
    return 0;
  }
  const candidates = [];
  let rounds = 3;
  let stdoutRegex = null;
  let timeoutMs = 30000;
  let allowShell = false;
  let asJson = false;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--candidate") {
      const raw = argv[++i] ?? "";
      const eq = raw.indexOf("=");
      if (eq <= 0) {
        console.error('Format: --candidate name="befehl"');
        return 2;
      }
      candidates.push({ name: raw.slice(0, eq), cmd: raw.slice(eq + 1) });
    } else if (argv[i] === "--rounds") rounds = +argv[++i];
    else if (argv[i] === "--stdout") stdoutRegex = argv[++i];
    else if (argv[i] === "--timeout") timeoutMs = +argv[++i];
    else if (argv[i] === "--shell") allowShell = true;
    else if (argv[i] === "--json") asJson = true;
    else {
      console.error(`Unbekannte Option: ${argv[i]}`);
      return 2;
    }
  }
  if (candidates.length < 2 || !(rounds >= 1)) {
    console.error('Nutzung: arena.mjs --candidate a="cmd1" --candidate b="cmd2" [--rounds N] [--stdout RE] [--json]');
    return 2;
  }
  let res;
  try { res = runArena({ candidates, rounds, stdoutRegex, timeoutMs, allowShell }); }
  catch (err) { console.error(err.message); return 2; }
  if (asJson) console.log(JSON.stringify(res, null, 2));
  else {
    for (const r of res.results) {
      console.log(
        `${r.passed ? "✓" : "✗"} ${r.name.padEnd(18)} ${
          r.passed ? `median=${r.median_ms}ms  mean=${r.mean_ms}ms` : `AUSGESCHIEDEN (${r.reason})`
        }`
      );
    }
    console.log(res.winner ? `GEWINNER: ${res.winner}` : "KEIN GEWINNER: alle Varianten ausgeschieden.");
  }
  return res.winner ? 0 : 1;
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  process.exit(runArenaCli());
}
