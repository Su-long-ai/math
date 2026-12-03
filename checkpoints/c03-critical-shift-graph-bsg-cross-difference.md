# C03 checkpoint 116 — critical-shift density gives pairwise small cross-difference on each physical port

**Branch:** research/c03-normalization-audit  
**Issue:** #24  
**Status:** PROVED graph-BSG strengthening of checkpoint 115. Scalar eighth remains OPEN at synchronized exact-\(h\) classification / exact-carrier extraction.

Checkpoint 115 used the near-maximal critical shift menu to prove that every participating one-port label set has near-maximal relative energy and therefore contains a large small-doubling subset.

The CP70/73 structure gives more than four independent energy statements.

For one retained partner \(f\), the **same actual critical shift set**
\[
\mathcal A_f\subset G_q,
\qquad
|\mathcal A_f|=K^{1-o(1)},
\]
supports
\[
A_f(a)=K^{1-o(1)}
\]
left-port correspondences for every \(a\in\mathcal A_f\), and
\[
B_f(a)=K^{1-o(1)}
\]
right-port correspondences for the inverse shift.

Hence the left anchor/partner label sets contain a dense bipartite graph whose **restricted group-difference set** has only \(K^{1+o(1)}\) values. After removing the subpower point-fibre multiplicity, the graph has
\[
K^{2-o(1)}
\]
distinct label-pair edges.

The asymmetric graph Balog--Szemerédi--Gowers theorem therefore gives
\[
\boxed{
A_L'\subset L_{e_0},\qquad
B_L'\subset L_f,
}
\]
with
\[
|A_L'|,|B_L'|=K^{1-o(1)}
\]
and
\[
\boxed{
|A_L'(B_L')^{-1}|
=
K^{1+o(1)}.
}
\tag{1}
\]

Likewise on the right port there are
\[
A_R'\subset R_{e_0},
\qquad
B_R'\subset R_f
\]
of size \(K^{1-o(1)}\) with
\[
\boxed{
|A_R'(B_R')^{-1}|
=
K^{1+o(1)}.
}
\tag{2}
\]

By Ruzsa triangle,
\[
|A_L'(A_L')^{-1}|,
\ |B_L'(B_L')^{-1}|,
\ |A_R'(A_R')^{-1}|,
\ |B_R'(B_R')^{-1}|
=
K^{1+o(1)}.
\tag{3}
\]

Thus the terminal CP73 obstruction is not merely four unrelated approximate-group-like one-port sets.  On each physical port, the anchor and partner occupy **two large translates/cosets of one common subpower-doubling direction**, in the precise Ruzsa sense of (1)--(3).

This is the correct structural input for carrier extraction: it retains which anchor labels correspond to which partner labels, instead of forgetting the CP70 incidence graph after passing to self-energy.

---

## 1. Left critical correspondence graph

Let
\[
X=L_{e_0},\qquad Y=L_f
\]
denote the multisets of physical left-port labels.  The one-port point-fibre theorem gives
\[
m_X(x),m_Y(y)\le D,\qquad D=M^{o(1)},
\]
and total masses
\[
|X|_{\rm mult},|Y|_{\rm mult}=K^{1+o(1)}.
\]

