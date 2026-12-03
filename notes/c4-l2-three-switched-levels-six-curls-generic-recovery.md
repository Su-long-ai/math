# C4 / ℓ=2: three switched levels plus six raw curls generically recover the whole twelve-root state

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED generic finite recovery and a stronger joint-curl menu terminal. The unrestricted (ell=2) count remains OPEN on the broad joint-curl / critical-determinant residual.

This checkpoint continues the twelve-root hollow atlas.  The previous coupled-curl theorem showed that six Hamiltonian raw curls, together with the four physical score positions modulo translation, recover the full six-edge raw state generically.  The physical positions are not an independent datum supplied by the positive reduction.  The three genuine switch levels are.

The main point here is that those **three actual switched scalar levels**
[
(t_0,t_1,t_2)
]
can replace the three physical score coordinates.  Thus the data already present on the positive private-(C_4) carrier have the correct dimension and, away from one bounded-degree critical determinant, form a complete local coordinate system on the twelve-root state.

A second point is independent and immediately useful: fixing the **joint ordinary/quadratic Hamiltonian curl** on any one of the three Hamiltonian cycles costs only (M^{o(1)}n^4) full hollow lifts, by the degree-three Vinogradov mean-value bound.  This improves the ordinary-curl-only Lai--Wu terminal by a full (M^{1/2-o(1)}) factor.

No signed operator, same-prime inheritance, or five-root prediction is used.

---

## 1. Six edge states and the physical-gradient equations

After the fixed affine depression write
[
P(X)=X^3+kappa X.
]

Orient every edge (ij) of the physical (K_4) by (i<j).  Let the selected actual roots on edge (ij) be
[
(x_{ij},y_{ij}),
qquad
P(y_{ij})-P(x_{ij})=v_j-v_i.
]

Put
[
J_{ij}=y_{ij}-x_{ij},
qquad
Q_{ij}=y_{ij}^2-x_{ij}^2.
]
Since all selected edge roots are distinct on the hollow lift, (J_{ij}
e0).  The ordered roots are recovered from ((J,Q)) by
[
x=rac12left(rac QJ-Jight),
qquad
y=rac12left(rac QJ+Jight).
	ag{1}
]

The exact cubic score difference is
[
d(J,Q)
=
P(y)-P(x)
=
rac{J^4+3Q^2+4kappa J^2}{4J}.
	ag{2}
]

Write (d_{ij}=d(J_{ij},Q_{ij})).  The six edge values come from four physical positions iff the three independent cycle equations
[
g_1=d_{01}+d_{12}-d_{02}=0,
]
[
g_2=d_{01}+d_{13}-d_{03}=0,
]
[
g_3=d_{02}+d_{23}-d_{03}=0
	ag{3}
]
hold.  On this locus set
[
v_0=0,qquad v_1=d_{01},qquad v_2=d_{02},qquad v_3=d_{03}.
	ag{4}
]

Thus the raw six-edge physical variety has (12-3=9) dimensions before the finite root-set restrictions.

---

## 2. The three true switched levels are rational functions of the raw state

For edge (ij), let
[
b_{ij}=v_i-P(x_{ij})=v_j-P(y_{ij})
	ag{5}
]
be its genuine translate-block offset.  This is exactly the selected block in the hollow tetrahedron.

The three positive levels attached to the three opposite-edge matchings are
[
t_0=b_{23}-b_{01},
qquad
t_1=b_{13}-b_{02},
qquad
t_2=b_{12}-b_{03}.
	ag{6}
]

Using (1), (2), and (4), each (t_r) is a rational function of the twelve raw coordinates ((J_{ij},Q_{ij})), with denominators supported only on the already-excluded (J_{ij}=0) loci.

These are the **actual** three switched levels used in the positive reduction.  No new scalar is introduced.

---

## 3. Choose three independent Hamiltonian curls in each raw moment

Use the Hamiltonian cycles
[
0-2-1-3-0,qquad
0-1-2-3-0,qquad
0-1-3-2-0.
]

For the ordinary cochain define
[
C^J_0=J_{02}-J_{12}+J_{13}-J_{03},
]
[
C^J_1=J_{01}+J_{12}+J_{23}-J_{03},
]
[
C^J_2=J_{01}+J_{13}-J_{23}-J_{02}.
	ag{7}
]
Define (C^Q_0,C^Q_1,C^Q_2) by the same formulas with (Q) in place of (J).

