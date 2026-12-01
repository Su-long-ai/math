# A03 checkpoint 32 — long-gap + all current local resultant cuts is still linearly sharp

## CLAIM

PROVED obstruction.

A08's critical-height affine taxicab family lies entirely in A07's
long-cross-gap branch.  Its four cross gaps are
[
L_i(r)=pD_i+r d_i
]
with fixed nonzero (D_i), for (1le rlesqrt p), hence
[
|L_i(r)|asymp pgg n,qquad |R(r)|asymp p^4.
]

The resultant polynomial has nonzero linear coefficient
[
R(r)=p^4R_0+p^3R_1r+cdots,qquad
R_1=11868957186478563225600
e0,
]
so
[
|R(r)-R(s)|gg p^3|r-s|.
]

After removing high powers of finitely many fixed bad primes, pairwise
linear-factor determinants imply that every good prime power dividing a
resultant belongs to one unique factor.

Hence, for each fixed parameter (r):

- partners violating any reduced-resultant-ratio threshold
  (Kle p^{3-arepsilon}) number only (p^{o(1)});
- partners for which a cross gap divides the other resultant number only
  (p^{o(1)}).

A final conflict-graph thinning therefore retains
[
p^{1/2-o(1)}=n^{1-o(1)}
]
records satisfying all current A03 local resultant cleanups, while keeping
A08's critical-height, broad-defect, generic first-prime package.

## IMPACT

A07's long-gap branch cannot be closed below linear scale by adding more
local A03 gcd/quotient/resultant dispersion.

The sharp target is exactly the global superlinear-row theorem:
[
R_p(t)ll n^{1+o(1)}.
]
Any contradiction must use row-normalized common-carry / lifted-root
coupling.

## FILES

- notes/a03-long-gap-affine-resultant-obstruction.md
- experiments/a03_long_gap_affine_resultant_obstruction.py

## NEXT

Return to the lifted-root / zero-mode endpoint from checkpoint 31.
Do not spend another round strengthening local long-gap resultant cuts.
