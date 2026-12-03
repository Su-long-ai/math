# C08 external-theorem audit — the claimed uniform odd-characteristic subgroup PFR cannot be used

**Status: REFUTED as stated for varying prime (p).**

A tempting shortcut for the C08 three-code BSG branch is arXiv:2512.04433v3,
Theorem 9.2, which states that for an odd prime (p), every
(Xsubsetmathbf F_p^n) with
[
|X+X|le K|X|
]
is covered by at most (K^C) cosets of a subgroup (H) with
[
|H|le K^C|X|,
]
where (C) is asserted to be absolute and independent of (p,n,K).

If valid uniformly in the growing first prime, this would immediately collapse
C08's low-doubling three-code carrier to a subpower union of affine lines.

However the uniform statement is false by an elementary box example.

---

## 1. Counterexample

Let (p) be an odd prime and choose an integer (m) with
[
2m<p.
]
Put
[
X_m
=
{0,1,dots,m-1}^2	imes{0}
subset
mathbf F_p^3.
]

There is no wrap-around, so
[
|X_m|=m^2
]
and
[
|X_m+X_m|=(2m-1)^2<4m^2=4|X_m|.
]
Thus the doubling constant is
[
K<4.
]

Every additive subgroup of (mathbf F_p^3) is an (mathbf F_p)-linear
subspace, hence has cardinality
[
1, p, p^2, 	ext{or }p^3.
]

Fix any proposed absolute exponent (C). Choose (m	oinfty) and then a
prime (p) so large that
[
p>4^C m^2.
]
If
[
|H|le 4^C|X_m|=4^Cm^2,
]
then the discrete subgroup sizes force
[
H={0}.
]

But at most (4^C) cosets of (H={0}) cover at most (4^C) points,
whereas
[
|X_m|=m^2>4^C
]
for large (m).

Contradiction.

Therefore no absolute (C), uniform in the growing prime (p), can satisfy
the subgroup-cover statement.

---

## 2. Cyclic version has the same obstruction

The same issue is visible already in a prime cyclic group.

Let
[
A={0,1,dots,m-1}subsetmathbf Z/qmathbf Z
]
with prime
[
q>2m.
]
Then
[
|A+A|=2m-1<2|A|.
]

A prime cyclic group has only the trivial subgroup and the whole group.  If
(q>2^Cm), the size condition
[
|H|le2^C|A|
]
forces (H={0}), and (2^C) singleton cosets cannot cover (m) points
for (m>2^C).

So the analogous uniform subgroup-cover claim in the same preprint is also
incompatible with elementary intervals.

---

## 3. What established PFR actually gives here

The peer-reviewed bounded-torsion theorem of
Gowers--Green--Manners--Tao gives, for a group of torsion (m), a cover by
[
(2K)^{O(m^3)}
]
translates of a subgroup of size at most (|X|).

For
[
mathbf F_p^3
]
the torsion is (p), and the exponent therefore depends polynomially on
(p^3).  This is not a subpower loss at C08's growing first-prime scale and
cannot collapse the BSG carrier to few lines.

The characteristic-two PFR theorem likewise does not supply a uniform
growing-(p) result.

---

## 4. Consequence for C08

Do **not** use arXiv:2512.04433v3 Theorem 8.1/9.2 as a black-box closure of
the three-code BSG branch.

In particular, the inference
[
|X-X|le n^{o(1)}|X|
Longrightarrow
X	ext{ covered by }n^{o(1)}	ext{ affine lines}
]
is invalid for a growing prime.

The box (X_m) is also the correct abstract warning for the physical
problem: constant-doubling rank-two carriers really exist in
(mathbf F_p^3).  Therefore C08's affine-plane/rank-two arithmetic work is
not redundant.

The legitimate live structural branches remain:

1. rank-two approximate planes/GAPs, including the coupled (S_3) plane
   correspondence not yet counted;
2. full rank-three approximate boxes;
3. the broad-score plane routed to exact-level/carry structure.

No global `STATUS.md` or `HANDOFF.md` edit is made.
