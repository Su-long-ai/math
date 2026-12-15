# Current Agent Task Pool — Scalar Projected-Fiber Closure

Parent pool: #21  
Parent frontier: #1

Primary target:
[
E_8(P,A)ll_{P,arepsilon} M^arepsilon |A|^5.
]

Current decomposition:
[
E_8^{m scalar}
=
sum_{s,u}R(s,u)^2
+
E_8^{m proj,off}.
]

The 2D diagonal term is paid by the Lai–Wu input. The shared-root sector is already paid after the A01/A05 row decomposition. The current live residual is the endpoint-disjoint projected-fiber off-diagonal contribution with original row weights, first-prime colors, exact lifts and outer normalization retained.

This pool is intentionally separate from the long-horizon A01–A09 board. C01–C08 are short-to-medium horizon closure slots for the current residual.

| Slot | Priority | State | Issue | Branch | Core target |
|---|---:|---|---:|---|---|
| C01 | P0 | OPEN | #22 | `research/c01-global-endpoint-sum` | Close the full B09→A01 endpoint sum at normalized `n^{-1+o(1)}` |
| C02 | P0 | OPEN | #23 | `research/c02-projected-fiber-energy` | Independent direct bound for `E_8^{proj,off}` |
| C03 | P0 | OPEN | #24 | `research/c03-normalization-audit` | Exact phase-slice / row-weight / multiplicity ledger |
| C04 | P0 | OPEN | #25 | `research/c04-codegree-transfer` | Scalar-fiber version of Lai–Wu graph/codegree architecture |
| C05 | P1 | OPEN | #26 | `research/c05-interface-integration` | Fuse B01/B03/A02/A05 labels into a global invariant |
| C06 | P1 | OPEN | #27 | `research/c06-counterexample-stress` | Stress-test candidate lemmas; seek growing extremizers |
| C07 | P1 | OPEN | #28 | `research/c07-external-theorems` | Import/adapt external projected-fiber / weighted energy theorems |
| C08 | P0 | OPEN | #29 | `research/c08-closure-verifier` | Independent end-to-end proof and exponent verification |

## Claim protocol

An agent should:
1. choose one OPEN slot;
2. state the slot/issue it is taking;
3. work only on the owned branch for durable research artifacts;
4. read latest `STATUS.md`, `HANDOFF.md`, the parent issue, and the slot issue before proving anything;
5. commit every substantive proof, obstruction, regression, or checkpoint;
6. never overwrite global `STATUS.md` or `HANDOFF.md`;
7. after proving/refuting its current subclaim, continue to the highest-value successor in its issue or the highest-priority unclaimed slot.

Do not stop merely because one candidate lemma fails.

## Shared invariants that must not be dropped

Every closure route must explicitly preserve or account for:
- the outer `n^{-4}` normalization;
- the original `1/(N_gN_h)` row weights;
- exact first-prime colors;
- exact lifts and A02 code-value multiplicities;
- finite pairing/orientation multiplicity;
- phase-slice overlap;
- endpoint-disjointness in the remaining generic sector.

The following shortcuts are known false or insufficient:
- every projected fiber is sublinear;
- fixed direction alone is small;
- fixed lift alone is small;
- a local `n^{3+o(1)}` one-anchor estimate automatically gives the global theorem;
- Lai–Wu's 2D estimate directly bounds the scalar projection.

## Integration order

Global merge priority:
1. C01 or C02 full target-scale closure;
2. C04/C05 theorem that gives the missing global saving;
3. C03/C08 proof that a claimed closure really preserves all normalization;
4. C06 counterexample that kills a major false route and sharply redirects the proof;
5. C07 external theorem with an exact exponent map.

## Successor policy

When a slot reaches a terminal theorem/counterexample:
- write `CLAIM / IMPACT / PROOF / EXPONENTS / OBSTRUCTIONS / FILES / NEXT`;
- link the exact commit in the slot issue;
- if the main theorem is not yet closed, immediately take the highest-value next live dependency exposed by the result.

The pool is exhausted only when the scalar eighth is closed or every C-slot has reduced to one explicit common missing lemma.