As proved in the preceding raw-curl atlas checkpoint, these three cycle coordinates have rank three; their common kernel on an edge cochain is exactly the vertex-gradient space.

Consider the nine-output map on the physical-gradient variety
[
Phi:
(J,Q)
longmapsto
(t_0,t_1,t_2,
 C^J_0,C^J_1,C^J_2,
 C^Q_0,C^Q_1,C^Q_2).
	ag{8}
]

The domain and target both have dimension nine.

---

## 4. Exact rank certificate for the pure cubic

It is convenient to test generic finiteness without choosing local coordinates on the variety (3).  Take the twelve functions
[
(g_1,g_2,g_3,
 t_0,t_1,t_2,
 C^J_0,C^J_1,C^J_2,
 C^Q_0,C^Q_1,C^Q_2)
	ag{9}
]
as functions of the twelve variables
[
(J_{01},J_{02},J_{03},J_{12},J_{13},J_{23},
 Q_{01},Q_{02},Q_{03},Q_{12},Q_{13},Q_{23}).
]

For (kappa=0), use the genuine twelve-root hollow fixture already checked in
`support-hollow-translation-tetrahedra-three-physical-levels.md`:
[
egin{array}{c|c}
ij&(x_{ij},y_{ij})\ hline
01&(39,32)\
02&(29,2)\
03&(30,8)\
12&(3,13)\
13&(1,4)\
23&(27,26).
end{array}
	ag{10}
]
The physical positions are
[
(v_0,v_1,v_2,v_3)
=
(0,-26551,-24381,-26488),
]
and the actual three matching levels are
[
(t_0,t_1,t_2)=(15255,-2163,422).
	ag{11}
]

Substituting (10) into the exact Jacobian of (9) gives
[
oxed{
det D(9)
=
rac{168473651556684843}{385}

e0.
}
	ag{12}
]

Therefore, on the pure-cube physical-gradient variety, the map (8) is generically finite.

This certificate uses the same genuine three-level hollow example as the positive branch; it is not an abstract edge-state witness.

---

## 5. Exact rank certificate for nonzero depressed linear coefficient

For (kappa=1), use the twelve-distinct-root (K_4) witness from
`integrator-k4-coupled-curl-generic-recovery.md`:
[
egin{array}{c|c}
ij&(x_{ij},y_{ij})\ hline
01&(2,-8)\
02&(-11,-20)\
03&(-27,-23)\
12&(-31,-33)\
13&(-3,20)\
23&(-24,7).
end{array}
	ag{13}
]
Its physical positions are
[
(0,-530,-6678,7520),
]
and the switched levels computed from the actual block offsets are
[
(t_0,t_1,t_2)=(7180,-1842,9582).
	ag{14}
]

At (13),
[
oxed{
det D(9)
=
rac{21493028849247304272}{3565}

e0.
}
	ag{15}
]

Every fixed (kappa
e0) is geometrically equivalent to (kappa=1) by the algebraic scaling
[
X=lambda Z,qquad lambda^2=kappa,
]
since
[
X^3+kappa X
=
lambda^3(Z^3+Z).
]
The raw coordinates, physical scores, block offsets, switch levels, and curls scale by fixed nonzero powers of (lambda).  Hence generic rank is preserved over the algebraic closure.

Together with the pure-cube certificate (12), this proves the generic statement for every fixed depressed cubic.

---

## 6. Generic switched-level + curl recovery theorem

After clearing the (J_{ij}) denominators in the Jacobian, there is a fixed bounded-degree critical polynomial
[
mathfrak D_{kappa}^{m sw}
]
on the six-edge raw physical variety such that outside
[
mathfrak D_{kappa}^{m sw}=0
	ag{16}
]
the map (8) has zero-dimensional fibres.

By elimination and Bézout, the fibre cardinality is bounded only in terms of the fixed cubic.

Hence:

> **Three-switch / six-curl generic recovery.**  
> Fix the exact three positive switch levels
> [
> (t_0,t_1,t_2)
> ]
> and the six Hamiltonian raw curls
> [
> (C^J_0,C^J_1,C^J_2,C^Q_0,C^Q_1,C^Q_2).
> ]
> Outside one fixed bounded-degree critical carrier, there are only (O_P(1)) compatible six-edge raw states, hence only (O_P(1)) compatible ordered twelve-root incidence states.

This is strictly better matched to the positive branch than the previous recovery theorem: the three physical score positions modulo translation have been replaced by the three genuine switched levels that the hollow object already carries.

