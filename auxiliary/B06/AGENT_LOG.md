# B06 agent log

## Current claim

**PROVED:** For a fixed integral cubic \(P\), \(q\asymp n\), root height \(O(n^2)\), and any supplied length-\(n\) AP of normalized scores \(d=(P(x)-P(y))/q\) with \(q\mid x-y\), the number of non-diagonal integer endpoint pairs in that AP is \(O_{P,\epsilon}(n^{1+\epsilon})\), uniformly for \(s\le Cn^4\). Prime-power steps satisfy \(O_P(n)\).

## Impact

Every supplied AP in the requested large-step range captures at most \(n^{1+o(1)}\) of the \(n^2\) ambient endpoint pairs. The proof also removes the derivative-unit and prime-modulus restrictions for this local AP count. The positive fourth-energy consequence for one AP is \(M^\eta n^{3+o(1)}\).

## Proof mechanism

Exact depressed-cubic identity; fix signed quotient \(m=(x-y)/q\); reduce to a square congruence modulo \(D_m=36|A|s/\gcd(3m,36|A|s)\); use square-root lanes of pitch at least \(D_m^{1/2}\); intersect with the real AP window; sum the non-coprime sections by \(\sum_{r\mid s}r^{-1/2}\).

## Exponent ledger

- \(|m|\ll n\).
- Per section: \(4^{\omega(36|A|s)}(1+\sqrt{n\gcd(m,s)/|m|})\).
- Sum over sections: \(4^{\omega(36|A|s)}n(1+\sum_{r\mid s}r^{-1/2})\).
- Polynomial-height \(s\le Cn^4\): \(n^{1+o(1)}\).
- Prime-power \(s\): \(O_P(n)\).

## Obstruction / failed shortcut

The assumption \(\gcd(m,s)=1\) is false on an explicit positive-root family. Replacing the length-\(n\) AP by the whole residue class modulo \(s\) is too weak: that residue class can hold \(\asymp n\) actual chords with indices separated by \(>n\).

## Files

- auxiliary/B06/large-step-normalized-chord-ap.md
- auxiliary/B06/experiments/large_step_normalized_chord_ap_checks.py
- auxiliary/B06/checkpoints/large-step-normalized-chord-ap.md

## Next

Lift the single-AP bound to a bank with a pre-exposure menu of \(J\) APs, preserve the exact endpoint weights and signed roles, and compare \(J^3n^3\) with the live main exponent ledger. Continue with central/squarefree/prime-power refinements rather than stopping at this first theorem.


## 2026-12-02 continuation 2 — exact-score fibre, long-window bank, and valuation pitch

### 1. The length-n AP endpoint count is subsumed by exact-score fibres

For nonzero \(D\), \(h=x-y\) divides \(D=P(x)-P(y)\), and each signed divisor \(h\) leaves a quadratic in the base endpoint. Hence the exact score fibre is at most \(4\tau(|D|)\). The zero fibre is the positive-definite Eisenstein norm
\[
(3Ax+B)^2+(3Ax+B)(3Ay+B)+(3Ay+B)^2=3B^2-9AC,
\]
so its off-diagonal count is \(O_P(1)\).

Therefore any pre-supplied set of \(L\) distinct exact scores at fixed \(q\) has \(M^{o(1)}L\) endpoint pairs. In particular the length-n AP theorem's \(n^{1+o(1)}\) part does not need AP structure, step restrictions, or noncentrality. The quadratic-section proof remains useful for its epsilon-free prime-power \(O_P(n)\) bound and for AP windows longer than n.

### 2. Arbitrary-length AP extension

For an AP of L terms, the section interval has squared-width
\[
\Delta_m=12|A|s(L-1)/|m|.
\]
The uniform square-root pitch gives
\[
W(\mathcal I)\ll_P4^{\omega(36|A|s)}
\left(n+\sqrt{nL}\sum_{r\mid s}r^{-1/2}\right).
\]
Combining with exact-score fibres yields
\[
W(\mathcal I)\ll_{P,\eta}n^\eta\min\{L,n+\sqrt{nL}\}.
\]
For prime-power s, the section bound is \(O_P(n+\sqrt{nL})\); for squarefree/smooth mixtures, the arithmetic factor is subpower.

### 3. Weighted and signed pre-exposure menu

For J APs of length at most L in one named bank, and the original complex endpoint weights with modulus at most one, the positive score majorant has fourth energy
\[
E_+\ll M^\eta J^3\min\{L,n+\sqrt{nL}\Sigma_*\}^{3}.
\]
This keeps the exact endpoint weights; a signed role is a reflection of the score coordinate, and the exact mixed four-role relation is retained by Hölder. For differing menu steps use the maximum \(\Sigma_*=\max_j\sum_{r\mid s_j}r^{-1/2}\). The menu must be fixed before the counted role and other independent collision roles are integrated.

The bank labels do not bound J. One-point APs can encode every distinct score, so a small J must come from a separate structural menu-generation theorem.

### 4. Main exponent comparison

The generic B06 bound summed over \(O(P^3Q)\) banks is \(M^\eta P^3QJ^3n^3\), which is absorbed by the live \(B_4=n^{6+2\delta}/(P^5Q^4)\) only if
\[
3\log_nJ+8a+5\beta<1/2+2\delta.
\]
The main own-row/derivative-unit AP cut is stronger, with baseline condition \(3\log_nJ+5a+5\beta<1/2+2\delta\). B06 does not replace that main small-Q result.

### 5. Valuation-sensitive square-root pitch

For \(p^e\parallel D\), if \(v_p(c)\ge e\), roots lie in one class modulo \(p^{\lceil e/2\rceil}\). If \(v_p(c)=2t<e\), odd valuation gives no roots, and even valuation gives at most two classes for odd p (four for p=2) modulo \(p^{e-t}\). A unit target has full pitch \(p^e\). The exact B06 residue \(c_m\) and the refined per-section bound are recorded in the new note.

The naive coprime shortcut is false: \(m=5,s=4,b=1,j=1\) has \((m,s)=1\) and \(m\mid b+sj\), but \(m\nmid b\).

### 6. Durable files and live successor

- auxiliary/B06/notes/exact-score-fibres-and-valuation-sensitive-sections.md
- auxiliary/B06/checkpoints/exact-score-fibres-and-valuation-sensitive-sections.md
- auxiliary/B06/experiments/exact_score_fibre_valuation_pitch_checks.py

The regression checks exact score fibres, p-adic root pitches for \(p\le11,e\le5\), the coprime-lift counterexample, and exact finite AP occupancies for the pure cubic test bank. The finite search is not an asymptotic theorem.

**OPEN:** prove a power saving for a genuinely noncentral large-step sector beyond \(n^{1+o(1)}\), or construct a matching \(\gg n\) family. Keep \(b=0\), squarefree steps, and high-valuation prime-power targets separate.
