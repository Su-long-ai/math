# Spectral branch — the one-key \(q^4\) label entropy is a genuine four-dimensional native carrier

**Branch:** research/spectral-signed-positive-transfer  
**Status: PROVED geometric obstruction. The unrestricted scalar eighth remains OPEN.**

The same-\(q\) exponent audit isolates the effective support
\[
R_{\rm aux}\le q^4
\]
of the one-key table as a central loss. A natural question is whether the
exponent four is merely a crude support count that can be reduced by another
local algebraic elimination.

It cannot.

On a fixed clean one-key bin \((q,t,\Lambda)\), the four labels used in the
Parseval lower are an affine reparametrization of the four genuine native
gap variables of the two physical rows. The fixed shifted-curvature and
fixed-level equations make the raw roots a bounded algebraic cover of this
four-gap base; they do not impose an additional algebraic relation among the
four gap variables.

Thus a generic \(q^4\)-scale native label support is geometrically legal.
Any useful compression of \(R_{\rm aux}\) must come from the **weighted
positive scalar source**, not from another bounded-degree local decoder.

---

## 1. One physical row has two native gap parameters

Work in one fixed surviving auxiliary bin
\[
(q,t,\Lambda),
\qquad
\Lambda=\frac{G}{(j-a)^2}\pmod q,
\tag{1}
\]
with the same fixed nonzero shift \(a\) and the same live charts as the
one-key theorem.

For the first true row \(E\), write

- upper gap \(j\);
- lower gap \(k\);
- upper score \(G\);
- lower score \(I=G-t\).

Equation (1) fixes
\[
G=\Lambda(j-a)^2.
\tag{2}
\]

For the depressed cubic, once a gap and score are specified, the squared
center is fixed by the standard chord identity. In the notation of the
one-key proof, the upper and lower center squares are rational functions
\[
A_0(j),\qquad B_m(j),
\qquad m=j-k.
\tag{3}
\]

After adjoining the corresponding square roots, the row is therefore a
finite algebraic cover of the gap plane
\[
(j,k)\in\mathbf A^2.
\tag{4}
\]

The sign palette used in the positive extraction chooses actual branches of
this finite cover. It does not reduce the algebraic dimension of the base.

Exactly the same statement holds for the second true row \(F\), with gaps
\[
(r,s)\in\mathbf A^2
\tag{5}
\]
and
\[
m'=r-s.
\]

Hence an ordered pair of rows on one fixed \((q,t,\Lambda)\)-bin has native
gap base
\[
\boxed{
(j,k,r,s)\in\mathbf A^4.
}
\tag{6}
\]

All endpoint, denominator and nonzero masks used later are open conditions
or paid lower-dimensional deletions; they do not reduce the generic
dimension.

---

## 2. The four Parseval labels are an affine coordinate system on that base

The one-key lower uses
\[
m=j-k,
\qquad
m'=r-s,
\qquad
S=j+r,
\qquad
j.
\tag{7}
\]