For \(a\in G_q\), CP70's left correlation is
\[
A_f(a)
=
\#\{(s,s'):
\ell_{e_0}(s)\ell_f(s')^{-1}=a\}.
\tag{4}
\]

C01's broad-shift theorem provides a set
\[
\mathcal A_f,
\qquad
|\mathcal A_f|=K^{1-o(1)},
\tag{5}
\]
such that
\[
A_f(a)\ge K^{1-o(1)}
\qquad(a\in\mathcal A_f).
\tag{6}
\]

Therefore the physical leaf-pair graph
\[
E_L
=
\{(s,s'):
\ell_{e_0}(s)\ell_f(s')^{-1}\in\mathcal A_f\}
\]
has
\[
\boxed{
|E_L|=K^{2-o(1)}.
}
\tag{7}
\]

Every edge difference lies in
\[
\mathcal A_f,
\]
whose cardinality is
\[
K^{1+o(1)}.
\]

---

## 2. Deduplicate physical labels at only subpower cost

Map \(E_L\) to the graph of distinct label pairs
\[
\overline E_L
\subset
\operatorname{supp}X\times\operatorname{supp}Y.
\]

One ordered label pair \((x,y)\) has at most
\[
D^2=M^{o(1)}
\]
physical preimages.

Hence
\[
\boxed{
|\overline E_L|
\ge
D^{-2}|E_L|
=
K^{2-o(1)}.
}
\tag{8}
\]

Also
\[
|\operatorname{supp}X|,
|\operatorname{supp}Y|
=
K^{1+o(1)}
\tag{9}
\]
by the same point-fibre bound.

The restricted difference set of \(\overline E_L\) satisfies
\[
\boxed{
\{xy^{-1}:(x,y)\in\overline E_L\}
\subseteq\mathcal A_f,
}
\tag{10}
\]
and hence has cardinality
\[
K^{1+o(1)}.
\]

So (8)--(10) are exactly the dense-graph small-restricted-difference hypotheses of asymmetric graph BSG.

---

## 3. Graph BSG consequence

Use the standard asymmetric graph Balog--Szemerédi--Gowers theorem in the finite abelian group
\[
G_q=\mathbf F_q\times\mathbf F_q^\times.
\]

The graph density in (8) is
\[
K^{-o(1)}
\]
inside two \(K^{1+o(1)}\)-sized vertex sets, and its restricted difference set has size
\[
K^{1+o(1)}.
\]

Therefore there exist
\[
A_L'\subseteq \operatorname{supp}X,
\qquad
B_L'\subseteq \operatorname{supp}Y
\]
with
\[
\boxed{
|A_L'|,|B_L'|
=
K^{1-o(1)}
}
\tag{11}
\]
and
\[
\boxed{
|A_L'(B_L')^{-1}|
=
K^{1+o(1)}.
}
\tag{12}
\]

All losses are polynomial functions of a subpower parameter, hence remain \(K^{o(1)}\).

No chosen absolute shift is introduced.

---

## 4. Right port

The same critical set satisfies
\[
B_f(a)\ge K^{1-o(1)}
\qquad(a\in\mathcal A_f),
\]
where the right correspondence uses \(a^{-1}\).

Inversion is a bijection of \(G_q\).  Repeating Sections 1--3 gives
\[
A_R'\subset R_{e_0},
\qquad
B_R'\subset R_f
\]
with
\[
|A_R'|,|B_R'|=K^{1-o(1)}
\tag{13}
\]
and
\[
\boxed{
|A_R'(B_R')^{-1}|
=
K^{1+o(1)}.
}
\tag{14}
\]

---

## 5. Individual small doubling follows without another BSG step

Ruzsa's triangle inequality gives, for finite nonempty sets,
\[
|AA^{-1}|
\le
\frac{|AB^{-1}|^2}{|B|}.
\]

Apply it to (11)--(12):
\[
|A_L'(A_L')^{-1}|
\le
\frac{|A_L'(B_L')^{-1}|^2}{|B_L'|}
=
K^{1+o(1)}.
\tag{15}
\]

Symmetrically,
\[
|B_L'(B_L')^{-1}|
=
K^{1+o(1)}.
\tag{16}
\]

The same holds on the right.

Thus checkpoint 115's self-energy conclusion is recovered, but now as a consequence of the stronger pairwise alignment.

---

## 6. What “common direction” means here

Equation (12) is the type-safe form of saying that the anchor and partner left-port label sets lie in the same approximate-group direction.

It does **not** claim the existence of an actual subgroup or a unique coset.

What is proved is:

\[
\boxed{
\text{two near-full physical label subsets have a near-minimal cross-difference set.}
}
\tag{17}
\]

This is invariant under translating either set and is exactly the quantity seen by CP70's correlation shift.

The right port has the analogous statement.

So any physical terminal countermodel must realize simultaneous left/right pairwise approximate-group alignment, with inverse shifts, while preserving:

- one common exact nonzero level \(h\);
- synchronized CRT provenance;
- the fixed p-row pair;
- root privacy;
- and the complete two-port word constraint.

That is substantially narrower than an arbitrary all-boundary high-energy set.

---

## 7. Fixed-\(D\) branch is especially rigid

C01's two-stage exact-carry dichotomy has a branch in which one literal exact translation
\[
D
\]
already supports a \(K^{1-o(1)}\) Cauchy-critical center matching.

Applying CP70/73 and the present checkpoint **inside that one fixed-\(D\) class** gives (11)--(14) while simultaneously keeping:

\[
\boxed{
\tau,\quad D,\quad h,\quad
\text{p-row pair}
}
\tag{18}
\]
fixed.

Hence on the fixed-\(D\) terminal branch the physical inverse is now:

> one fixed exact center translation + one fixed synchronized CRT strip + one anchor/partner center pair supports pairwise small-cross-difference outer label sets on both ports.

This is the cleanest branch on which to seek characteristic-zero carrier extraction.

---

## 8. Exact next target

The remaining theorem should use the physical companion map, not another abstract BSG step.

A sufficient form is:

> On one exact-\(h\), fixed-p-row synchronized book, if two center states \(e_0,f\) with fixed exact \(D\) admit
> \[
> |A_L'(B_L')^{-1}|,\ |A_R'(B_R')^{-1}|
> =
> K^{1+o(1)}
> \]
> for \(K^{1-o(1)}\)-sized physical outer subsets, then a \(K^{1-\eta}\) subfamily of outer records lies on one bounded-degree characteristic-zero carrier.

By C02's terminal cross-prime threshold, any such power-rich carrier is already paid.

The alternative is a physical counterfamily realizing simultaneous left/right approximate-group alignment; that would demonstrate sharpness of the absolute-shift route and redirect the proof to integer-carry geometry.

---

## 9. Verdict

**PROVED:** critical shift density gives a dense restricted-difference graph, hence large anchor/partner subsets with subpower **cross-difference** on each port.

**STRONGER THAN checkpoint 115:** the approximate-group structure is pairwise aligned across the anchor and partner; it is not merely four independent self-energy conclusions.

**NEXT:** exploit exact-\(h\) companion coupling and fixed-\(D\) arithmetic to extract/pay a characteristic-zero carrier.
