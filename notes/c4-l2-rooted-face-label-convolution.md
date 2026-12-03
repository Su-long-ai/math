# C4 / ℓ=2: rooted face-label convolution is the exact joint-curl carrier

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED exact finite-multiplicity encoding and additive-convolution formula for one Hamiltonian joint curl. The unrestricted (ell=2) count remains OPEN on the broad convolution after the current menu and critical-lane cuts.

The current short branch retains three switched levels, six broad hollow rooted books, and three genuine ordinary/quadratic Hamiltonian curls.  This note rewrites one such joint curl in a form that uses only **two true four-root faces sharing one actual anchor edge**.

The point is not another bound by itself.  It identifies the correct local measure on which any variable-horizontal restriction, additive-energy, or weighted switch theorem has to act.

Fix the physical edge (01).  The two other physical vertices (2,3) give two six-root triangular faces
[
012,qquad 013.
]
After exposing the actual selected root pair on edge (01), each face is encoded by one two-dimensional lower-moment label with only (M^{o(1)}) multiplicity.  The Hamiltonian joint curl around
[
0-2-1-3-0
]
is exactly the difference of these two labels.

---

## 1. Root notation and the anchored face labels

Work in depressed coordinates
[
P(X)=X^3+kappa X.
]
Orient the (K_4) edges increasingly.  For edge (ij) let
[
(x_{ij},y_{ij})in A^2,
qquad
P(y_{ij})-P(x_{ij})=v_j-v_i,
]
and put
[
J_{ij}=y_{ij}-x_{ij},
qquad
Q_{ij}=y_{ij}^2-x_{ij}^2.
]

Fix the actual ordered anchor pair
[
(x_{01},y_{01})
]
and its nonzero physical score
[
h:=v_1-v_0=P(y_{01})-P(x_{01}).
	ag{1}
]

For (kin{2,3}), define the anchored face label
[
oxed{
Lambda_k=(H_k,K_k)
:=
(J_{0k}-J_{1k}, Q_{0k}-Q_{1k}).
}
	ag{2}
]

The two edge score differences in face (01k) satisfy
[
(v_k-v_0)-(v_k-v_1)=h.
]
Therefore the four non-anchor roots on edges (0k,1k) obey
[
(y_{0k}-x_{0k})-(y_{1k}-x_{1k})=H_k,
]
[
(y_{0k}^2-x_{0k}^2)-(y_{1k}^2-x_{1k}^2)=K_k,
	ag{3}
]
and, after removing the linear term of (P),
[
(y_{0k}^3-x_{0k}^3)-(y_{1k}^3-x_{1k}^3)
=
h-kappa H_k.
	ag{4}
]

Thus (Lambda_k), together with the already fixed exact anchor score (h), is the complete degree-one/degree-two/degree-three moment label of the four non-anchor roots of that face.

The hollow twelve-root carrier guarantees that these four roots are pairwise distinct and are also distinct from the anchor roots.

---

## 2. One anchored face label has only (M^{o(1)}) true root lifts

Fix
[
h
e0,qquad (H,K)inmathbb Z^2.
]

Consider an ordered four-root solution
[
(a,b;c,d)
]
of the three signed moment equations
[
a-b-c+d=H,
]
[
a^2-b^2-c^2+d^2=K,
]
[
a^3-b^3-c^3+d^3=h-kappa H,
	ag{5}
]
on the all-four-distinct branch.

The standard four-root resultant identity gives
[
H^4+3K^2
-4H(h-kappa H)
=
12(a-c)(a-d)(b-c)(b-d)
	ag{6}
]
up to the fixed orientation convention.

The right side is nonzero on the all-distinct branch.  Hence the four cross differences have only (M^{o(1)}) divisor patterns.

For each such pattern the roots are determined up to common translation.  If (H
e0), translating all four roots by (s) changes the quadratic defect by
[
Kmapsto K+2Hs,
]
so the fixed (K) determines the translation.  If (H=0), then (6) implies (K
e0) because the right side is nonzero, and translating changes the cubic defect by
[
Cmapsto C+3Ks,
]
so the fixed cubic subtotal determines the translation.

Consequently
[
oxed{
m_h(H,K)
:=
#{	ext{all-distinct ordered face quadruples with label }(H,K)}
le M^{o(1)}.
}
	ag{7}
]

The same bound holds after imposing the actual hollow-face, root-privacy, translated-block, or anchor-disjointness restrictions.

---

## 3. The Hamiltonian joint curl is exactly a label difference

For the Hamiltonian cycle
[
0-2-1-3-0
]
the current branch uses
[
C^J_0
=
J_{02}-J_{12}+J_{13}-J_{03},
]
[
C^Q_0
=
Q_{02}-Q_{12}+Q_{13}-Q_{03}.
]

By (2),
[
oxed{
(C^J_0,C^Q_0)
=
Lambda_2-Lambda_3.
}
	ag{8}
]

So the joint curl is not merely an abstract six-edge coordinate.  It is the additive displacement between two true four-root face labels living over the **same actual anchor edge** and the same nonzero cubic subtotal (h).

This is the variable-horizontal information that disappears if one sums out the degree-one and degree-two moments separately.

---

## 4. A rooted face-label measure

For one actual ordered anchor pair
[
e=(x_{01},y_{01})
]
define the nonnegative integer measure
[
mu_e(H,K)
]
to count the admissible all-distinct four-root realizations of one hollow face (01k) with lower-moment label ((H,K)), keeping whichever current root-private/hollow cuts are desired.

