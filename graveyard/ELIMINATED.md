# Graveyard — Eliminierte Skills & Bereinigte Duplikate (12 Instanzen)

Jeder Eintrag hier wurde im `CODE-MODE` durch das **Justitia Tribunal** (`syzygos-anklaeger || advocatus-ermutiger` → `justitia-waage`) geprüft und für `nr2k27` ausgesondert.

## A. 6 Komplett Eliminierte Skills

| # | Skill | Quell-Repo | Justitia-Begründung (Code-Evidenz) | Gerettete Teile |
|---|---|---|---|---|
| 1 | `fuse` | `ie-h` | ~75% funktionales Duplikat zu `evolve-it` (`fuse-audit.mjs` dupliziert Walker + Hygiene-Regex) und uneingelöstes Sicherheitsversprechen (`SKILL.md:37` behauptet `.self-improve/`-Prüfung, die in `fuse-audit.mjs:31-70` fehlt). | Abgedeckt durch `evolve-it` |
| 2 | `sandbox-self-heal` | `agent-cache-guard` | Schein-Sicherheit ohne Rettungshebel: ignoriert `.env`/`.json`/RAM im `healthy`-Flag (`health-probe.mjs:29,48`), winkt `allowed_hosts: ["*"]` durch (`:35`) und löscht bei `heal` nur 2 Endungen ohne Audit-Trail. | Secret-Scanning lebt in `unified-memory-sync` |
| 3 | `soundcloud-release-packager` | `ableton-release-studio` | ~80% Vapourware: `SKILL.md` verspricht SoundCloud-OAuth, FLAC/WAV-Header, 3000px-Cover & Camelot via nicht existierendem `./src/sc-cli.mjs`; `release-kit.mjs` hat 0% Audio-Logik und füllt Dummy-Tags `tag-N` (`:55`). | — |
| 4 | `mc-claude-ableton` | `agent-workflow-skills` | 100% Legacy-Duplikat (70 Zeilen reine Prosa, 0 Skripte), vollständig überholt von `ableton-midi-coproducer`. | 1-Zeilen-Cache-Regel `MODUS: LIVE \| AUTONOM` nach `ableton-midi-coproducer` gerettet |
| 5 | `sovereign-world-forge` | `si-algo` | `[RED-LINE BLOCKER]` Harte externe Repo-Kopplung (`scripts/test.mjs:3-4` → `../../../src/escape-oracle.mjs`, `../../../src/midi-forge.mjs`), standalone komplett kaputt & unportabel. | Kernlogik lebt in `si-algo` & `oracle-first-exploration` |
| 6 | `triad-world-conductor` | `si-algo` | Skriptlose 24-Zeilen-Hülle ohne Invarianten oder Eigenlogik, rein an `si-algo`-`npm`-Skripte (`localhost:4321`) gekoppelt. | — |

## B. 6 Bereinigte Duplikat-Instanzen (Konsolidiert in kanonische Version)

| # | Skill | Eliminierte Quelle | Kanonischer Gewinner in `nr2k27` | Grund |
|---|---|---|---|---|
| 7 | `scale-it` | `agent-workflow-skills/skills/scale-it` | `ie-h` (`skills/scale-it`) | Skriptlose Alt-Kopie ohne `measure.mjs` und ohne Tests |
| 8 | `oracle-first-exploration` | `ie-h/.claude/skills/oracle-first-exploration` | `oracle-playtest-gate` + `ie-h/scripts/test.mjs` | 451L-Vorgänger überholt durch 941L A*/BFS-Engine; `test.mjs` portiert |
| 9 | `oracle-first-exploration` | `agent-workflow-skills/skills/oracle-first-exploration` | `oracle-playtest-gate` + `ie-h/scripts/test.mjs` | Veralteter 70L-Minimal-Stub ohne A*, Sharding oder Tests |
| 10 | `goal-signal-check` | `agent-workflow-skills/skills/goal-signal-check` | `ie-h` (`skills/goal-signal-check`) | Skriptlose 30L-Prosa ohne `verify.mjs` und ohne Tests |
| 11 | `prompt-cache-check` | `ie-h/.claude/skills/prompt-cache-check` | `agent-cache-guard` + `ie-h/scripts/test.mjs` | 150L-Teilmenge der 416L-Engine; `test.mjs` portiert |
| 12 | `razz` | `agent-workflow-skills/.agents/skills/razz` | `agent-workflow-skills/skills/razz` | Byte-identisches Duplikat (`sha=762fdeec0ea9`) ohne `examples/` |
