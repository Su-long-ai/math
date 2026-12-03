# Five-root score-unit saturation and the two-prime diagonal barrier

**Branch:** `research/five-root-multiprime-raw-supplier`  
**Status:** proved two obstructions for the generic p-score-unit residual. Neither applies to the already-closed p-active branch.

This note answers two natural attempts to turn the current transverse score
prime into the missing raw-moment supplier.

## 1. Pure-cubic p-score-unit rows have essentially full raw-defect image

Take (P(X)=X^3) over a prime (pequiv2pmod3, p>3).  Then the cube map
is a bijection of (mathbf F_p).  Fix nonzero score rows
[
 S,Binmathbf F_p^	imes,qquad t=S-B
e0.
]
For an ordered residue record ((a,d;b,c)), impose
[
 a^3+d^3=S,qquad b^3+c^3=B. 	ag{1}
]
For a pure cube this is the generic p-score-unit situation.  Put
[
 H=a+d-b-c,qquad K=a^2+d^2-b^2-c^2. 	ag{2}
]

### Proposition 1 — every raw-defect fibre has size at most 12

For every prescribed ((H,K)inmathbf F_p^2), equations (1)--(2) have at
most twelve ordered solutions.  Consequently the raw-defect image has size
at least (p^2/12).

**Proof.** Put
[
 sigma=a+d,qquad 	au=b+c=sigma-H.
]
Since (S,B
e0), neither (sigma) nor (	au) is zero.  From
(a^3+d^3=(a+d)^3-3ad(a+d)),
[
 ad={sigma^3-Sover3sigma},qquad
 bc={	au^3-Bover3	au}. 	ag{3}
]
Hence
[
 a^2+d^2={sigma^2+2S/sigmaover3},qquad
 b^2+c^2={	au^2+2B/	auover3}.
]
After inserting (	au=sigma-H), the equation for (K) becomes
[
egin{aligned}
0={}&H(2sigma-H)sigma(sigma-H)-3Ksigma(sigma-H)\
&+2S(sigma-H)-2Bsigma . 	ag{4}
end{aligned}
]
If (H
e0), (4) is a nonzero cubic with leading coefficient (2H), so
there are at most three (sigma)'s.  If (H=0), it reduces to
(-3Ksigma^2+2tsigma=0); the root (sigma=0) is forbidden and there
is at most one other root.  For each (sigma), (3) fixes the sum and
product of each binary pair, giving at most two ordered choices per pair.
Thus the fibre has size at most (3cdot2cdot2=12).

Because the cube map is bijective, every ((a,b)inmathbf F_p^2) has
unique mates (d,c) satisfying (1), so the domain has exactly (p^2)
points and the image has at least (p^2/12) points.

**Consequence.** The two fixed p-score rows, their exact nonzero scalar
difference, and the good-prime condition do not force a short
((H,K)mod p) menu.  On an infinite good prime class the generic
score-unit branch occupies a positive proportion of the entire raw-defect
plane.  An extra physical predicate is necessary; p-activity is exactly
such an extra predicate.

## 2. Why two transverse root-scale row primes do not follow by iterating Cauchy

At a fixed exact scalar (t), let (mathcal R_t) be the true four-root
records, (r_t=|mathcal R_t|), and let (s(R)) be the exact upper pair
score.  For one root-scale prime (qasymp n), Cauchy gives
[
 sum_{jmod q}|{R:s(R)equiv jpmod q}|^2ge r_t^2/q. 	ag{5}
]
Summing a root-scale prime bank recovers this (1/q) loss up to logarithms;
this is the valid mechanism behind one switched transverse prime.

For two distinct root-scale primes on the **same** translation, put
(Q=q_1q_2asymp n^2).  Cauchy only gives
[
 sum_{jmod Q}|{R:s(R)equiv jpmod Q}|^2ge r_t^2/Q. 	ag{6}
]
The exact-score diagonal already contributes (r_t), even if every exact
score is unique.  Thus an off-diagonal lower from (6) requires
[
 r_t>Q. 	ag{7}
]
But on the genuine cubic record support
[
 r_tll M^{o(1)}n^2. 	ag{8}
]
At critical height (Qasymp n^2), (7) has no fixed-power margin.

Globally the same issue appears as label multiplicity: exact-score pairs
are compatible with every prime pair, so their attachment multiplicity is
the full pair bank.  They cannot be divided by the bounded nonzero-divisor
attachment used for a genuine switched translation.

### Proposition 2 — naive repeated transverse Cauchy stops after one root-scale prime

The one-prime transverse extraction cannot be iterated mechanically to
produce two distinct (q_iasymp n) dividing the same nonzero score
translation while retaining a fixed-power excess.  A second prime needs
new input which either removes the exact-score diagonal before the second
Cauchy, supplies a deeper genuine prime-power contact by another operator,
produces the second modulus from a prefix-readable arithmetic certificate,
or changes to a different physical axis with its own paid diagonal.

This explains why the proved transverse theorem naturally places
(pmid t) and (qmid h_{m score}) on two different increments rather
than supplying two same-slot q-marks.

## 3. Relation to target-selected product forcing

The product-forcing terminal says answer-selected primes can be useful when
they all divide one exact selector and their product exceeds its height.
For a cubic score translation,
[
 |h_{m score}|ll_P M^3.
]
At (Masymp n^2), seven comparable root-scale factors would robustly
force exact equality.  Proposition 2 explains why iterating the current
transverse Cauchy cannot supply those factors: already the second
same-translation root-scale prime sits at the record-population diagonal
threshold.

## 4. Prime-square variants do not remove selection entropy

The genuine square-prime structures in
`support-original-pad-prime-square.md` and
`anchored-rows-with-many-true-secondary-square-primes.md` are also
diagnostic.  The latter fixes two real (q^2)-rows and even one actual root
(x), yet can retain polynomially many distinct secondary primes (s),
with different mates (y_s) satisfying
[
 s^2mid y_s-x,qquad
 y_s-x=s^2k_s=(r_2-r_1)+q^2j_s.
]
Thus a square prime can decode very strongly once its label is known while
the label still varies polynomially with the target mate.  Prime-power
depth is real modulus depth, but does not make an answer-selected label
prefix-measurable.

## 5. Strongest surviving route

The generic p-score-unit branch cannot be closed by either cheap transfer:

* fixed score rows (Rightarrow) short raw moment menu — false locally;
* repeat transverse Cauchy (Rightarrow) two same-slot root-scale primes
  — blocked at the exact diagonal threshold.

The remaining high-value interfaces are:

1. a prefix-visible divisor certificate for the useful row prime;
2. a new positive operator whose second root-scale measurement has its
   diagonal removed before extraction;
3. a same-atom low-height raw selector receiving several genuine factors;
4. prefix compression of the B07 common-root auxiliary endpoints.

Any proposed supplier should first be tested against Proposition 1: if it
uses only the two generic p-score-unit score rows, it cannot constrain the
raw defect plane enough to feed the current decoder.
