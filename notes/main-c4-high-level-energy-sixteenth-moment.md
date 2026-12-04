# High scalar levels: additive energy is controlled by the scalar sixteenth moment

**Branch:** \`research/main-c4-high-compatible-books-20261204\`  
**Date:** 2026-12-04  
**Status:** PROVED exact Fourier transfer and exponent barrier. The private \(C_4\) residual remains OPEN in the critical height range.

This continues
\`main-c4-six-high-compatible-books-additive-energy.md\`.

The six-high private-\(C_4\) family was reduced to the additive energy of
\[
\mathcal H_V=\{t\ne0:R_t\ge V\}.
\]

There is an exact Fourier bridge from this energy to the **sixteenth scalar
moment** of the original cubic exponential sum.  Combining it with the
verified Hughes--Wooley univariate \(L^8\) theorem gives
\[
E^+(\mathcal H_V)
\ll
M^{1+o(1)}n^{12}V^{-4}.
\]

This is a genuine global upper for the new scalar residual.

The exponent audit is equally important: at the critical height
\(M\asymp n^2\) and even in the optimistic threshold \(V\asymp U\), this
bound alone would require
\[
U\gtrsim n^{13/6},
\]
beyond the natural \(U\lesssim n^{2+o(1)}\) range.  Thus the plain scalar
\(L^8\)+supremum route cannot close the main private-\(C_4\) range.  A
successful successor must exploit the **popular-difference \(K_4\) /
six-edge compatibility**, not only the global additive energy.

---

## 1. Scalar score autocorrelation

Let
\[
S=P(A)
\]
with the standard bounded score multiplicities absorbed in
\(L=M^{o(1)}\).  For clarity write the score multiplicity function as
\[
f(s)\ge0,
\qquad
\sum_s f(s)=n
\]
after absorbing bounded fibres into the subpower factor.

Define the chord autocorrelation
\[
r(d)
=
\sum_s f(s)f(s-d).
\tag{1}
\]

Then the scalar four-root level count is the second autocorrelation
\[
\boxed{
R_t
=
\sum_d r(d)r(d-t).
}
\tag{2}
\]

Equivalently, with
\[
F(\alpha)=\sum_s f(s)e(\alpha s)
=\sum_{a\in A}e(\alpha P(a))
\]
up to the bounded score multiplicity convention,
\[
\widehat r(\alpha)=|F(\alpha)|^2
\]
and
\[
\boxed{
\widehat R(\alpha)=|F(\alpha)|^4.
}
\tag{3}
\]

All functions here are nonnegative on the integer side.

---

## 2. Pointwise domination of the high-level indicator

Let
\[
h_V(t)={\bf1}_{\mathcal H_V}(t).
\]

By definition,
\[
\boxed{
Vh_V(t)\le R_t.
}
\tag{4}
\]

The additive codegree of the high-level set is
\[
r_{\mathcal H_V}(h)
=
\sum_t h_V(t)h_V(t-h).
\tag{5}
\]

Using (4) twice,
\[
\boxed{
r_{\mathcal H_V}(h)
\le
V^{-2}
\sum_t R_tR_{t-h}.
}
\tag{6}
\]

Put
\[
C_R(h)=\sum_t R_tR_{t-h}.
\]

Then
\[
E^+(\mathcal H_V)
=
\sum_h r_{\mathcal H_V}(h)^2
\le
V^{-4}\sum_h C_R(h)^2.
\tag{7}
\]

---

## 3. Exact sixteenth-moment identity

Parseval gives
\[
\sum_h C_R(h)^2
=
\int_{\mathbb T}|\widehat R(\alpha)|^4\,d\alpha.
\]

Insert (3):
\[
\boxed{
\sum_h C_R(h)^2
=
\int_{\mathbb T}|F(\alpha)|^{16}\,d\alpha.
}
\tag{8}
\]

Therefore
\[
\boxed{
E^+(\mathcal H_V)
\le
V^{-4}
\int_{\mathbb T}|F(\alpha)|^{16}\,d\alpha.
}
\tag{9}
\]

This identity is the exact scalar Fourier form of the new high-compatible
book reduction.

No finite-field prime, rooted book, or C4 orientation remains in (9).

---

## 4. Hughes--Wooley \(L^8\) input

Hughes and Wooley, *Discrete restriction for \((x,x^3)\) and related
topics*, Theorem 4.1, prove for every integral polynomial of degree at least
three
\[
\boxed{
\int_{\mathbb T}
\left|
\sum_{a\in A}e(\alpha P(a))
\right|^8
\,d\alpha
\ll_\varepsilon
M^{1+\varepsilon}n^4.
}
\tag{10}
\]

Here \(M\) denotes the polynomial-height interval scale after the project's
fixed affine normalization; fixed polynomial coefficient changes are
absorbed in the constant/subpower notation.

Also
\[
\|F\|_\infty\le n.
\tag{11}
\]

Hence
\[
\int|F|^{16}
\le
\|F\|_\infty^8
\int|F|^8
\ll
M^{1+o(1)}n^{12}.
\tag{12}
\]

Combining (9)--(12),
\[
\boxed{
E^+(\mathcal H_V)
\ll
M^{1+o(1)}
\frac{n^{12}}{V^4}.
}
\tag{13}
\]

This is unconditional for the scalar high-level set.

---

## 5. Consequence for the six-high hollow family

The preceding coupling theorem gives
\[
\#\{\text{six-high canonical hollow lifts}\}
\le
M^{o(1)}E^+(\mathcal H_V).
\]

Therefore
\[
\boxed{
\#\{\text{six-high hollow lifts}\}
\ll
M^{1+o(1)}
\frac{n^{12}}{V^4}.
}
\tag{14}
\]

To place this below the lawful private-\(C_4\) budget
\[
M^{o(1)}nU^2,
\]
it is sufficient that
\[
\boxed{
V^4U^2
\ge
M^{1+o(1)}n^{11}.
}
\tag{15}
\]

Thus (14) is already a terminal on any subbranch satisfying (15).

---

## 6. Optimistic common-threshold audit

Suppose, only for exponent comparison, that the six-high reduction is
available with
\[
V\asymp U.
\]

Then (15) becomes
\[
\boxed{
U^6
\ge
M^{1+o(1)}n^{11}.
}
\tag{16}
\]

Equivalently,
\[
U
\ge
M^{1/6+o(1)}n^{11/6}.
\tag{17}
\]

At the critical project height
\[
M\asymp n^2,
\]
this is
\[
\boxed{
U
\ge
n^{13/6-o(1)}.
}
\tag{18}
\]

But the true fixed-level roster scale is at most
\[
U\le M^{o(1)}n^2.
\]

Hence the plain route
\[
\text{high-level energy}
\to
L^{16}
\to
L^8\times L^\infty
\]
does not close the critical \(M\asymp n^2\) regime.

This is a useful no-go ledger, not a weakness in the exact reduction.

---

## 7. Why higher univariate scalar \(L^p\) does not automatically fix this

The sharp high-\(p\) univariate restriction scale for a cubic has a larger
height exponent as \(p\) increases.  Interpolating the verified \(L^8\)
bound with the trivial \(L^\infty\) bound is already competitive for the
present sparse-set parameters.

Thus merely replacing (12) by a generic scalar \(L^{16}\) restriction
estimate is not the structural missing factor in the critical range.

The 2026 Lai--Wu theorem for the two-dimensional curve
\[
x\mapsto(x,x^3)
\]
does give a genuine extra power, but the repository's projection audit
shows that summing out the ordinary coordinate returns exactly the scalar
same-score obstruction.  It cannot be inserted into (13) without retaining
an additional ordinary/curl coordinate.

---

## 8. Exact successor after the exponent audit

The high-compatible-book theorem supplies more than (13):

on every actual scalar edge used by the bad hollow family,
\[
r_{\mathcal H_V}(h)
>
T,
\qquad
T=M^{-o(1)}U/\sqrt n,
\]
and all six differences of
\[
\{0,t_0,t_1,t_2\}
\]
lie in this popular-difference core.

Therefore the next theorem should exploit the **six-edge simultaneous
popular-difference condition**, for example by proving that a \(K_4\) whose
six differences all have codegree \(>T\) forces

- a low-doubling subset of \(\mathcal H_V\);
- a short ordinary/curl coordinate to which Lai--Wu applies;
- or an already-paid exact translation / bounded-degree carrier.

What is not enough is another global bound on
\[
E^+(\mathcal H_V)
\]
derived only from one scalar moment.

**Main scalar theorem remains OPEN.**
