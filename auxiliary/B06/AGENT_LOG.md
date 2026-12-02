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
