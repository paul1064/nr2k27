import json

MODE = str(args.get("mode", "CONCEPT")).upper()
if MODE not in ("CONCEPT", "CODE"):
    MODE = "CONCEPT"
DOSSIER = str(args.get("dossier", "")).strip()
LANGUAGE = str(args.get("language", "auto")).strip()
MODEL_TIER = str(args.get("model", "inherit")).strip() or "inherit"

if not DOSSIER:
    raise ValueError("Args['dossier'] must contain the Case Dossier (concept, plan, or code brief).")

LANG_RULE = (
    "Reply in the exact same language as the CASE DOSSIER."
    if LANGUAGE == "auto"
    else f"Reply in {LANGUAGE}."
)

PLEADING_SCHEMA = {
    "type": "object",
    "properties": {
        "summary": {"type": "string"},
        "points": {
            "type": "array",
            "maxItems": 4,
            "items": {
                "type": "object",
                "properties": {
                    "tag": {"type": "string"},
                    "claim": {"type": "string"},
                    "proof_or_leverage": {"type": "string"},
                    "minimal_fix_or_guard": {"type": "string"},
                },
                "required": ["tag", "claim", "proof_or_leverage", "minimal_fix_or_guard"],
            },
        },
    },
    "required": ["summary", "points"],
}

VERDICT_SCHEMA = {
    "type": "object",
    "properties": {
        "line1_mode_and_scope": {"type": "string"},
        "line2_recommendation": {"type": "string", "enum": ["GO", "GO_WITH_CONDITIONS", "VETO"]},
        "line3_protected_strength": {"type": "string"},
        "line4_primary_condition_or_finding": {"type": "string"},
        "line5_secondary_conditions": {"type": "string"},
        "line6_dismissed_noise": {"type": "string"},
        "line7_question_for_presiding_judge": {"type": "string"},
    },
    "required": [
        "line1_mode_and_scope",
        "line2_recommendation",
        "line3_protected_strength",
        "line4_primary_condition_or_finding",
        "line5_secondary_conditions",
        "line6_dismissed_noise",
        "line7_question_for_presiding_judge",
    ],
}

async def run_tribunal(scope):
    phase(f"1. Parallel Hearing ({MODE}-MODE: Prosecutor || Defender)")
    prosecutor_prompt = (
        f"MODE: {MODE}-MODE\nCASE DOSSIER:\n{DOSSIER}\n\n"
        f"ROLE: syzygos-anklaeger (Read-Only Prosecutor). {LANG_RULE} "
        "Surface at most 4 real failure modes, security/concurrency/data-loss risks ([RED-LINE BLOCKER]), or bloat traps. "
        "In CODE-MODE cite file:line or deterministic failure steps; in CONCEPT-MODE cite logical/cost/invariant flaws. <=150 words total, zero FUD."
    )
    defender_prompt = (
        f"MODE: {MODE}-MODE\nCASE DOSSIER:\n{DOSSIER}\n\n"
        f"ROLE: advocatus-ermutiger (Read-Only Builder-Defender). {LANG_RULE} "
        "Defend core architectural leverage, velocity, and 'Less is more' simplicity; propose 3-line surgical rescues over heavy rewrites. "
        "TABOO: Never excuse proven security/crypto/data-loss blockers as 80/20 trade-offs—provide a minimal technical fix instead. Max 4 points, <=150 words."
    )

    prosecution, defense = await parallel(
        [
            ("Prosecutor (syzygos-anklaeger)", prosecutor_prompt),
            ("Defender (advocatus-ermutiger)", defender_prompt),
        ],
        lambda item: agent(
            item[1],
            schema=PLEADING_SCHEMA,
            role=item[0],
            model=MODEL_TIER,
        ),
    )

    phase("2. Justitia Scale (7-Line Judge Verdict Dossier)")
    justitia_prompt = (
        f"MODE: {MODE}-MODE\nCASE DOSSIER:\n{DOSSIER}\n\n"
        f"PROSECUTION:\n{json.dumps(prosecution, ensure_ascii=False)}\n\n"
        f"DEFENSE:\n{json.dumps(defense, ensure_ascii=False)}\n\n"
        f"ROLE: justitia-waage (Impartial Scale, Read-Only). {LANG_RULE} "
        "Apply §1 Evidence, §2 Less-is-More (3-line fix beats rewrite), and §3 Asymmetric Red-Line Veto (unresolved Security/Crypto/Data-Loss => VETO). "
        "Strike overstated noise from both sides and emit the exact 7-Line Judge Verdict Dossier for the human Presiding Judge."
    )
    verdict = await agent(
        justitia_prompt,
        schema=VERDICT_SCHEMA,
        role="Justitia (Impartial Scale)",
        model=MODEL_TIER,
    )

    out = {
        "mode": MODE,
        "prosecution": prosecution,
        "defense": defense,
        "justitia_dossier": verdict,
        "tokens": tokens_used(scope),
    }
    print(json.dumps(out, ensure_ascii=False, indent=2))
    return out

await with_budget(run_tribunal, max_tokens=200_000, max_agents=4, max_seconds=150)
