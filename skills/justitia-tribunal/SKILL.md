---
name: justitia-tribunal
description: >-
  Run the lean Justitia Tribunal multi-agent courtroom review (parallel
  SyzygOS Prosecutor + Advocatus Builder-Defender weighed by impartial
  Justitia under human-in-the-loop Presiding Judge authority). Trigger on
  new concepts, system/product architectures, security/crypto/data-model
  designs, major release audits, or "/justitia-tribunal" / "/tribunal".
license: MIT
---

# Justitia Tribunal — Lean Adversarial Courtroom Protocol

Stress-test architectures, product concepts, and high-stakes code changes through
**separation of powers** (`Prosecutor || Defender` -> `Justitia Scale` -> **`Presiding Judge (User)`**)
without analysis paralysis or token bloat (`max_rounds = 1`).

## 1. Fast-Path Triage Gate (Before Opening Court)

- **FAST-PATH (Skip Tribunal — 0 Overhead)**: Simple Q&A, 1–2 file bugfixes, copy/CSS edits, and reversible routine tasks.
- **OPEN TRIBUNAL (`max_rounds = 1`)**:
  - **`CONCEPT-MODE`**: New product/service architectures, tech-stack selections, or multi-module plans (evaluate logic, invariants, cost/scale, and YAGNI — no `file:line` required).
  - **`CODE-MODE`**: Pre-release, security, cryptography, concurrency, or data-model audits on concrete files (`file:line` or deterministic failure sequence required).

## 2. Courtroom Roles (3 Core Read-Only Subagents + Optional 4th Witness)

1. **`syzygos-anklaeger` (Prosecutor)** — *Phase 1 (Parallel)*. Surfaces up to 4 real failure modes, timebombs, or bloat traps (`<= 150` words). Tags non-negotiable security/crypto/data-loss breaks as `[RED-LINE BLOCKER]`.
2. **`advocatus-ermutiger` (Builder-Defender)** — *Phase 1 (Parallel)*. Protects core leverage, velocity, and 80/20 simplicity; proposes **3-line surgical rescues** over heavy rewrites (`<= 150` words). Forbidden from excusing proven `[RED-LINE BLOCKER]` issues without a technical fix.
3. *(Optional)* **`forensik-zeuge` (Forensic Witness)** — *Summoned ONLY when #1 and #2 contradict each other on a concrete file/line fact* (`<= 60` words).
4. **`justitia-waage` (Impartial Scale)** — *Phase 2*. Weighs #1 and #2 against `references/laws-of-justitia.md`, strips rhetoric from both sides, and emits the **7-Line Judge Verdict Dossier** (`GO` | `GO_WITH_CONDITIONS` | `VETO`).
5. **`Presiding Judge` (The User — Final Decision Authority)**:
   - Deliver Justitia's 7-Line Dossier in the user's language and await the Judge's gavel (`GO`, `Apply conditions`, or `OVERRULE`).
   - **Hard Veto Gate & Circuit Breaker**: Never auto-bypass a **`VETO`** — always escalate to the user. Never run a second full Tribunal on the post-condition revision (`max_rounds = 1`); verify fulfilled conditions in a single sentence.

## 3. Execution Options

- **Option A — Native Parallel Subagents (Recommended)**:
  1. Prepare one compact **Case Dossier** (`<= 400` words: mode, goal, constraints, key files/diff) so subagents do not redundantly scan the entire workspace.
  2. Call `invoke_subagent` **in parallel in the same turn** for `syzygos-anklaeger` and `advocatus-ermutiger` (defaults to `model: inherit` so security/crypto audits retain full Frontier reasoning; pass `Model: "flash"` only for rapid early-stage concept brainstorms).
  3. If they contradict on a concrete file line, call `forensik-zeuge`; otherwise pass the Case Dossier + both pleadings to `justitia-waage`.
  4. Present the **7-Line Judge Verdict Dossier** to the user.
- **Option B — Budgeted Python Workflow (`run_workflow`)**:
  Execute `workflows/tribunal.workflow.py` via `run_workflow` with `Args: {"mode": "CONCEPT" | "CODE", "dossier": "...", "language": "en" | "de"}` (enforces `with_budget(max_tokens=200_000, max_agents=4, max_seconds=150)`).
