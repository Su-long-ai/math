# C08 checkpoint — every unpaid irreducible three-code plane has geometric S3 pair-sum monodromy

**Status: PROVED monodromy classification of the remaining nonvertical plane branch. Scalar eighth remains OPEN.**

C08 now has a complete rational-component classification for an affine three-code plane
[
Q_t=mQ_s+ell C+d.
]
On retained typical primes:

- the cube-root rational branch collapses to shared roots;
- the fixed-target-sum rational cylinder is (n^{3/2+o(1)});
- source-only non-score planes are likewise subcritical;
- the pure broad score plane (C=C_0) is routed to the exact-level/carry branch.

This checkpoint classifies the remaining **irreducible** nonvertical plane correspondence.

Write
[
P_kappa(X)=X^3+kappa X
]
and use source symmetric sum (s), target symmetric sum (T), and common score (C).
The plane relation is equivalent to
[
oxed{
F(T)
=
T^3
+
left(
u(s)-v(s)C
ight)T
+
2C
=0,
}
	ag{1}
]
where
[
u(s)
=
2kappa(m-1)-3d-ms^2,
	ag{2}
]
[
v(s)
=
rac{2m}{s}+3ell.
	ag{3}
]

Assume (F) is irreducible over
[
overline{mathbf F_p}(s,C).
]

If
[
(m,ell)
e(0,0),
]
then
[
v(s)
e0
]
as a rational function of (s), and the discriminant of (1) is
[
oxed{
Delta(C)
=
-4igl(u-vCigr)^3
-108C^2.
}
	ag{4}
]

This is a degree-three polynomial in (C). Therefore its valuation at the point (C=infty) is odd:
[
v_infty(Delta)=-3.
]
A square in the rational function field
[
overline{mathbf F_p}(s)(C)
]
has even valuation at every place. Hence
[
oxed{
Delta
	ext{ is not a square in }
overline{mathbf F_p}(s,C).
}
	ag{5}
]

An irreducible cubic has Galois group (A_3) exactly when its discriminant is a square; otherwise its Galois group is (S_3). Thus

[
oxed{
operatorname{Gal}
igl(
F/overline{mathbf F_p}(s,C)
igr)
cong S_3.
}
	ag{6}
]

So every **unpaid irreducible nonvertical plane correspondence has full geometric (S_3) monodromy.**

There is no residual rational, cyclic-cubic, or hidden degree-two group cover.

---

## 1. Why (v(s)
e0) on every nonconstant-potential plane

Suppose
[
v(s)=rac{2m}{s}+3ell
]
vanishes identically as a rational function of (s).

Then
[
m=0,qquad ell=0.
]
Thus the only plane for which the discriminant need not have degree three in (C) is
[
oxed{
Q_t=d,
}
	ag{7}
]
a fixed target-potential plane.

This branch is physically subcritical on typical primes and can be removed before the monodromy analysis.

---

## 2. Pay the fixed target-potential plane

Fix
[
Q(Y,Z)=Y^2+Z^2=d.
]

For every physical first target root (Yin A), the equation
[
Z^2=d-Y^2
]
has at most two field solutions. Hence there are at most
[
2n
]
physical target ordered pairs on the fixed-potential slice.

Moreover the pair-code theorem gives an absolute bound for a prescribed
[
(C,Q):
]
for each score residue (C), only (O_P(1)) target pairs can have both
[
T(Y,Z)=C,
qquad
Q(Y,Z)=d.
]

Let
[
mathcal C_d
]
be the target score residues appearing on the slice. Then
[
|mathcal C_d|ll n.
]

A source pair for a target of score (C) can occur in at most
[
d_C
]
ways. Therefore the entire fixed-potential plane carries at most
[
M^{o(1)}
sum_{Cinmathcal C_d}d_C
]
physical source--target states.

By Cauchy,
[
oxed{
N_{Q=d}
ll
M^{o(1)}
n^{1/2}
V_p^{1/2}.
}
	ag{8}
]

On a typical critical prime,
[
V_ple n^{2+o(1)},
]
hence
[
oxed{
N_{Q=d}
le
n^{3/2+o(1)}.
}
	ag{9}
]

So the only (v=0) plane is power-subcritical and does not belong to the critical BSG branch.

---

## 3. No cyclic irreducible cubic survives after this deletion

After deleting (7), every remaining irreducible plane has
[
v(s)
e0.
]

Equation (4) then has cubic leading term
[
4v(s)^3C^3,
]
so the odd valuation at infinity is unavoidable even after extending the constant field algebraically.

Therefore the residual cubic cover is not merely arithmetically non-split; it is **geometrically (S_3)**.

This distinguishes it sharply from:

- the cube-root plane automorphism outside the retained prime class;
- a cyclic cubic cover;
- a rational one-sheet branch;
- a quadratic intermediate-cover model.

All of those lower-complexity mechanisms are absent.

---

## 4. Consequence for the low-doubling rank-two branch

C08's Young/BSG inverse leaves a critical-size low-doubling physical three-code carrier.

After the preceding plane checkpoints, a rank-two affine-plane carrier can only be:

1. the pure broad score plane
   [
   C=C_0,
   ]
   already routed to the exact-level/carry BSG branch; or

2. a nonvertical plane whose source--target pair-sum correspondence is an irreducible three-sheeted (S_3) cover.

Thus the remaining plane problem is now genuinely:

[
oxed{
	ext{can an }S_3	ext{ cubic correspondence on pair sums preserve a critical-size low-doubling physical root carrier?}
}
]

A future argument may now legitimately target expansion/monodromy of this (S_3) cover. It need not revisit rational branches, cube-root scalings, fixed-sum cylinders, or fixed-potential slices.

---

## 5. Scope

This checkpoint is a **structural reduction**, not a counting theorem for the (S_3) branch.

Full (S_3) monodromy does not by itself imply a power saving on an adversarial finite root set. Any use of it must still preserve:

- the original first-prime row provenance;
- endpoint-disjointness;
- exact-level/carry information when present;
- the true scalar-to-code lower order;
- the original reciprocal row weights.

The result only removes all lower-monodromy affine-plane equality models from the critical rank-two BSG branch.

No global `STATUS.md` or `HANDOFF.md` edit is made.
