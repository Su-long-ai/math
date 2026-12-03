# C08 checkpoint — rational components of an affine three-code plane are completely classified

**Status: PROVED rational-component classification and payment on the retained typical-prime branch. Scalar eighth remains OPEN.**

The preceding C08 checkpoint classified affine source--target symmetric-sum transport inside a three-code plane. This checkpoint removes that extra assumption.

Work after cubic depression with
[
P_kappa(X)=X^3+kappa X
]
and normalized pair potential
[
Q(X,Y)=X^2+Y^2.
]

Let the source and target unordered pairs have

- common pair score (C);
- symmetric sums (s) and (t);
- potentials (Q_s,Q_t).

Consider a nonvertical affine three-code plane
[
oxed{
Q_t=mQ_s+ell C+d.
}
	ag{1}
]

Then the target symmetric sum satisfies a monic cubic over
[
K=mathbf F_p(s):
]
[
oxed{
F(T)
=
T^3
+
Bigl(
2kappa(m-1)-3d-ms^2
-
(2m/s+3ell)C
Bigr)T
+
2C.
}
	ag{2}
]

The main result is:

> **Every rational function-field component (T=t(s,C)in K(C)) of (2) is one of exactly two types.**

### Type I: cube-root diagonal
[
ell=0,qquad m^3=1,
]
[
oxed{
t=rac{s}{m},
qquad
d=rac{2kappa}{3}(m-1).
}
	ag{3}
]

On the retained prime pool
[
pequiv11pmod{12},
]
this collapses to
[
m=1,qquad t=s,qquad d=0,
]
hence source and target are the same unordered root pair and lie in the already-paid shared-root sector.

### Type II: fixed-target-sum cylinder
[
m=0,qquad ell
e0,
]
[
oxed{
t=t_0:=rac{2}{3ell},
qquad
d=rac{t_0^2-2kappa}{3}.
}
	ag{4}
]

This is not a new two-dimensional correspondence at all: (1) is simply the exact formula for target pairs with one fixed symmetric sum (t_0).

For a typical critical prime with genuine pair-score budget
[
V_p=sum_C d_C^2le n^{2+o(1)},
]
the entire physical Type-II plane carries at most
[
oxed{
n^{3/2+o(1)}
}
	ag{5}
]
conditional records/codes, hence is power-subcritical relative to the critical (n^{2-o(1)}) BSG carrier.

Therefore, on the retained typical-prime endpoint-disjoint branch,

[
oxed{
	ext{a critical affine three-code plane cannot contain any rational source--target pair-sum component.}
}
]

Any surviving rank-two plane/GAP extremizer must live on the **irreducible cubic correspondence** of (2), or on the already-known vertical broad-score plane (C=C_0).

---

## 1. Pair-score elimination

For one pair with symmetric sum (s), product (q), score (C), and potential (Q_s),
[
C=s^3-3qs+kappa s,
qquad
Q_s=s^2-2q.
]
On (s
e0),
[
oxed{
Q_s
=
rac{s^2+2C/s-2kappa}{3}.
}
	ag{6}
]
Likewise
[
oxed{
Q_t
=
rac{t^2+2C/t-2kappa}{3}.
}
	ag{7}
]

Insert (6)--(7) into (1). Multiplying by (t) gives exactly (2).

The excluded divisor (s=0) is a lower-dimensional source-sum slice and can be handled separately; it cannot support a rank-two component dominating the source pair variables.

---

## 2. Any rational root is polynomial in (C)

Fix (s) as a transcendental parameter and write
[
R=K[C]=mathbf F_p(s)[C].
]
This is a UFD and hence integrally closed.

Equation (2) is monic in (T). Therefore any root
[
tin K(C)
]
is integral over (R), hence
[
oxed{tin R.}
	ag{8}
]

So a rational component is represented by a polynomial in (C).

Let
[
r=deg_C t.
]
If (rge1), then

- (t^3) has (C)-degree (3r);
- the (C,t) term has degree (r+1);
- every other term has degree at most (max(r,1)).

Since
[
3r>r+1
qquad(rge1),
]
the top (C^{3r}) term cannot cancel.

Thus
[
oxed{
deg_C t=0.
}
	ag{9}
]

Every rational component therefore has
[
t=t(s)
]
independent of the pair score (C).

This is the key strengthening over the previous affine-transport checkpoint.

---

## 3. The coefficient of (C) fixes (t(s))

With (t) independent of (C), the coefficient of (C) in (2) must vanish:
[
2-left(rac{2m}{s}+3ellight)t=0.
]
The coefficient cannot vanish identically through (m=ell=0), because then it would equal (2).

Hence
[
oxed{
t(s)=rac{2s}{2m+3ell s}.
}
	ag{10}
]

The (C)-free part of (2) gives
[
tleft(
t^2-ms^2+2kappa(m-1)-3d
ight)=0.
]
The function in (10) is not identically zero, so
[
oxed{
t(s)^2
=
ms^2-2kappa(m-1)+3d.
}
	ag{11}
]

Substituting (10) into (11) and clearing the square denominator yields
[
egin{aligned}
0={}&
-9ell^2m,s^4
-12ell m^2,s^3\
&+igl(
-27dell^2
+18kappaell^2m
-18kappaell^2
-4m^3+4
igr)s^2\
&+igl(
-36dell m
+24kappaell m^2
-24kappaell m
igr)s\
&-12dm^2
+8kappa m^3
-8kappa m^2.
end{aligned}
	ag{12}
]

Now classify its identically-zero solutions.

---

## 4. Case (m
e0): only cube-root diagonal components

