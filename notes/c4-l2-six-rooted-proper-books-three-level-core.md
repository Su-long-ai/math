# C4 / ℓ=2: six rooted proper books on the three-level hollow core

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** verified positive reduction; the unrestricted scalar eighth and the full ℓ=2 code bound remain OPEN.

This note strengthens the current short private-rectangle residual.  It is deliberately positive and type-correct: no CP20 same-record operator identification is used.

Inputs:
- `support-hollow-translation-tetrahedra-three-physical-levels.md`;
- `support-hereditary-private-rectangles-two-arc-blockers.md`;
- `support-induced-true-score-necklace-with-holes.md`;
- `support-induced-necklace-witness-half-moment-transfer.md`;
- `support-native-five-root-singular-modular-crt-and-rectangle-gate.md`.

The new point is that the proper-secant pruning can be rooted at the **actual selected two-root witness on every one of the six tetrahedron edges**, not merely at the two unrooted same-shore differences of one rectangle orientation.

## 1. Rooted proper books

Write (S=P(A)), (V=(S-S)\setminus\{0\}), (|A|=n).  Consider one hereditary-private normalized (C_4) code with four physical positions
[
(v_0,v_1,v_2,v_3)
]
and choose one twelve-score-distinct hollow lift.  For an oriented edge (ij), let
[
h_{ij}=v_j-v_i=P(a_{ij})-P(b_{ij})
]
be the **actual ordered root pair selected by this lift** on that edge.

For a fixed ordered root pair ((a,b)), (a\ne b), with (h=P(a)-P(b)\ne0), define the rooted proper book
[
\mathcal D_{a,b}(h)
]
to be the set of integer marks (d) for which there are four roots (c_1,c_2,c_3,c_4\in A) such that

[
d=P(c_1)-P(c_2),\qquad d-h=P(c_3)-P(c_4),
]

and the six roots
[
a,b,c_1,c_2,c_3,c_4
]
are pairwise distinct.  Only the mark (d) is counted, not the number of its witnessing four-tuples.

This is a rooted version of the proper-face count in the hollow-tetrahedron note.

## 2. Fixed rooted edge: two book marks determine the normalized tetrahedron

Fix an oriented edge (ij), put (v_i=0), (v_j=h), and let (k,l) be the other two vertices.  Set
[
d_k=v_k-v_i,qquad d_l=v_l-v_i.
]

Because the chosen hollow lift has twelve distinct actual scores, each of the two triangular faces (ijk) and (ijl) is a proper six-root face using the **same selected root pair** ((a_{ij},b_{ij})) on (ij).  Hence
[
d_k,d_l\in\mathcal D_{a_{ij},b_{ij}}(h).
]

Conversely, once the oriented rooted edge ((a,b)), hence (h), and the two distinct marks (d_k,d_l) are given, the normalized four physical positions are
[
0, h, d_k, d_l.
]
Thus the normalized (K_4) code is determined up to the constant choice interchanging (k,l) and the fixed finite orientation convention.  No ancestor scalar, block translate, or extra witness label is free at this stage.

Therefore, for one fixed ordered root pair ((a,b)), the number of normalized hollow codes whose selected (ij)-edge is rooted at ((a,b)) and satisfies
[
|\mathcal D_{a,b}(h)|\le T
]
is
[
O(T^2).
\tag{1}
]

This argument counts distinct normalized codes.  Multiple possible hollow lifts of one code cause no loss: choose one canonical lift, for example the lexicographically first ordered twelve-root lift, before applying (1).

## 3. Six-edge rooted pruning at the exact short-code budget

There are at most (n(n-1)) ordered root pairs.  Apply (1) to each of the six edge positions of the canonical hollow lift.  The union of codes for which **some** selected edge root pair has rooted proper degree at most (T) is therefore

[
O(n^2T^2).
\tag{2}
]

The constant absorbs the six edges and all orientation conventions.

On a hard dyad (R_t\asymp U), choose
[
T=c\,U/\sqrt n.
]
Then (2) is
[
O(c^2 nU^2),
]
which is exactly the (ell=2) target scale
[
\mathcal I_2(U)\ll M^{o(1)}nU^2.
]

