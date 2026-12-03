# C02 checkpoint — two-center heavy derivatives form an exact cross-center label cocycle on the score parallelogram

**Issue:** #23  
**Branch:** research/c02-projected-fiber-energy  
**Status:** PROVED type-correct compression of the C01 eight-divisor two-center system. Scalar eighth remains OPEN at the arithmetic classification of the resulting zero discrete derivative.

Use the C01 two-center synchronization.

There are

- two distinct physical centers \(e_0\ne f\);
- one fixed nonzero horizontal canonical translation \(U\);
- one fixed vertical canonical translation \(V\);
- one fixed genuine one-port derivative value
  \[
  b\in G_q;
  \]
- and \(K^{1-o(1)}\) genuine root-private record squares
  \[
  R,\quad R+U,\quad R+V,\quad R+U+V
  \]
  with exact upper scores
  \[
  S,\quad S+U,\quad S+V,\quad S+U+V,
  \]
such that
\[
\partial_U F_{e_0}(R)=b
\]
and
\[
\partial_U F_f(R+V)=b.
\]

Define the vertical cross-center relative label
\[
\boxed{
A_V(R)
=
F_{e_0}(R)\,F_f(R+V)^{-1}
\in G_q.
}
\tag{1}
\]

Then on every synchronized square,
\[
\boxed{
A_V(R+U)=A_V(R).
}
\tag{2}
\]

Equivalently,
\[
\boxed{
\partial_U A_V(R)=1_{G_q}.
}
\tag{3}
\]

So the exceptional compatibility

> the same exact translation \(U\) has the same physical derivative value \(b\) for two distinct centers

is exactly equivalent, after legal physical alignment, to a **zero discrete derivative** of one cross-center relative-label map on \(K^{1-o(1)}\) genuine translated record pairs.

No auxiliary Fourier coordinate, no diagonal same-record substitution, and no second character is introduced.

---

## 1. Group calculation

The horizontal derivative equation for \(e_0\) is
\[
F_{e_0}(R+U)F_{e_0}(R)^{-1}=b.
\tag{4}
\]

The translated horizontal derivative equation for \(f\) is
\[
F_f(R+U+V)F_f(R+V)^{-1}=b.
\tag{5}
\]

Rearrange:
\[
F_{e_0}(R+U)=bF_{e_0}(R),
\]
\[
F_f(R+U+V)=bF_f(R+V).
\]

The physical one-port label group \(G_q\) is abelian, so
\[
\begin{aligned}
A_V(R+U)
&=
F_{e_0}(R+U)F_f(R+U+V)^{-1}\\
&=
bF_{e_0}(R)
\bigl(bF_f(R+V)\bigr)^{-1}\\
&=
F_{e_0}(R)F_f(R+V)^{-1}\\
&=
A_V(R).
\end{aligned}
\]

This proves (2).

---

## 2. Additive and multiplicative coordinates

Write
\[
F_e(R)=\bigl(\zeta_e(R),\nu_e(R)\bigr)
\in
\mathbf F_q\times\mathbf F_q^\times.
\]

Then (2) is the pair of exact native-field relations
\[
\boxed{
\zeta_{e_0}(R+U)-\zeta_f(R+U+V)
=
\zeta_{e_0}(R)-\zeta_f(R+V),
}
\tag{6}
\]
and
\[
\boxed{
\frac{\nu_{e_0}(R+U)}
{\nu_f(R+U+V)}
=
\frac{\nu_{e_0}(R)}
{\nu_f(R+V)}.
}
\tag{7}
\]

Thus the two original fixed-\(b\) equations do not remain independent bookkeeping constraints. They collapse to one genuine cross-center label collision between the two vertical edges of the exact score parallelogram.

---

## 3. Exact physical typing

Every object in (1)--(7) is evaluated on actual physical data already present in the C01 synchronized square:

- \(R\) and \(R+U\) are genuine strip records;
- \(R+V\) and \(R+U+V\) are genuine strip records;
- \(e_0,f\) are the two actual heavy centers;
- each \(F_e(\cdot)\) is one genuine deterministic physical one-port label.

The calculation does not identify the same outer record with both polarized shores of the CP20 operator.

Therefore this checkpoint is unaffected by the CP98 / e853 operator-placement retraction.

It is an arithmetic identity, not a spectral claim.

---

## 4. Relation to the eight-divisor normal form

The four records in the square carry the eight exact divisor coordinates
\[
\{\sigma_r,\tau_r:
r\in\{0,U,V,U+V\}\},
\]
with pairwise disjoint outside-mask prime support.

Equations (6)--(7) are now the only native-field label equations needed to express the two-center compatibility.

So the current arithmetic P0 can be restated as:

> classify a power-rich family of eight-divisor exact score parallelograms for which the vertical cross-center relative label \(A_V\) has zero discrete derivative in the horizontal exact direction \(U\).

This is strictly simpler than treating the two fixed derivative equations separately.

---

## 5. Companion-port extension

The same algebra is valid for any other genuine deterministic physical port map \(F_e^{\rm alt}\) evaluated on the same four records.

If, on a subfamily, the alternate-port horizontal derivatives also agree:
\[
\partial_U F_{e_0}^{\rm alt}(R)
=
\partial_U F_f^{\rm alt}(R+V),
\]
then the corresponding vertical cross-center alternate relative label also satisfies
\[
\partial_U A_V^{\rm alt}(R)=1.
\]

Thus any future companion-complete synchronization produces a **complete two-port zero-cocycle** on the same exact score parallelogram.

No operator interpretation is implied unless actual left/right CP20 support is separately verified.

---

## 6. Correct next target

The next theorem should act on the arithmetic map
\[
R\longmapsto
A_V(R)
=
F_{e_0}(R)F_f(R+V)^{-1}
\]
under the exact physical constraint
\[
A_V(R+U)=A_V(R).
\]

Acceptable outcomes:

1. show a generic fixed-\((U,V,e_0,f)\) zero-derivative fibre is curve-scale and pay power-rich components;
2. classify a reflection/backtrack symmetry of \(A_V\);
3. prove that a power-rich zero derivative forces a bounded-degree characteristic-zero carrier;
4. produce a genuine counterfamily.

Do not interpret (3) as a free Fourier zero-mode saving.

No global status or handoff file is edited.