The (s^4)-coefficient in (12) gives
[
ell=0.
]
Then (10) becomes
[
t=s/m.
]
The (s^2)-coefficient gives
[
m^3=1,
]
and the constant term gives
[
d=rac{2kappa}{3}(m-1).
]

This is exactly Type I.

On
[
pequiv11pmod{12},
]
the only cube root of unity is (1). Therefore
[
m=1,qquad t=s,qquad d=0.
]

Equal pair score (C) and equal symmetric sum (s) recover the same pair product
[
q=rac{s^3+kappa s-C}{3s},
]
hence the same unordered pair of roots.

So the live endpoint-disjoint residual contains no Type-I rational component.

---

## 5. Case (m=0): only fixed-target-sum cylinders

If
[
m=0,
]
then the coefficient-of-(C) identity forces
[
ell
e0
]
and
[
t=rac{2}{3ell}=t_0
]
constant.

Equation (11) becomes
[
t_0^2=2kappa+3d,
]
so
[
d=rac{t_0^2-2kappa}{3}.
]

Conversely,
[
Q_t(C)
=
rac{t_0^2+2C/t_0-2kappa}{3}
=
rac{2}{3t_0}C+rac{t_0^2-2kappa}{3},
]
so this family genuinely occurs and is exactly Type II.

Thus the rational-component list is complete.

---

## 6. Pay the fixed-target-sum cylinder on typical primes

Fix
[
t_0
e0.
]
A physical target pair has roots
[
(Y,Z)in A^2,
qquad
Y+Z=t_0.
]
There are at most (n) ordered such pairs.

More sharply, along the fixed-sum line
[
Z=t_0-Y,
]
the pair score is
[
egin{aligned}
C(Y)
&=
P_kappa(Y)+P_kappa(t_0-Y)\
&=
t_0igl(
3Y^2-3t_0Y+t_0^2+kappa
igr).
end{aligned}
	ag{13}
]
Since (t_0
e0), this is a genuine quadratic in (Y). Hence every score value (C) occurs for at most two target pairs on the fixed-sum line.

Let
[
mathcal C_{t_0}
]
be the set of score residues arising from physical target pairs with sum (t_0). Then
[
|mathcal C_{t_0}|le n.
]

For each such target score (C), the number of possible source pairs is at most the genuine pair-score occupancy
[
d_C.
]
Therefore the number of physical source--target records in the cylinder is
[
ll
sum_{Cinmathcal C_{t_0}} d_C.
]
By Cauchy,
[
sum_{Cinmathcal C_{t_0}}d_C
le
|mathcal C_{t_0}|^{1/2}
left(sum_Cd_C^2ight)^{1/2}.
]
Thus
[
oxed{
N_{m cyl}
ll
n^{1/2}V_p^{1/2}.
}
	ag{14}
]

On a typical critical prime,
[
V_ple n^{2+o(1)},
]
so
[
oxed{
N_{m cyl}
le n^{3/2+o(1)}.
}
	ag{15}
]

The fixed three-code fibre only changes this by (M^{o(1)}).

Hence Type II cannot support the critical
[
n^{2-o(1)}
]
three-code BSG carrier.

---

## 7. Vertical planes

The classification above assumes the plane can be solved for the target potential (B).

If the plane does not involve (B), there are two subcases.

### Source-potential plane
A genuine relation
[
alpha C+eta A=delta,
qquad
eta
e0,
]
restricts the source pair to (O_P(n)) possibilities by fixing one endpoint and solving a bounded-degree equation for the other. Using the typical-prime pair-score budget as in Section 6 gives the same (n^{3/2+o(1)}) type upper after summing compatible target score fibres.

### Pure score plane
[
C=C_0
]
is different. It can contain
[
d_{C_0}^2
]
source--target pair combinations and is exactly the already-known broad pair-score-plane obstruction. C02/C08's fixed-level and cross-level carry machinery is designed for this branch.

So the present theorem does **not** relabel the broad-score plane as paid.

---

## 8. Sharpness and relation to the retained prime class

For the pure cubic (kappa=0) over
[
pequiv1pmod3,
]
a nontrivial cube root (m) gives the Type-I component
[
t=s/m,
qquad
Q_t=mQ_s.
]
Equivalently, after choosing the corresponding cube-root scaling of the root pair, one obtains a quadratic-size modular plane family.

Thus Type I is a genuine equality mechanism outside the retained prime pool.

The retained
[
pequiv11pmod{12}
]
condition removes precisely this rational plane automorphism.

---

## 9. Consequence for the three-code BSG branch

The verifier ledger for a critical low-doubling rank-two code carrier is now:

1. affine line: **power-subcritical**;
2. nonvertical affine plane with rational source--target component:
   **completely classified**;
3. cube-root rational component:
   **shared-root only on retained primes**;
4. fixed-target-sum cylinder:
   **(n^{3/2+o(1)}) on typical primes**;
5. source-only non-score plane:
   **power-subcritical on typical primes**;
6. pure broad score plane (C=C_0):
   **still live, routed to the exact-level/carry branch**;
7. remaining nonvertical plane:
   the pair-sum cubic (2) is **irreducible over (mathbf F_p(s,C))** and the source--target relation is genuinely degree three.

Therefore the next new arithmetic work should target only:

[
oxed{
	ext{irreducible degree-three pair-sum correspondence}
quad	ext{or}quad
	ext{broad score plane}.
}
]

Another affine/rational-plane pass would duplicate a closed branch.

No global `STATUS.md` or `HANDOFF.md` edit is made.
