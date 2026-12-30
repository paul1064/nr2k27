<p align="center"><img src="./assets/hero.jpg" alt="nr2k27 Hero" width="100%" /></p>

# nr2k27 — Justitia Tribunal Curated Skill Arsenal

Konsolidiertes, forensisch geprüftes und sicherheitsgehärtetes Next-Gen-Skill-Repository, entstanden aus einem vollständigen **`/justitia-tribunal`**-Audit (`CODE-MODE`: `syzygos-anklaeger || advocatus-ermutiger` → `justitia-waage`) über **alle 29 GitHub-Repositories** von [`paul1064`](https://github.com/paul1064).

## Ergebnis auf einen Blick

| Kennzahl | Wert |
|---|---|
| Durchsuchte GitHub-Repositories | **29** (8 Repos mit Skills) |
| Gefundene `SKILL.md`-Instanzen | **36** (30 eindeutige Skill-Namen) |
| 🚀 **+2 LEVEL (Apex / Flagship)** | **9 Skills** |
| ⬆️ **+1 LEVEL (Promoted + Chirurgisch gehärtet)** | **15 Skills** |
| ❌ **RAUS (Eliminiert)** | **12 Instanzen** (6 eigenständige Skills + 6 redundante Duplikate) |
| Automatisierte Verifikation | `node scripts/verify-all.mjs` (Zero-Dep, Node >= 20) |

---

## 🚀 +2 LEVEL — Apex / Flagship Promotions (9 Skills)

| # | Skill | Quell-Repo | Kern-Hebel | Upgrade in `nr2k27` |
|---|---|---|---|---|
| 1 | [`justitia-tribunal`](skills/justitia-tribunal/SKILL.md) | `justitia-tribunal` | Echte Gewaltenteilung (`max_rounds=1`, asymmetrisches Red-Line-Veto) | `workflows/tribunal.workflow.py` sauber als DSL separiert |
| 2 | [`self-improve`](skills/self-improve/SKILL.md) | `ie-h` | SHA-256-Invarianten-Lock, Pre-Edit-Snapshot, Regressions-Rollback | Ungerade CLI-Args abgefangen + `${CLAUDE_SKILL_DIR}` |
| 3 | [`oracle-first-exploration`](skills/oracle-first-exploration/SKILL.md) | `oracle-playtest-gate` + `ie-h`-Tests | 941L Zero-Dep A*/BFS-Engine mit Sharding & Checkpoints | `ie-h/scripts/test.mjs` portiert, lokale `grid-adapter.mjs`-Referenz (0 Fremdkopplung) |
| 4 | [`goal-signal-check`](skills/goal-signal-check/SKILL.md) | `ie-h` | Deterministisches Ziel-/Gegenprobe-Gate mit `verify.mjs` + Tests | Portabler `${CLAUDE_SKILL_DIR}/scripts/verify.mjs`-Pfad |
| 5 | [`repo-xray`](skills/repo-xray/SKILL.md) | `oracle-playtest-gate` | Sub-Sekunden-Architektur-, Hotspot-, Invarianten- & SVG-Scanner | AWS/OpenAI/Stripe-Secret-Patterns + 2-MB-Guard + CLI-Guard |
| 6 | [`prompt-cache-check`](skills/prompt-cache-check/SKILL.md) | `agent-cache-guard` + `ie-h`-Tests | 416L FinOps-Linter (`request`/`diff`/`rules`/`usage`, Bedrock, 20-Block-Lookback) | `w5 >= 0`-Clamp + lokaler Pfad + portierte `test.mjs` |
| 7 | [`ableton-midi-coproducer`](skills/ableton-midi-coproducer/SKILL.md) | `ableton-release-studio` (+ Regel aus `mc-claude-ableton`) | Zero-Dep SMF0-Binär-Generator/-Verifier + Live-12-Safety | `-6.0 dBFS`-Headroom erzwungen, `safety`-CLI, `MODUS: LIVE\|AUTONOM` gerettet |
| 8 | [`frequenz-labor-builder`](skills/frequenz-labor-builder/SKILL.md) | `ableton-release-studio` | Zero-Dep 24-Bit/192-kHz-Stereo-WAV-Synth + 25%-Placebo-Planer | `validatePreset()`-Pflichtgate vor `render` + harter `-3 dBFS`-Ceiling-Clamp |
| 9 | [`x-heavy-ranker`](skills/x-heavy-ranker/SKILL.md) | `creator-growth-mcp` | 441L Zero-Dep X-SEO-/Ranking-Auditor mit hartem Exit-Gate | UTF-8-Mojibake (`â‚¬` → `€`) behoben + direkte Web-Intent-URL |

---

## ⬆️ +1 LEVEL — Promoted & Chirurgisch Gehärtet (15 Skills)

| # | Skill | Quell-Repo | Justitia-Upgrade / Geschlossene Red-Line |
|---|---|---|---|
| 10 | [`si-algo`](skills/si-algo/SKILL.md) | `oracle-playtest-gate` | **[RED-LINE FIX]** Strikte `ALLOWED_ADAPTER_BINS`-Allowlist statt umgehbarer Regex-Blacklist |
| 11 | [`evolve-it`](skills/evolve-it/SKILL.md) | `ie-h` | `fileURLToPath` (Windows-Fix) + dynamisches `skillRoot` (`skills/` & `.claude/skills/`) |
| 12 | [`workflow-skill-creator`](skills/workflow-skill-creator/SKILL.md) | `ie-h` | `${CLAUDE_SKILL_DIR}`, toten `scripts/si.mjs`-Verweis entkoppelt, `fileURLToPath` |
| 13 | [`scale-it`](skills/scale-it/SKILL.md) | `ie-h` | `${CLAUDE_SKILL_DIR}/scripts/measure.mjs` (skriptloses Duplikat eliminiert) |
| 14 | [`blind-playtest-audit`](skills/blind-playtest-audit/SKILL.md) | `oracle-playtest-gate` | Rekursiver HTML-Directory-Walk mit `SKIP`-Set |
| 15 | [`brier-calibration-loop`](skills/brier-calibration-loop/SKILL.md) | `oracle-playtest-gate` | `[0,1]`-Bounds, fehlendes `max_loss` hart gesperrt, JSONL-`try/catch` |
| 16 | [`variant-arena`](skills/variant-arena/SKILL.md) | `oracle-playtest-gate` | Regex-`try/catch`, `--shell`-Opt-in statt stillem `shell: true`, `--timeout`-Flag |
| 17 | [`magic-patch-packager`](skills/magic-patch-packager/SKILL.md) | `oracle-playtest-gate` | **[RED-LINE FIX]** `SECRET_RE` um PEM/AWS/OpenAI/Stripe erweitert + Scan auf Diff & Report vor Schreibzugriff |
| 18 | [`permission-allowlist`](skills/permission-allowlist/SKILL.md) | `agent-cache-guard` | **[RED-LINE FIX]** `find`/`node --test` aus `SAFE_BASH` entfernt, `--output`/`-o`/`--ext-diff` gesperrt, `ppal-read-` entfernt |
| 19 | [`lockdown-audit-chain`](skills/lockdown-audit-chain/SKILL.md) | `agent-cache-guard` | **[RED-LINE FIX]** `npm test`/`node --test` im Lockdown gesperrt, Backslash-Quote-Bug behoben, atomarer Ledger-Write |
| 20 | [`unified-memory-sync`](skills/unified-memory-sync/SKILL.md) | `agent-cache-guard` | **[RED-LINE FIX]** ZIP-Bomb-Schutz (`maxOutputLength`), `zip-entry-oversized`-Finding, `.pem\|.key\|.ini\|.cfg` gescannt |
| 21 | [`tekno-werkbank`](skills/tekno-werkbank/SKILL.md) | `ableton-release-studio` | Lokaler `scripts/tekno-blueprint.mjs`-Pfad + `totalBars >= 232`-Guard gegen negatives Outro |
| 22 | [`shop-csv-analyst`](skills/shop-csv-analyst/SKILL.md) | `creator-growth-mcp` | **[RED-LINE FIX]** UTF-8-BOM gestrippt (war `SyntaxError`), `iban\|vat\|tax\|paypal` in `PII_COLUMNS`, CSV-Formula-Guard |
| 23 | [`creator-launchpad`](skills/creator-launchpad/SKILL.md) | `creator-growth-mcp` | `--fee-pct`/`--fee-fixed`-Flags, Crash-Guard bei leerem `includes`, CSV-Formula-Guard |
| 24 | [`razz`](skills/razz/SKILL.md) | `agent-workflow-skills` | Einheitliches Abschluss-Vokabular (`braucht Angaben` / `schon erledigt`), Duplikat bereinigt |

---

## ❌ RAUS — Eliminierte Skills & Duplikate (12 Instanzen)

Siehe vollständige Begründung in [`graveyard/ELIMINATED.md`](graveyard/ELIMINATED.md):
- **6 komplett eliminierte Skills:** `fuse`, `sandbox-self-heal`, `soundcloud-release-packager`, `mc-claude-ableton`, `sovereign-world-forge`, `triad-world-conductor`
- **6 bereinigte Duplikat-Instanzen:** `scale-it` (`agent-workflow-skills`), `oracle-first-exploration` (`ie-h` Standalone + `agent-workflow-skills`), `goal-signal-check` (`agent-workflow-skills`), `prompt-cache-check` (`ie-h`), `razz` (`.agents/skills/razz`)

---

## Verifikation & Berichte

- **Vollständige Justitia-Tribunal-Protokolle (alle 5 Kohorten):** [`TRIBUNAL-REPORT.md`](TRIBUNAL-REPORT.md)
- **Eliminierte Skills & Gründe:** [`graveyard/ELIMINATED.md`](graveyard/ELIMINATED.md)
- **Maschinenlesbares Gesamt-Inventar:** [`inventory.json`](inventory.json)
- **Alle Tests & Red-Line-Regressionen ausführen:**
  ```bash
  node scripts/verify-all.mjs
  ```
