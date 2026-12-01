# A05 — interval score residues show the fixed-chord many-slope fan is itself sharp

**Status.** Finite physical negative control / obstruction refinement.  This is
not an asymptotic proof.  It shows that the latest fixed-chord fan should not
be treated as a terminal contradiction.

Take a prime
[
pequiv2pmod3
]
near (n^2).  Cubing is a permutation of (mathbf F_p).  Choose one actual
root
[
x_rin[1,p-1]
]
with
[
x_r^3equiv rpmod p,
qquad
1le rle n.
]
Then
[
A={x_1,ldots,x_n}
]
has critical height
[
M<pasymp n^2,
]
and its score residues are the interval
[
P(A)mod p={1,ldots,n}.
]

Thus the score-row graph is as additively structured as possible:
for residue difference (d) there are exactly (n-|d|) directed residue
pairs before orientation conventions.

The exact integer cubic scores are still the genuine values (x_r^3);
we do **not** replace them by their residues.

## 1. Audited quantities

For each nonzero score row (g), let (N_g) be its chord count and
(C_g(t)) its exact nonzero carry count.  Define
[
R_p(t)=#{g:C_g(t)>0},
]
[
mathcal I(p)=sum_tR_p(t)^2,
qquad
mathcal J(p)=sum_tR_p(t)(R_p(t)-1),
]
and
[
W_p(t)=rac1{n^2}sum_grac{C_g(t)}{N_g}.
]

The experiment also computes the largest **fixed physical chord fan**:
one chord (c_ast) in one score row, paired with distinct same-row chords
on carries (t) for which (R_p(t)ge2).

Exact script:
`experiments/a05_interval_score_row_negative_control.py`.

## 2. Finite results

The following values were obtained from the exact integer computation.

| (n) | (p) | max (R_p(t)) | (mathcal I/n^3) | (mathcal J/n^3) | (n^2sum_tW_p(t)^2) | best fixed-chord cross-row fan |
|---:|---:|---:|---:|---:|---:|---:|
| 16 | 257 | 8 | 2.0957 | 1.5498 | 0.3224 | 14 |
| 24 | 587 | 8 | 2.2755 | 1.6898 | 0.2344 | 22 |
| 32 | 1031 | 6 | 2.3643 | 1.7588 | 0.1836 | 30 |
| 48 | 2309 | 8 | 2.4703 | 1.8449 | 0.1287 | 46 |
| 64 | 4127 | 8 | 2.5185 | 1.8828 | 0.0988 | 62 |
| 96 | 9221 | 8 | 2.5669 | 1.9209 | 0.0675 | 94 |

The fan is essentially linear:
[
L_{m fan}=n-O(1),
]
while every individual exact carry is supported on only (O(1)) rows in
these samples.

At the same time
[
mathcal I(p),mathcal J(p)
]
remain on the sharp
[
n^3
]
scale, not above it by a fixed power.

The normalized zero-mode statistic is much smaller still: the displayed
quantity
[
n^2sum_tW_p(t)^2
]
decreases throughout the tested range.

## 3. What this refutes

The following proposed terminal forcing statement is false as a useful
strategy, even at critical physical height:

> a fixed physical chord with polynomially/linearly many same-row partners,
> distinct exact carries, broad ordinary gaps / modular slopes / determinant
> residues, and cross-row re-realization of those carries must itself create
> the bad zero mode.

The interval-score model has essentially the strongest possible such pinned
fan but does not make the multi-carry support supercritical.

This matches A08.17--A08.19: strong local active-row geometry is compatible
with the desired global scale.

## 4. Strongest surviving discriminator: fan **load**, not fan length

A05's counterexample reduction actually supplies more than the fan length.

In the pointwise-linear branch, after choosing one endpoint-disjoint witness
for every active ordered row pair, one fixed physical chord occurs in
[
oxed{
n^{1+delta/2-o(1)}
}
]
row-pair witness incidences.

Call this the cross-row load
[
mathcal L(c_ast)
=
sum_{t}
#{h
e g_ast:
	ext{the carry }t	ext{ has an endpoint-disjoint }
(g_ast,h)	ext{ witness using }c_ast}.
	ag{1}
]

The interval-score negative control shows only linear-scale behavior is
needed to support a near-linear fan.  Therefore the live target should retain
the full lower
[
oxed{
mathcal L(c_ast)
ge n^{1+delta/2-o(1)},
}
	ag{2}
]
not dilute it to the mere number
(n^{delta/2-o(1)}) of distinct carries.

A theorem
[
mathcal L(c)ll n^{1+o(1)}
	ag{3}
]
for every physical chord on the cleaned first-prime core would close the
sharp-linear branch and is consistent with this negative control.

## 5. Workflow note

The branch also contains
`.github/workflows/a05-score-row-audit.yml`.
GitHub does not allow direct workflow dispatch while the workflow file exists
only on a non-default research branch, so the finite audit was evaluated
from the committed script without modifying `main`.  This has no bearing
on the mathematical status.

## NEXT

Attack the pinned cross-row load (1), not the fan cardinality.

The fixed central chord supplies fixed physical endpoints, gap, cofactor and
exact score.  The required gain must bound how many **other score rows,
counted with carry incidence**, can repeatedly re-realize its same-row exact
translations.
