# A06 — removing the face-gcd hypothesis and closing the low-u anisotropic sector

This is a branch-local strengthening of
`dominant-long-shear-and-short-face-quotients.md`, part B.  It only
concerns the anisotropic rank-three carrier of Issue #7.

Write
[
0<ule ble vle1,qquad u+b+v=2,
]
and fix the shortest coefficient coordinate.  On the remaining
two-coordinate face write
[
Y_2=max(|d_b|L_b,|d_v|L_v)=n^{6-e+o(1)},qquad ege0,
]
and
[
q=gcd(d_b,d_v).
]

The previous short-face staircase assumed (q=n^{o(1)}).  That
assumption is unnecessary on an alleged near-linear branch.

## 1. Normalize a genuine root class before taking the face determinant

Fix one shortest-coordinate slice.  All scores in the slice lie in one
residue class modulo (q).  Use exactly the fixed-modulus
valuation/horizontal-state decomposition from
`translated-comb-local-restriction.md`.  The number of states is
(n^{o(1)}) because the relevant modulus has polynomial height.  If the
whole slice family carries (n^{1-o(1)}) roots, one state retains the
required density after the usual global trimming.

The whole-carrier scalar-coset lemma from
`balanced-rank-three-oblique-fibre.md` removes the states in which the
singular part of the modulus has fixed-power size.  Hence every surviving
state is a union of (n^{o(1)}) genuine root congruence classes
[
                       x=r+Ht
]
such that
[
                       Hge q,n^{-o(1)}.                 	ag{1}
]
This is the actual congruence supplied by the cubic root equation, not an
arbitrary progression fitted afterwards.  In the repeated-critical case it
is the class (h(z_0+dt)); in the separable-derivative case it is
(r_0+h(z_0+dt)).  In both constructions the whole class satisfies the
same score congruence modulo (q).

Let (R) be that fixed score residue and define
[
        widetilde P(t)=rac{6(P(r+Ht)-R)}q .
]
Since ((P(r+Ht)-R)/q) is an integer-valued cubic on every
(tinmathbb Z), the binomial-polynomial basis shows
[
                       widetilde Pinmathbb Z[t].        	ag{2}
]
Writing (d_b=qa, d_v=qc), the face graph becomes
[
 widetilde P(t)=widetilde B+6a,k_b+6c,k_v,qquad
 gcd(6a,6c)le6.                                          	ag{3}
]
Thus the multiplication lattice in every fixed-weight quotient
determinant has only a fixed saturation factor.  No power of the
original face gcd (q) remains.

## 2. The change of root variable cannot worsen the determinant

Take an original root bin of width (U), and hence a (t)-bin of
width (U/H).  If the (b)-coordinate is eliminated, the diagonal
factor attached to (t^alpha k_b^i k_v^j) is
[
 left(rac{operatorname{lc}widetilde P}{6a}ight)^i
 (U/H)^{3i+alpha}L_v^j.
]
But
[
 rac{operatorname{lc}widetilde P}{6a}
 =rac{operatorname{lc}(P)H^3}{d_b},
]
so this equals
[
 left(rac{operatorname{lc}P}{d_b}ight)^i
 U^{3i+alpha}L_v^j H^{-alpha}.                            	ag{4}
]
The coefficient-degree part is **identical** to the original face
determinant; only the nonnegative root degree (alpha) gains the extra
factor (H^{-alpha}).  Therefore every full determinant and every
quotient determinant is no larger than in the primitive-face
calculation.  The same formula holds with (b,v) interchanged.

The number of root bins is unchanged by this normalization: both the
available root interval and every bin are divided by (H).  Likewise the
coarse jet lower is not weakened.  In (x=r+Ht), a top root monomial
contributes (H^i t^i); at the high center
(tasymp n^2/H) its physical size is still (n^{2i+o(1)}).
The face radial coefficient direction is unchanged after division by
(q).  Thus the old profile lower bounds apply, while (4) gives an
additional determinant saving.

This proves that a polynomial-size (q) is not a saturation loss after
one conditions on the genuine root state.  Treating (q^{O_w(1)}) as a
small error in the original coefficient lattice would have been wrong;
the root-class normalization is essential.

## 3. A face span below n^6 is also monotone favourable

For (5+kappa<6-ele6), use the natural original-root bin width
[
 h_0=rac{4+u-e}{3}.
]
The two-coordinate chart determinant then has exponent
[
 sum_{a,m}(m+1)left[
       a h_0-sleft(a+rac32might)ight],                	ag{5}
]
because the coefficient-degree terms cancel against
(Y_2=n^{6-e}).  Relative to (e=0):

* (h_0) decreases, so (5) only improves;
* the number of bins across all shortest-coordinate slices has base
  exponent
  [
       rac{2+2u-2e}{3},
  ]
  hence the good-bin allowance is
  [
       eta_e=rac{1-2u+2e}{3}gerac{1-2u}{3};             	ag{6}
  ]
* the normalized radial excursion has exponent
  [
       -rac{2-u-2e}{3},
  ]
  so the coarse-profile deficit is no worse than at (e=0);
* the rectangular true-curve charge (n^{v/d+eta}) is unchanged.

For (6-ele5+kappa), the low-face-span argument in
`mixed-physical-axis-and-face-refunds.md` already gives a strict
saving, without any face-gcd hypothesis.

Hence (e=0) is the worst short-face staircase throughout the high-face
regime.

## 4. Uniform closure for 1/4 <= u <= 7/20

The exact certificate
`verify_rank_two_slice_staircase.py` was deliberately run with the
following simultaneous worst constants:
[
 h_0lerac{29}{20},qquad
 rac{2-u}{3}lerac7{12},qquad
 bgerac{13}{20},qquad
 rac{1-2u}{3}gerac1{10},qquad
 vle1.                                                        	ag{7}
]
These are valid for every
[
                  rac14le ulerac7{20},qquad vle1.
]
By (4)--(6), allowing arbitrary polynomial face gcd and allowing
(Y_2<n^6) cannot worsen any of the inequalities certified with the
constants (7).  The low-(Y_2) range is separately already paid.

Therefore:

[
oxed{	ext{Every anisotropic rank-three box with }
       rac14le ulerac7{20}, vle1
       	ext{ has a fixed-power root deficit.}}               	ag{8}
]

There is no remaining hypothesis (q=n^{o(1)}) in (8).

This theorem is conditional only on the standard carrier setup already
shared by the rank-three program: critical total coefficient volume,
the high-shell reduction, and the global total-gcd/coset pruning.  It
does not assert that an arbitrary scalar counterexample furnishes such a
carrier.

## 5. Consequence for A06

Together with the short-axis exit (v+4u<2), (8) removes the entire
low-(u) part of the residual polytope found in
`a06-anisotropic-residual-polytope.md`.

The remaining workstream can therefore assume
[
                         u>rac7{20}.                         	ag{9}
]
The only physical case not already covered by the dominant-face
staircases is when the shortest coefficient axis is the unique global
physical primary while the ((b,v))-face lies just below the critical
(n^6) physical scale.  That is now the sole A06 target.