Define
\[
\Psi(j,k,r,s)
=
(m,m',S,j).
\tag{8}
\]

This map is affine and exactly invertible:
\[
\boxed{
\begin{aligned}
j&=j,\\
k&=j-m,\\
r&=S-j,\\
s&=S-j-m'.
\end{aligned}
}
\tag{9}
\]

Therefore
\[
\boxed{
\Psi:\mathbf A^4\longrightarrow\mathbf A^4
\text{ is an affine isomorphism.}
}
\tag{10}
\]

In particular there is no nonzero polynomial relation
\[
F(m,m',S,j)=0
\tag{11}
\]
forced merely by the fixed values of \(q,t,\Lambda\) and the exact one-key
row equations.

Any such relation would pull back by (9) to a polynomial relation holding
identically on the four-gap base, hence would be zero.

---

## 3. The raw-root realization is finite over the four-gap base

For completeness, introduce the four center variables of the two rows.
Each center satisfies one quadratic equation determined by its gap and
score. Schematically,
\[
c_E^2=A_0(j),
\qquad
d_E^2=B_{j-k}(j),
\tag{12}
\]
and analogously
\[
c_F^2=A_0(r),
\qquad
d_F^2=B_{r-s}(r).
\tag{13}
\]

Thus the complete native row-pair variety is a bounded-degree finite cover
of the base (6) away from the already-deleted zero/pole charts.

Consequently
\[
\boxed{
\dim \mathcal V_{\rm one-key}=4.
}
\tag{14}
\]

The literal additive word \(H\) and multiplicative word \(V\) are rational
functions on this same four-dimensional carrier. Recording them does not
change the dimension of the underlying positive source.

---

## 4. Why square/sign masks do not create an algebraic compression

The actual positive source also requires the displayed center squares to be
nonzero squares and chooses one common sign palette.

Those conditions are arithmetic selection conditions on the finite cover,
not new algebraic equations on the gap base.

Indeed the one-key proof explicitly uses squareclass independence and Weil
bounds to show that, on the regular charts, a fixed positive proportion of
the relevant native gap values survive the simultaneous square tests. This
is the mechanism behind the bound
\[
\#\{j\text{ in one fixed }(m,m',S)\text{ slice}\}
\le q/8+O(\sqrt q),
\tag{15}
\]
with the surviving set still of linear \(q\)-scale in the generic case.

So the local geometry is consistent with a positive-density subset of a
four-dimensional \(q\)-box, not with an automatic three-dimensional
surface.

---

## 5. Consequence for effective support

The support estimate
\[
R_{\rm aux}\le q^4
\]
is therefore dimensionally sharp at the level of local native geometry.

A theorem of the form
\[
R_{\rm aux}\le q^{4-\kappa}
\tag{16}
\]
for fixed \(\kappa>0\) cannot follow merely from

- fixed \(t\);
- fixed shifted curvature \(\Lambda\);
- the chord equations;
- nonzero denominator masks;
- bounded local fibres;
- or another finite algebraic reparametrization.

Such a theorem must use extra information about how the **positive scalar
weight** occupies this four-dimensional carrier.

This is precisely why a local decoder can coexist with maximal effective
support: “given the label, decode the record” does not imply “few labels are
used.”

---

## 6. The three gauge directions are genuine coordinates, not redundant notation

The three Schatten-invisible gauge labels are
\[
m,\qquad m',\qquad S=j+r.
\]
Together with \(j\), they form the affine coordinates (10).

Thus the previous unitary no-go is not merely saying that three accidentally
introduced Fourier variables are harmless phases. Those phases dualize three
genuine native directions of the positive source.

This gives the exact structural picture:

- positive geometry has four native gap dimensions;
- three become separable row/column gauge frequencies after Fourier
  selection;
- the remaining nonseparable direction feeds the literal additive/mixed
  operator;
- Schatten norms cannot refund the three separable selections.

---

## 7. What a successful entropy theorem must therefore say

A useful compression must be an **inverse theorem for the weighted scalar
source**. Examples of genuinely strong statements would be:

1. a fixed-power fraction of the excess lies on only
   \[
   q^{4-\kappa}
   \]
   weighted \((m,m',S,j)\)-cells;
2. near-uniform occupation of all four native directions forces one of the
   already-paid algebraic slope / rational-product / incidence carriers;
3. the weighted measure has nontrivial mutual information between the two
   row gap pairs, reducing the effective Rényi-2 support;
4. the original scalar covariance directly supplies a vector-valued
   centered signed energy before the three gauge directions are Fourier
   selected.

Any of these is global/weighted information. None is a consequence of the
local row equations alone.

---

## Verdict

The \(q^4\) support loss in the one-key positive-to-signed theorem is a real
four-dimensional native carrier, not a loose algebraic count.

Therefore another round of local finite-fibre algebra cannot close the
same-\(q\) spectral route.

The highest-value successor is a weighted inverse/entropy theorem for the
original positive scalar source, or the direct Hilbert-valued centered
transfer already isolated on the native branch.
