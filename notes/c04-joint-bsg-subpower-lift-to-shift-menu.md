# C04 checkpoint 101 — joint score-label BSG improves the lift-to-shift menu from K^epsilon to subpower on a dense physical carrier

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED dense subpower almost-functional exact-translation -> physical-label coupling on the C01 joint-code BSG carrier. Scalar eighth remains OPEN at cubic classification of the resulting many-direction physical correspondence.

C02 previously extracted, for every fixed small constant \(\varepsilon>0\), a dense graph on which one exact CRT lift vector has at most
\[
K^{\varepsilon+o(1)}
\]
critical group shifts.

C01's later joint score-label BSG theorem is stronger on its retained physical subsets.

Let
\[
X,\ Y
\]
be the \(K^{1-o(1)}\)-sized physical record sets supplied there, and put
\[
\Xi_0(x)=(S(x),\ell_{e_0}(x)),
\qquad
\Xi_1(y)=(S(y),\ell_f(y)).
\]

Then
\[
\boxed{
\left|
\Xi_0(X)^{-1}\Xi_1(Y)
\right|
=
K^{1+o(1)}.
}
\tag{1}
\]

The exact score coordinate is injective on each synchronized strip.

Checkpoint 101 proves that, after deleting only a subpower fraction of
\[
X\times Y,
\]
one may require simultaneously:

1. every surviving exact score translation \(U\) is represented by
   \[
   K^{1-o(1)}
   \]
   physical ordered pairs;
2. for every such \(U\), the menu of physical label quotients
   \[
   b=\ell_f(y)\ell_{e_0}(x)^{-1}
   \]
   has size
   \[
   \boxed{K^{o(1)};}
   \tag{2}
   \]
3. there are
   \[
   \boxed{K^{1-o(1)}}
   \tag{3}
   \]
   distinct surviving exact translations \(U\);
4. for each such \(U\), one label value \(b_U\) and one of the at most two canonical CRT lift vectors \(v_U\) occur on
   \[
   \boxed{K^{1-o(1)}}
   \tag{4}
   \]
   physical ordered pairs.

Thus on the joint-BSG carrier:
\[
\boxed{
\text{exact lift vector}
\longrightarrow
K^{o(1)}
\text{ physical one-port shift menu}
}
\tag{5}
\]
on a \(K^{2-o(1)}\)-sized physical relation.

This removes the fixed-\(\varepsilon\) menu from the exponent-relevant flat branch.

The remaining theorem is purely cubic:
classify a synchronized root-private strip carrying \(K^{1-o(1)}\) distinct exact lift directions, each with a near-linear physical correspondence at one of only subpower many \((\zeta,\nu)\) shifts.

---

## 1. Subpower bookkeeping parameter

Write all the BSG losses using one parameter
\[
L=K^{o(1)},
\qquad L\ge10,
\]
chosen large enough that
\[
\boxed{
|X|,|Y|\ge K/L,
\qquad
|D|\le KL,
}
\tag{6}
\]
where
\[
D=
\Xi_0(X)^{-1}\Xi_1(Y)
\subset
\mathbf Z\times G_q.
\]

Inflating \(L\) by another subpower factor is harmless.

For one exact integer translation \(U\), define
\[
B(U)
=
\{
b\in G_q:(U,b)\in D
\},
\tag{7}
\]
and let
\[
r(U)
=
\#\{
(x,y)\in X\times Y:
S(y)-S(x)=U
\}.
\tag{8}
\]

Because the score map is injective on both \(X\) and \(Y\),
for fixed \(U\) and one \(x\), there is at most one \(y\).

Therefore
\[
\boxed{
r(U)\le K.
}
\tag{9}
\]

Also
\[
\boxed{
\sum_U|B(U)|
=
|D|
\le KL.
}
\tag{10}
\]

---

## 2. Large label menus carry negligible pair mass

Call \(U\) label-bad when
\[
|B(U)|>L^4.
\]

By (10),
\[
\#\{U:\text{label-bad}\}
\le
\frac{KL}{L^4}
=
\frac K{L^3}.
\tag{11}
\]

Using (9), all ordered pairs whose exact translation is label-bad contribute at most
\[
\boxed{
\frac{K^2}{L^3}.
}
\tag{12}
\]

Thus a fixed-power label menu on one translation cannot carry exponent-relevant mass inside the joint-BSG carrier.

---

## 3. Low-multiplicity exact translations also carry negligible mass

The score-difference projection of \(D\) has cardinality at most
\[
|D|\le KL.
\]

Call \(U\) multiplicity-bad when
\[
r(U)<\frac K{L^4}.
\]

All such translations together contribute at most
\[
KL\cdot\frac K{L^4}
=
\boxed{
\frac{K^2}{L^3}.
}
\tag{13}
\]

---

## 4. A dense good relation remains

The full Cartesian pair set has size
\[
|X||Y|
\ge
\frac{K^2}{L^2}.
\tag{14}
\]

