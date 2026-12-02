# B09 agent log

## 2026-12-02 — checkpoint 1

- Read the current main conic support note and the A09 external-theorem inventory before starting.
- Audited Mohammadi–Pham–Warren, arXiv:2111.04072, Theorems 1.1–1.5, against the actual family \(C_{W,\alpha}\), \(A_p\times A_p\), \(p\asymp n^2\).
- Audited Rudnev–Wheeler, James Wheeler, arXiv:2104.10534, Theorems 1.1, 1.3 and 3.2. The fixed-\(\alpha\) family has the rotated-grid issue and only \(n\) anchors; varying \(\alpha\) destroys the common asymptotic directions.
- Recorded the exact conic determinant and the exponent ledger in checkpoint-1.md.
- Tested the hybrid diagonalization and two-anchor line pairing. The third-root incidence \(X=Y+\alpha(Z-W)\in A\) must remain present; dropping it is not an admissible lift.
- Constructed a sharp uncolored modular obstruction: for every nonconstant cubic, a sparse set of \(n\) physical roots at \(M\asymp p\asymp n^2\) can support \(\gg n^3\) four-distinct, nonzero exact-\(t\) records on nonsingular conics. The construction does not impose the first-prime label or a single fixed exact-\(t\) row; it therefore refutes only a universal uncolored modular saving, not the full main-branch claim.
- Added test_conic_regression.py. Independent local checks passed for the determinant identity, two-anchor codegrees (p=7,11,13; K=0,1), singular-conic incidence counts (same test grid), and the p=101 sparse-root example (598 additive energy, 336 four-distinct records, all 336 nonzero exact-\(t\) and nonsingular).

## Decision

Do not continue searching for a stronger *unweighted* point-conic or generic Möbius-hyperbola bound at this scale. The generic incidence target is already sharp at \(n^3\).

## Successor

Search specifically for a colored/weighted conic incidence theorem or a new lifting that simultaneously retains:
1. the exact quotient \(t/p\);
2. the first-prime row label;
3. the physical third-root incidence \(X=Y+\alpha(Z-W)\in A\).

A proposed result must be checked against the construction in checkpoint-1.md. Do not repeat generic Vinh/spectral or weighted cross-code searches already audited by A09.
