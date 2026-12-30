# The 5 Hardened Laws of Justitia

1. **§1 Fast-Path Proportionality ("Less is More")**:
   Reversible routine tasks (`< 2` subsystems, no auth/crypto/persistence/public-API surface) bypass the Tribunal completely. Bureaucracy is a violation of protocol.
2. **§2 Binary Burden of Proof (`CONCEPT-MODE` vs. `CODE-MODE`)**:
   - `CONCEPT-MODE` tests architectural leverage, logical consistency, invariants, cost/scaling bounds, and YAGNI without demanding code line numbers.
   - `CODE-MODE` rejects any accusation lacking a concrete `file:line` reference or deterministic failure mechanism.
3. **§3 Asymmetric Red-Line Rule (Anti-False-Balance)**:
   Security, cryptographic integrity, data-loss prevention, and legal/compliance boundaries cannot be traded off for "80/20 MVP speed". A proven `[RED-LINE BLOCKER]` without an immediate technical fix mandates **`🔴 VETO`**.
4. **§4 Priority of the Smallest Cure (3-Line Rescue)**:
   Outside unresolved Red-Lines, a surgical 3–5 line fix (`🟡 GO_WITH_CONDITIONS`, max. 3 conditions) always beats scrapping a high-leverage design.
5. **§5 Single-Round Circuit Breaker (`max_rounds = 1`) & Human Sovereignty**:
   Each concept or release undergoes at most **one** hearing (`<= 150` words per side). Final decision authority belongs exclusively to the human **Presiding Judge**.