Hence, after paying an arbitrarily small fixed share of the short-code budget, every surviving canonical hollow lift may be required to satisfy simultaneously, on **all six selected actual root pairs**,
[
|\mathcal D_{a_{ij},b_{ij}}(h_{ij})|
   > c\,U/\sqrt n.
\tag{3}
]

This is strictly stronger information than retaining only high unrooted (D(h)) and (D(g)) for the two shores of the original orientation.

## 4. Combine with the three positive rectangle orientations

The hollow-translation tetrahedron supplies the three opposite-edge matchings.  Let their nonzero positive levels be
[
t_0=t,qquad t_1,qquad t_2.
]
The original code is recovered, up to a fixed finite ordering ambiguity, from either switched rectangle.

The existing switched-level count gives
[
#\{\text{codes with }0<R_{t_r}\le H\}
   \ll Hn^4
]
for either (r=1,2).  Taking
[
H=c\,U^2/n^3
]
again costs only
[
O(c nU^2).
]

Therefore the genuinely unclosed (ell=2) positive core can be taken to satisfy **simultaneously**
[
R_{t_0}\asymp U,qquad
R_{t_1},R_{t_2}>c\,U^2/n^3,
\tag{4}
]
and the six rooted-book lower bounds (3).

No same-prime inheritance is asserted.  The exact (15255\mapsto(-2163,422)) pure-cube fixture remains the warning that the old divisor prime can disappear under both switches.

## 5. Each surviving rooted book is also broad in genuine raw two-moment labels

Fix one surviving selected edge pair ((a,b)) and (h=P(a)-P(b)).  For every (d\in\mathcal D_{a,b}(h)), select one canonical proper four-root witness.  The two non-anchor chords give a four-root moment vector
[
(H,Q,h),
]
where (H) and (Q) are its ordinary and quadratic defects and the cubic subtotal is the fixed nonzero (h).

The elementary (ell=2) moment-curve argument in
`support-induced-necklace-witness-half-moment-transfer.md`
shows that on the six-distinct branch a fixed joint label ((H,Q,h)) has only (M^{o(1)}) true representations.  Consequently (3) implies that each of the six selected root pairs carries at least
[
M^{-o(1)}U/\sqrt n
\tag{5}
]
distinct genuine lower-moment labels.

Thus the remaining short branch is not merely a high-proper-secant code.  It is a **six-book broad raw-moment hollow code on three non-small positive levels**.

## 6. What this rules out, and what it does not

Paid immediately:
1. any hollow code having one selected actual secant with rooted proper book (\ll U/\sqrt n);
2. any code whose first or second switched positive level has (R\ll U^2/n^3);
3. after (5), any proposed successor that treats one of the six actual secants as supporting only a subpower exact raw ((H,Q)) menu.

Not proved:
- a bound for the six simultaneously broad books;
- a same-prime signed lower after switching;
- an affine lower-moment prediction of the kind required by `support-private-rectangle-affine-moment-completion.md`;
- any CP20 Fourier placement of a same-record companion derivative.

The three-level positive switch therefore does **not** by itself supply the missing native raw-moment predictor.  Its lawful use is the residual (3)--(5).

## 7. Exact successor

The next useful statement must exploit **compatibility among several of the six broad rooted books**, rather than another one-edge estimate.

Two sufficient successors are now sharply typed.

### A. Two-book coupling

For one opposite pair of selected edges, prove that a target-scale share of the surviving codes places the corresponding two raw-label books in a kernel of operator norm
[
B\ll U^2/n^3.
]
Then the existing two-arc moment-curve transfer pays the whole (ell=2) target.

### B. Rooted-book cap

Any uniform improvement
[
|\mathcal D_{a,b}(P(a)-P(b))|
   \ll M^{o(1)} n^{1+\theta}
]
kills the residual whenever
[
U\gg n^{3/2+\theta+o(1)}.
]
In particular a near-linear rooted proper-book theorem would close every (U\ge n^{3/2+o(1)}) short branch.

For lower (U), the useful object is the compatibility graph of the six rooted books together with the two switched levels in (4); returning to a single clean divisor prime loses information already shown to be insufficient.
