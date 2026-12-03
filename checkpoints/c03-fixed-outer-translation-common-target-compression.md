# C03 checkpoint 117 — fixed outer exact translation forces a large common-target relative-label fibre between two partners

**Branch:** research/c03-normalization-audit  
**Issue:** #24  
**Status:** PROVED combinatorial compression of C04's fixed-\(U_*\) correspondence branch. Scalar eighth remains OPEN at classification of the resulting cross-center all-boundary relative-label fibre.

C04 checkpoint 88 has a terminal branch in which one literal exact outer score translation
\[
U_*
\]
is used by many distinct partner center-pairs.

For each retained partner \(f\), its left popular-shift correspondence graph contains
\[
K^{1-\varepsilon-o(1)}
\]
physical outer pairs
\[
(s,s')
\]
satisfying simultaneously
\[
S(s')-S(s)=U_*
\tag{1}
\]
and
\[
\ell_{e_0}(s)\ell_f(s')^{-1}=a_f.
\tag{2}
\]

The synchronized CRT strip has injective exact upper score:
different q-columns have different literal exact scores \(S\).

Therefore (1) is not an arbitrary dense bipartite relation.  It is a subset of one fixed partial matching
\[
\mathcal M_{U_*}
=
\{(s,s'):S(s')=S(s)+U_*\},
\tag{3}
\]
whose size is at most \(K^{1+o(1)}\).

If
\[
F\ge K^{\delta-o(1)}
\]
partners each use
\[
K^{1-\varepsilon-o(1)}
\]
edges of this same matching, then there exist two distinct partners
\[
f\ne g
\]
whose edge sets intersect in
\[
\boxed{
K^{1-2\varepsilon-o(1)}
}
\tag{4}
\]
common physical outer pairs.

For every common edge \((s,s')\), equations (2) for \(f\) and \(g\) give
\[
\boxed{
\ell_f(s')\ell_g(s')^{-1}
=
a_f^{-1}a_g,
}
\tag{5}
\]
independent of the outer record \(s'\).

Thus the fixed-\(U_*\) branch compresses to the following finite-field/arithmetic object:

\[
\boxed{
\text{two fixed distinct center-pair states }f,g
+
K^{1-o(1)}\text{ common physical target records }s'
+
\text{one fixed all-boundary relative one-port label.}
}
\tag{6}
\]

The same argument holds on the right port for a fixed exact translation \(V_*\).

This is strictly stronger than the original popular-shift star:

- both source states \(f,g\) are now fixed;
- the target records themselves are shared, not merely paired by a correspondence;
- one full relative \((\zeta,\nu)\)-type group value is constant across a near-linear target family;
- all targets remain literal exact-\(h\) records in the same root-private synchronized CRT strip.

Hence the next theorem on C04 Branch C is no longer a many-partner incidence problem. It is a **cross-center all-boundary constant-relative-label fibre theorem**, with exact-\(h\) companion provenance.

---

## 1. Fixed-\(U_*\) relation is a matching

Let
\[
\mathcal B=\{R_C:C\in J\}
\]
be the canonical synchronized outer book.

C04 checkpoint 88 records:
\[
S(R_C)\bmod q=C.
\]

The q-columns \(C\) are distinct, hence
\[
\boxed{
R_C\mapsto S(R_C)
\text{ is injective on }\mathcal B.
}
\tag{7}
\]

Fix one integer \(U_*\).

For one source record \(s\in\mathcal B\), there is at most one
\[
s'\in\mathcal B
\]
with
\[
S(s')=S(s)+U_*,
\]
because the exact score map is injective.

Likewise one \(s'\) has at most one predecessor.

Therefore \(\mathcal M_{U_*}\) in (3) is a matching and
\[
\boxed{
|\mathcal M_{U_*}|\le K^{1+o(1)}.
}
\tag{8}
\]

No label geometry is used here.

---

## 2. Many partner correspondence graphs occupy one common matching

Let
\[
\mathcal F
\]
be a C04 fixed-\(U_*\) partner substar of size
\[
|\mathcal F|=F\ge K^{\delta-o(1)}.
\tag{9}
\]

For every
\[
f\in\mathcal F
\]
put
\[
E_f
=
\left\{
(s,s')\in\mathcal M_{U_*}:
\ell_{e_0}(s)\ell_f(s')^{-1}=a_f
\right\}.
\tag{10}
\]

C04 Branch C supplies
\[
\boxed{
|E_f|\ge K^{1-\varepsilon-o(1)}.
}
\tag{11}
\]

For each matching edge
\[
e\in\mathcal M_{U_*}
\]
let
\[
d_e
=
\#\{f\in\mathcal F:e\in E_f\}.
\]

The total partner-edge incidence is
\[
I
=
\sum_e d_e
=
\sum_f|E_f|
\ge
F K^{1-\varepsilon-o(1)}.
\tag{12}
\]

---

## 3. Second moment forces two partners to share almost all of the matching scale

By Cauchy and (8),
\[
\sum_e d_e^2
\ge
\frac{I^2}{|\mathcal M_{U_*}|}
\ge
F^2 K^{1-2\varepsilon-o(1)}.
\tag{13}
\]

But
\[
\sum_{f,g\in\mathcal F}
|E_f\cap E_g|
=
\sum_e d_e^2.
\tag{14}
\]

So the average ordered partner-pair intersection is at least
\[
K^{1-2\varepsilon-o(1)}.
\tag{15}
\]

The diagonal contribution is
\[
\sum_f|E_f|
\le
F K^{1+o(1)}.
\tag{16}
\]

If
\[
F\ge K^{\delta-o(1)}
\]
and \(\varepsilon\) is chosen sufficiently smaller than \(\delta\), then
\[
F^2K^{1-2\varepsilon}
\gg
FK,
\]
so the diagonal cannot account for (13).

Therefore there exist
\[
\boxed{
f\ne g
}
\]
with
\[
\boxed{
|E_f\cap E_g|
\ge
K^{1-2\varepsilon-o(1)}.
}
\tag{17}
\]

More generally, a positive \(K^{-o(1)}\) fraction of the pair-incidence second moment lies off the diagonal.

---

## 4. Common edges give a constant cross-center relative label

Take
\[
(s,s')\in E_f\cap E_g.
\]

Then
\[
\ell_{e_0}(s)\ell_f(s')^{-1}=a_f
\tag{18}
\]
and
\[
\ell_{e_0}(s)\ell_g(s')^{-1}=a_g.
\tag{19}
\]

Eliminate the common anchor label:
\[
a_f\ell_f(s')
=
a_g\ell_g(s').
\]

Hence
\[
\boxed{
\ell_f(s')\ell_g(s')^{-1}
=
a_f^{-1}a_g.
}
\tag{20}
\]

The right side depends only on the two fixed partner center-pairs, not on \(s'\).

Since \(\mathcal M_{U_*}\) is a matching, distinct common edges have distinct second endpoints \(s'\).

Therefore (17) yields
\[
\boxed{
K^{1-2\varepsilon-o(1)}
}
\]
distinct physical outer target records satisfying one fixed cross-center relative label (20).

All these targets remain in the same synchronized exact-\(h\) strip.

---

## 5. Why this is stronger than the all-boundary high-energy counterexample

C08's all-boundary no-go shows that a two-dimensional target family can have high relative energy and a large fixed-phase slice.

It does **not** exhibit a near-linear family on which the full two-coordinate relative label
\[
(\Delta\zeta,\Delta\nu)
\]
is literally constant for one fixed pair of source states.

Checkpoint 117 produces exactly that stronger configuration on the fixed-\(U_*\) terminal branch.

So a theorem of the form
\[
\boxed{
f,g,\text{ full relative label fixed}
\Longrightarrow
M^{o(1)}
\text{ exact-}h\text{ target records}
}
\tag{21}
\]
outside explicit bounded-degree source resonances would immediately pay Branch C.

If (21) fails, the resulting positive-dimensional cross-center relative-label component is itself the next exact carrier to classify and, after characteristic-zero lifting, is eligible for C02's terminal rich-curve payment.

---

## 6. Right-port analogue and fixed translation pair

If C04's corrected Branch C1 fixes a pair
\[
(U_*,V_*),
\]
then the same argument can be applied independently on both companion ports.

Thus one can extract partner pairs with

- a near-linear common left-target family carrying fixed relative left label;
- and, after a second averaging/refinement if compatible, a near-linear common right-target family carrying fixed relative right label.

This checkpoint does not claim that the same partner pair is automatically obtained on both ports; C04 correctly warns that sequential polynomial pigeonholes can shrink the partner family.

The safe statement is the one-port compression (17)--(20), which already produces a much narrower algebraic target.

---

## 7. Interaction with the fixed-\(D\) center branch

If the center star is simultaneously in C01's internally critical fixed-\(D\) branch, then the pair \(f,g\) in (17) also satisfies

\[
\boxed{
D(f)=D(g)=D.
}
\tag{22}
\]

So the strongest terminal branch becomes:

\[
\boxed{
\begin{array}{l}
\text{two fixed center-pair states }f,g,\\
\text{same exact center carry }D,\\
\text{one fixed exact outer translation }U_*,\\
K^{1-o(1)}\text{ shared exact-}h\text{ targets},\\
\text{one constant cross-center physical relative label.}
\end{array}
}
\tag{23}
\]

This is a bounded-complexity characteristic-zero/fixed-residue configuration and is the cleanest candidate for direct resultant elimination.

---

## 8. Verdict

**PROVED:** C04's fixed exact outer-translation branch forces two distinct partner center states to share a near-linear family of identical physical target records.

**PROVED:** on that family the full cross-center one-port group label is constant.

**NEXT:** classify the all-boundary constant-relative-label fibre under exact-\(h\) companion provenance; generic bounded fibre would close the branch, while a positive-dimensional component is the exact carrier to lift/pay.