The theorem is not a five-root prefix statement.  The curls remain post-target observables involving neighboring atlas records.

---

## 7. One joint Hamiltonian curl pair has an (M^{o(1)}n^4) full-lift bound

There is a separate immediate counting gain.

Fix one Hamiltonian cycle, for example
[
0-2-1-3-0,
]
and fix its **joint** raw curl
[
(C^J_0,C^Q_0)=(A,B).
	ag{17}
]

The four selected edge pairs on this cycle use eight distinct roots.  With the cycle orientations, those roots satisfy
[
sum_{
u=1}^4 X_
u-sum_{
u=5}^8X_
u=A,
]
[
sum_{
u=1}^4 X_
u^2-sum_{
u=5}^8X_
u^2=B.
	ag{18}
]
Because the physical (P)-score circulation around the cycle is zero,
[
sum_{
u=1}^4 X_
u^3-sum_{
u=5}^8X_
u^3
=
-kappa A.
	ag{19}
]

Thus (18)--(19) are one fixed Fourier coefficient of the degree-three moment-curve eighth moment.  The weighted degree-three Vinogradov mean-value estimate already used elsewhere in the repository gives
[
int_{mathbb T^3}
left|
sum_{xin A}
e(alpha x+eta x^2+gamma x^3)
ight|^8
,dalpha,deta,dgamma
ll M^{o(1)}n^4.
	ag{20}
]
The absolute value of any Fourier coefficient is bounded by (20).  Hence the eight cycle roots with prescribed ((A,B)) have only
[
M^{o(1)}n^4
	ag{21}
]
possibilities.

Once those four cycle edge pairs are fixed, their four physical score differences determine the four physical positions modulo translation.  The two missing diagonal score differences are then fixed and nonzero on the hollow twelve-root branch.  Each has only (M^{o(1)}) actual cubic root-pair lifts.  The six block offsets follow from (5).

Therefore
[
oxed{
#{	ext{canonical hollow lifts with }
(C^J_r,C^Q_r)inmathcal M}
ll
M^{o(1)}n^4|mathcal M|
}
	ag{22}
]
for any menu (mathcal Msubsetmathbb Z^2), and for each of the three Hamiltonian cycles (r).

This uses the full ordinary+quadratic raw curl.  Summing out the quadratic coordinate would return to the weaker ordinary-curl / two-dimensional cubic-curve problem.

---

## 8. Exact target-scale joint-curl pruning

The short private-(C_4) target is
[
M^{o(1)}nU^2.
]
Equation (22) pays every subfamily for which, on one Hamiltonian cycle,
[
oxed{
|mathcal M|
le
M^{-o(1)}rac{U^2}{n^3}.
}
	ag{23}
]

At critical height and the top dyad (Uasymp n^2), (23) allows a joint-curl menu of order (n), rather than only a subpower menu.

This is a full (M^{1/2-o(1)}) improvement over the ordinary-circulation terminal obtained from the new Lai--Wu (L^8) estimate.  It is available because the hollow atlas supplies the genuine quadratic curl as well.

Consequently every surviving fixed-power bad family may be required to be broad in the **joint**
[
(C^J_r,C^Q_r)
]
label for all three Hamiltonian cycles, beyond the threshold (23).

---

## 9. New exact residual

After the previous support-level Singer no-go and the present raw-moment cuts, the short branch can be reduced to the intersection of:

1. the switch-closed minimal bad core
   [
   R_{t_0}asymp U,qquad R_{t_1},R_{t_2}ge U;
   ]
2. six broad hollow rooted proper books;
3. the twelve positive / twelve missing (K_4) incidence cells;
4. joint ((J,Q))-curl support larger than (U^2/n^3) on every Hamiltonian cycle;
5. either the generic finite map (8), or the bounded-degree critical carrier
   [
   mathfrak D_{kappa}^{m sw}=0.
   ]

The generic branch now has **no hidden continuous raw-state entropy after the actual three switch levels and six curls are fixed**.

So the highest-value successors are sharply split:

- **generic broad-curl branch:** obtain a weighted restriction/incidence estimate for the three broad joint curl labels before summing the three high switch levels;
- **critical branch:** classify/pay the coupled switch-curl determinant carrier (16), retaining the hollow holes and rooted-book conditions.

A proof using only score-support incidence cannot close this residual, by the existing perfect-difference countermodel.

**Main scalar theorem remains open.**
