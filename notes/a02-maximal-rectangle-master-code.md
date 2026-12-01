# A02 × A09 — a maximal exact master code for the genuine rectangle reservoir

**Status: PROVED cross-workstream integration (pure cubic).**

A09 proves that the popular outer pair-pairs are almost injective in their
exact physical moment shift.  A02 now proves that, once one outer pair-pair is
fixed, the entire inner transition is absolute \(8\)-to-\(1\) in four exact
switching labels.

Combining the two statements shows that the full
\[
n^{8-o(1)}
\]
genuine rectangle reservoir is almost injective in one seven-coordinate exact
code.

## 1. Outer shift code

For an outer pair vertex
\[
U=(x,w)
\]
write
\[
s(U)=x+w,\qquad
Q(U)=x^2+w^2,\qquad
T(U)=x^3+w^3.
\]

For an ordered outer pair-pair \((U_0,U_1)\), put
\[
\boxed{
\sigma(U_0,U_1)
=
(\alpha,a,c)
=
\bigl(
\Delta T_{\rm out},
\Delta s_{\rm out},
\Delta Q_{\rm out}
\bigr).
}
\tag{1}
\]

A09's hereditary physical pair-moment energy theorem, after its standard
high-multiplicity trimming, leaves
\[
\boxed{
n^{4-o(1)}
}
\tag{2}
\]
popular nonresonant outer pair-pairs, each with
\[
k_U=n^{2-o(1)}
\tag{3}
\]
common inner neighbors, while every surviving exact shift \(\sigma\) is
realized by only
\[
\boxed{n^{o(1)}}
\tag{4}
\]
popular outer pair-pairs.

Equivalently, the retained outer pair-pairs occupy
\[
n^{4-o(1)}
\]
distinct exact \((\alpha,a,c)\)-values.

We further discard the lower-dimensional outer branches
\[
a=0,\qquad c=0.
\]
They are negligible on the \(n^{4-o(1)}\) outer reservoir:

* \(a=0\) is equal ordinary pair sum, whose ordered pair-pair count is at most
  \(n^3\);
* \(c=0\) is the already-paid zero quadratic-potential increment / A03
  resonance.

## 2. Inner transition code

For two inner common neighbors \(V_0,V_1\), put
\[
\beta=T(V_1)-T(V_0),
\tag{5}
\]
\[
b=s(V_0)-s(V_1),
\tag{6}
\]
and form the rectangle mixed resultant
\[
\Delta_\square R
=
R(U_0,V_0)-R(U_0,V_1)-R(U_1,V_0)+R(U_1,V_1).
\tag{7}
\]

Let \(W_\square\) be A03's centered rectangle phase.

A02's arbitrary-level fixed-outer theorem proves that on \(b\ne0\)
\[
\boxed{
(V_0,V_1)
\longmapsto
(\beta,b,\Delta_\square R,W_\square)
}
\tag{8}
\]
has absolute fibre at most
\[
\boxed{8.}
\tag{9}
\]

For one fan of size \(k_U=n^{2-o(1)}\), the excluded branch \(b=0\) has at
most
\[
n\,k_U=n^{3+o(1)}
\]
ordered transitions, negligible against
\[
k_U^2=n^{4-o(1)}.
\tag{10}
\]

Hence each surviving popular outer pair contributes
\[
n^{4-o(1)}
\]
generic inner transitions with an absolute \(8\)-to-\(1\) four-code.

## 3. The seven-coordinate master code

Define the full rectangle code
\[
\boxed{
\mathfrak C
=
(
\alpha,a,c;\,
\beta,b,\Delta_\square R,W_\square
).
}
\tag{11}
\]

Fix one exact value of \(\mathfrak C\).

The outer triple \((\alpha,a,c)\) permits only
\[
n^{o(1)}
\]
retained popular outer pair-pairs by (4).

For each such outer pair-pair, the remaining four labels permit at most
\(8\) inner transitions by (9).

Therefore
\[
\boxed{
\max_{\mathfrak c}
\#\{\text{retained genuine rectangles with }\mathfrak C=\mathfrak c\}
=
n^{o(1)}.
}
\tag{12}
\]

## 4. Maximal support

The retained popular outer family has \(n^{4-o(1)}\) members, and every
member contributes \(n^{4-o(1)}\) generic inner transitions.

Thus the retained rectangle mass is
\[
\boxed{
n^{8-o(1)}.
}
\tag{13}
\]

Combining (12)--(13),
\[
\boxed{
\#\operatorname{supp}\mathfrak C
=
n^{8-o(1)}.
}
\tag{14}
\]

This is the maximal possible exponent: there are only \(n^8\) ordered
eight-root configurations to begin with.

So the genuine rectangle reservoir is essentially injective in the exact
master code.

## 5. Relation to previous codes

This strictly strengthens the earlier exact-code summaries on the same
retained reservoir.

Previously available:

* \(n^{4-o(1)}\) outer shift support
  \((\Delta t,\Delta h,\Delta q)\);
* \(n^{6-o(1)}\) centered joint support
  \((\Delta t,\Delta h,\Delta q,W_\square)\);
* \(n^{4-o(1)}\) fixed-fan transition support
  \((\Delta T,\Delta S,\Delta D,W_\square)\).

The master code keeps **both sides** of the rectangle:
\[
(\alpha,a,c)
\]
for the outer transition and
\[
(\beta,b,\Delta_\square R,W_\square)
\]
for the inner/switching transition.

Its support reaches the full
\[
n^{8-o(1)}
\]
rectangle scale.

## 6. Consequence for the zero-mode obstruction

This does not by itself create signed cancellation: arbitrary complex weights
may still align across distinct exact code values.

But it closes one entire class of explanations for the physical
\(\beta=0\) zero mode:

> the coherent mass cannot be carried by repeated or high-multiplicity exact
> switching labels.

Any surviving coherence must simultaneously align across
\[
n^{8-o(1)}
\]
essentially distinct master codes while also respecting:

* genuine first-prime row normalization;
* broad/many-color reuse of the same physical roots;
* the almost-injective prime-triple code on rich triple fans.

Thus the remaining theorem is purely a signed cross-prime aggregation
statement, not another physical-fibre or exact-label incidence theorem.
