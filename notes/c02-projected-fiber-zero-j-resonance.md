# C02 checkpoint 01 — fixed projected fibres and the zero-J resonance are target-scale

Issue: #23  
Branch: `research/c02-projected-fiber-energy`

## Claim

After the usual affine normalization of the cubic, write the two-plus/two-minus block score as
[
P_kappa(z)=z^3+kappa z,qquad
D(q)=P_kappa(x_1)+P_kappa(x_2)-P_kappa(y_1)-P_kappa(y_2).
]
Put
[
h(q)=x_1+x_2-y_1-y_2,quad
k(q)=x_1^2+x_2^2-y_1^2-y_2^2,
]
and
[
R(q)=(x_1-y_1)(x_1-y_2)(x_2-y_1)(x_2-y_2).
]
The endpoint-disjoint C02 residual only pairs blocks with the same scalar score (D) and different ordinary defects (h
e h').

For a block (q),
[
12R=h^4+3k^2-4hell,qquad ell=D-kappa h,
]
hence
[
12R=h^4+4kappa h^2+3k^2-4Dh. 	ag{1}
]

Define, for two same-score blocks (q,q'),
[
J(q,q')=4(R-R')-(k^2-k'^2). 	ag{2}
]

Then the entire endpoint-disjoint off-diagonal subfamily with (J=0) contributes
[
ll_{kappa,arepsilon} M^arepsilon n^5. 	ag{3}
]
Thus a counterexample to the scalar fifth-scale bound may be assumed, at subpower cost, to satisfy (J
e0) on the surviving projected-fiber pairs.

This is an unconditional positive cut on the actual integer blocks. It does not assume that every projected fibre is small and is compatible with the known B08 linear matching controls.

## 1. Fixed ((D,h)) block multiplicity

Let
[
c_D(h)=#{qin A^4: D(q)=D, h(q)=h, q	ext{ has four distinct endpoints}}.
]
Except for the single exceptional cell ((D,h)=(0,0)),
[
c_D(h)ll_{kappa,arepsilon} M^arepsilon n. 	ag{4}
]
The exceptional cell has the trivial bound (c_0(0)le n^2+O(M^arepsilon n)), which will be harmless below.

To prove (4), fix the fourth endpoint (y_2=r). Set
[
X=x_1,qquad Y=x_2,qquad Z=-y_1,
]
so
[
S=X+Y+Z=h+r,qquad
V=X^3+Y^3+Z^3=(D-kappa h)+r^3.
]
The elementary identity
[
S^3-V=3(X+Y)(X+Z)(Y+Z) 	ag{5}
]
becomes
[
(h+r)^3-(D-kappa h+r^3)
 =3(x_1+x_2)(x_1-y_1)(x_2-y_1). 	ag{6}
]

Because the four endpoints are distinct, the last two factors are nonzero. If (x_1+x_2
e0), the right side is a fixed nonzero integer of polynomial height. The ordered factor triple
[
(A,B,C)=(x_1+x_2, x_1-y_1, x_2-y_1)
]
determines ((X,Y,Z)) uniquely by
[
2X=A+B-C,qquad
2Y=A+C-B,qquad
2Z=B+C-A.
]
Therefore for each fixed (r) there are at most (M^arepsilon) choices by the divisor bound for a fixed nonzero product. Summing over (rin A) gives (M^arepsilon n).

If (x_1+x_2=0), then (h=-(y_1+y_2)). When (h
e0), the fixed sum (y_1+y_2=-h) together with the fixed score
[
D=-P_kappa(y_1)-P_kappa(y_2)
]
fixes (y_1y_2), hence gives at most two ordered ((y_1,y_2)); the opposite pair ((x_1,-x_1)) has at most (n) choices. When (h=0), this branch forces (D=0), giving precisely the exceptional cell. This proves (4).

The same proof works after the fixed affine change from an arbitrary integral cubic; all heights and constants only change by fixed factors.

## 2. The resonance equation

Take two same-score blocks (q,q') with ordinary defects (h,h'). Subtract (1):
[
12(R-R')
=(h^4-h'^4)+4kappa(h^2-h'^2)
 +3(k^2-k'^2)-4D(h-h').
]
Writing (delta=h-h'),
[
3J
=deltaBig((h+h')(h^2+h'^2)+4kappa(h+h')-4DBig). 	ag{7}
]

On the C02 off-diagonal, (delta
e0). Hence (J=0) implies the exact resonance equation
[
oxed{;
4D=(h+h')(h^2+h'^2+4kappa).
;} 	ag{8}
]

For fixed (D) and fixed (h), equation (8) is a monic cubic equation in (h'):
[
(h+h')(h^2+h'^2+4kappa)-4D=0.
]
It therefore has at most three integer solutions (h'). No divisor estimate, genericity assumption, or prime averaging is needed.

## 3. Target-scale payment of the whole (J=0) branch

Let (G_D) be the directed graph on ordinary defects whose edges are the off-diagonal pairs ((h,h')) satisfying (8). Every vertex has out-degree at most three (and by symmetry in-degree at most three). Away from ((D,h)=(0,0)), (4) gives
[
c_D(h)ll M^arepsilon n.
]
Therefore
[
sum_Dsum_{(h,h')in E(G_D)}
 c_D(h)c_D(h')
ll
M^arepsilon nsum_Dsum_h c_D(h)
ll M^arepsilon n^5, 	ag{9}
]
because the total number of ordered four-root blocks is at most (n^4).

It remains only to check edges incident to the exceptional vertex ((D,h)=(0,0)). Equation (8) gives
[
h'(h'^2+4kappa)=0.
]
After excluding the diagonal (h'=0), there are at most two integer values of (h'). For each nonzero (h'), (4) applies, while (c_0(0)le n^2). Thus all exceptional incident edges cost only
[
O_{kappa,arepsilon}(M^arepsilon n^3),
]
well below (9). This proves (3).

## 4. Exact nonresonant remainder

For (J
e0), (7) gives the exact quotient
[
rac{3J}{h-h'}
=
(h+h')(h^2+h'^2)+4kappa(h+h')-4D. 	ag{10}
]
This identity is not by itself a new divisor saving: after (1), (J) is algebraically determined by the two ordinary defects and (D). The useful conclusion of this checkpoint is therefore specifically the removal of the (J=0) / equal-potential branch. Any successor must add an independent source of rigidity (A02 exact code, B03 lift pair, first-prime color, or a genuine aggregate bound) to exploit (J
e0).

A convenient surviving formulation is:

> **Nonresonant projected-fiber lemma.** Bound by (M^arepsilon n^5) the endpoint-disjoint same-(D) pairs with (h
e h') and
> [
> 4(R-R')
e k^2-k'^2.
> ]
> The zero-(J) sector is already paid by this checkpoint.

## 5. Impact

- This removes one entire algebraic diagonal in the direct C02 formulation at the exact target scale.
- It explains why equal values of the potential (4R-k^2) cannot support a superlinear projected-fiber obstruction: same scalar score converts them into a bounded-degree graph in the ordinary defects.
- It is compatible with linear matching examples: a matching may survive in the nonresonant sector, but the resonant sector has bounded defect-degree regardless of its endpoint realization.
- The next highest-value C02 task is to find an independent label on the (J
e0) remainder so that (10) becomes a genuine divisor/incidence restriction rather than a tautological quotient.

No scalar-eighth closure is claimed.