By (7),
[
oxed{
|mu_e|_inftyle M^{o(1)}.
}
	ag{9}
]

Its total mass is at most the actual scalar autocorrelation at the anchor score:
[
|mu_e|_1
le R_h,
qquad
h=P(y_{01})-P(x_{01}),
	ag{10}
]
up to the standard bounded score multiplicities.  Indeed a face realization is exactly a pair of physical chords whose score difference is (h).

The high hollow rooted-book pruning gives a different lower statement: on every retained selected anchor edge there are
[
gg M^{-o(1)}U/sqrt n
]
distinct admissible face marks, hence at least that many occupied face labels after the bounded fibre (7).

---

## 5. Exact convolution upper for C4s rooted at one anchor edge

Take a canonical hollow (C_4) and root it at edge (01).  Its two faces (012,013) provide labels
[
Lambda_2,Lambda_3.
]

Once the two actual face quadruples are fixed, the physical values
[
v_2-v_0,qquad v_3-v_0
]
are known from the selected edge (02) and (03) root pairs.  Hence the remaining diagonal physical score
[
v_3-v_2
]
is fixed and nonzero.

The selected edge (23) then has only
[
M^{o(1)}
]
actual ordered root-pair lifts by the nonzero cubic chord divisor bound.  All six translate-block offsets are forced afterwards.

Therefore, for a fixed joint curl
[
cinmathbb Z^2,
]
the number of canonical hollow lifts rooted at (e) and satisfying
[
(C^J_0,C^Q_0)=c
]
is at most
[
oxed{
M^{o(1)}
sum_{lambdainmathbb Z^2}
mu_e(lambda)mu_e(lambda-c).
}
	ag{11}
]

Summing over actual ordered anchor pairs,
[
oxed{
N_{m hollow}(C_0=c)
le
M^{o(1)}
sum_{e}
(mu_e*widetilde{mu_e})(c),
}
	ag{12}
]
where
[
widetilde{mu_e}(x)=mu_e(-x).
]

This is a literal additive convolution on the two-dimensional true lower-moment label plane.

No switch level has been summed or replaced here; any current mask on the three positive switch levels may be retained inside the left side of (11)--(12).

---

## 6. The global (L^1) size of the face measures is already controlled

Let (r_{m root}(h)) denote the number of actual ordered anchor root pairs with
[
P(y)-P(x)=h.
]
For nonzero (h),
[
r_{m root}(h)le M^{o(1)}.
]

For every anchor with score (h), (10) gives (|mu_e|_1le R_h).  Hence
[
sum_e|mu_e|_1
le
M^{o(1)}sum_{h
e0}R_h.
	ag{13}
]
The positive scalar autocorrelation satisfies
[
sum_hR_hle n^4
]
with the repository's bounded score multiplicities. Therefore
[
oxed{
sum_e|mu_e|_1
le M^{o(1)}n^4.
}
	ag{14}
]

This is the correct global mass normalization for the rooted face-label carrier.

The trivial (L^infty)-times-(L^1) estimate still permits sixth scale after summing all curl values; that is consistent with the Singer support-level no-go.  A closure must exploit the **distribution of the convolution in (c)** together with the three high switch levels or the tangent/switch critical geometry.

---

## 7. Recovery of the fixed-curl (n^4) theorem from the convolution picture

Equation (12) is compatible with the stronger global fixed-curl theorem already proved in the three-switch/six-curl checkpoint:
[
N_{m hollow}(C_0=c)
ll M^{o(1)}n^4.
	ag{15}
]

Indeed fixing (c=(A,B)) means the eight roots from the two faces satisfy fixed degree-one, degree-two and degree-three signed moments, so the degree-three Vinogradov mean-value bound gives (15) directly.

Thus (12) is not meant to re-prove (15) more sharply.  Its value is that it exposes the **anchored additive convolution structure** which (15) hides.

For a menu (mathcal M),
[
sum_{cinmathcal M}
N_{m hollow}(C_0=c)
ll
M^{o(1)}n^4|mathcal M|,
]
so (|mathcal M|le U^2/n^3) is paid as before.

The unresolved branch has broad support in this convolution for all three Hamiltonian anchor choices.

---

## 8. Exact new target

After the current cuts, a bad private-(C_4) family forces, on a positive share of the switch-closed minimal dyad:

1. all three positive switch levels high;
2. all six hollow rooted books broad;
3. for each of the three Hamiltonian cycles, the corresponding rooted face-label autocorrelation
   [
   sum_emu_e*widetilde{mu_e}
   ]
   is spread over more than (U^2/n^3) joint-curl values;
4. every zero tangent bracket is already paid;
5. the remaining critical geometry is either genuine all-nonzero tangent-Ceva or the (3	imes3) switch-coordinate rank drop.

So the generic broad-curl successor can now be stated without reference to an opaque six-edge state:

> **Weighted rooted face-label energy target.**  
> Prove a target-scale upper for the part of
> [
> sum_e(mu_e*widetilde{mu_e})(c)
> ]
> that simultaneously lies on the three high switched scalar fibres, retaining the actual hollow masks; or show that any failure forces the genuine Ceva / switch-critical carriers.

This is the exact variable-horizontal positive carrier.  A theorem that first sums out either component of ((H,K)) returns to the shifted cubic-moment barrier.

**Main scalar theorem remains OPEN.**