Delete the two bad classes from Sections 2--3.

The removed mass is at most
\[
2K^2/L^3.
\]

Since \(L\ge10\),
\[
\frac{K^2}{L^2}
-
\frac{2K^2}{L^3}
\ge
\frac{4K^2}{5L^2}.
\]

Hence the good relation
\[
\mathcal R_{\rm good}
\subset X\times Y
\]
has
\[
\boxed{
|\mathcal R_{\rm good}|
\ge
K^{2-o(1)}.
}
\tag{15}
\]

Every exact translation \(U\) appearing in this relation satisfies
\[
\boxed{
r(U)\ge K/L^4=K^{1-o(1)}
}
\tag{16}
\]
and
\[
\boxed{
|B(U)|\le L^4=K^{o(1)}.
}
\tag{17}
\]

This proves the subpower menu (2).

---

## 5. There are near-linearly many good exact translations

One fixed \(U\) contributes at most \(K\) ordered pairs by (9).

Therefore (15) forces at least
\[
\frac{K^{2-o(1)}}K
=
\boxed{
K^{1-o(1)}
}
\tag{18}
\]
different good exact translations.

This proves (3).

---

## 6. Each good direction has a near-linear single label cell

Fix a good \(U\).

Its
\[
r(U)\ge K/L^4
\]
ordered pairs are partitioned among at most
\[
L^4
\]
label values \(b\in B(U)\).

Hence one
\[
b_U
\]
satisfies
\[
\boxed{
r(U,b_U)
\ge
\frac{K}{L^8}
=
K^{1-o(1)}.
}
\tag{19}
\]

For one exact score translation \(U\), the canonical CRT decomposition yields at most two vector translations
\[
v=(\Delta\rho,\Delta L).
\]

Refine (19) to the larger vector cell.  Then one
\[
v_U
\]
still has
\[
\boxed{
r(U,b_U,v_U)
\ge
\frac{K}{2L^8}
=
K^{1-o(1)}.
}
\tag{20}
\]

Since \(v\) determines \(U\), distinct \(U\)'s give distinct canonical lift vectors.

This proves (4).

---

## 7. Comparison with C02's K^epsilon menu

C02's earlier almost-functional theorem applies on a larger pre-BSG critical graph and gives the uniform bound
\[
K^{\varepsilon+o(1)}
\]
for every retained vector, with fixed \(\varepsilon>0\).

Checkpoint 101 is different:

- it works on C01's later joint-BSG subsets \(X,Y\);
- it permits discarding a subpower fraction of Cartesian pair mass;
- on the surviving exponent-relevant relation it improves the menu to
  \[
  K^{o(1)}.
  \]

So there is no contradiction.

The two results should be used in their natural domains:
C02 gives fixed-\(\varepsilon\) global control before joint BSG;
C04 checkpoint 101 gives subpower control after the joint score-label carrier is extracted.

---

## 8. Interaction with CP97 / CP99

For every nonzero good translation in the actual synchronized strip:

- CP97 gives
  \[
  U\ne0,\pm h,
  \qquad
  q\nmid U;
  \]
- after deleting the unique exceptional q-column, CP99 puts the corresponding four divisor codes on the q-unit generic chart.

Thus all but the diagonal \(U=0\) direction in checkpoint 101 are automatically on C02's generic nonresonant physical branch.

The diagonal score direction contributes only \(K\) pairs, negligible compared with (15), so it may be deleted.

Hence checkpoint 101 actually supplies
\[
K^{1-o(1)}
\]
**generic nonresonant** lift directions with near-linear physical fibres and subpower label menus.

---

## 9. Stronger current P0

The flat joint-BSG branch may now be assumed to contain:

\[
\boxed{
K^{1-o(1)}
\text{ distinct canonical lift vectors }v,
}
\]
and for every such \(v\),
\[
\boxed{
K^{1-o(1)}
\text{ physical pairs}
}
\]
using only
\[
\boxed{
K^{o(1)}
\text{ genuine }(\zeta,\nu)\text{ shifts}.
}
\]

After one subpower pigeonhole per direction, there is a distinguished
\[
b_v
\]
with near-linear multiplicity.

So a final cubic theorem need not improve a \(K^\varepsilon\) fibre.

It must rule out, or classify, a **near-complete family of distinct exact directions**, each supporting a near-linear bounded/subpower physical-label correspondence.

This is substantially more rigid.

---

## 10. Successor

Do not return to abstract BSG.

Use the many-direction statement against the actual algebraic one-port map.

Two concrete routes:

1. show that a fixed center pair can have only \(K^{1-c}\) exact lift directions whose derivative correspondence has near-linear physical occupancy outside paid reflection/isogeny carriers;
2. use two distinct good directions \(v_1,v_2\) through common strip records to form a genuine discrete curvature / commutator of the physical label map, then classify zero-curvature components.

The second route is especially natural because the lift graph itself has subpower doubling and therefore \(K^{3-o(1)}\) additive parallelograms among these directions.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
