# A02 — an eight-to-one same-level switching code on a fixed outer pair

**Status: PROVED exact constant-fibre theorem (pure cubic).**

Fix the two outer pair vertices
\[
U_i=(x_i,w_i),
\qquad i=0,1,
\]
and consider inner pairs
\[
V_i=(y_i,z_i)
\]
such that the two diagonal records
\[
(U_0,V_0),\qquad (U_1,V_1)
\]
have the same exact pure-cubic scalar level.

On the live nondegenerate branch, the exact transition code
\[
\boxed{
\bigl(
b,\ \Delta_\square R,\ W_\square
\bigr)
}
\]
has absolute fibre at most \(8\) once \(U_0,U_1\) are fixed.

Here \(b\) is the inner ordinary-sum increment in A02's switching convention,
\(\Delta_\square R\) is the mixed resultant difference, and \(W_\square\) is
A03's centered phase.

This is stronger than a divisor-size or near-diagonal fibre: it is a
bounded algebraic completion theorem.

## 1. Fixed outer data and switching notation

For a same-sign pair \(U=(x,w)\), put
\[
s(U)=x+w,\qquad
Q(U)=x^2+w^2,\qquad
T(U)=x^3+w^3.
\]

Fix \(U_0,U_1\), and define their exact increments
\[
a=s(U_1)-s(U_0),
\tag{1}
\]
\[
c=Q(U_1)-Q(U_0),
\tag{2}
\]
\[
\Delta=T(U_1)-T(U_0).
\tag{3}
\]

For the inner pairs use A02's rectangle convention
\[
b=s(V_0)-s(V_1),
\tag{4}
\]
\[
d=Q(V_0)-Q(V_1).
\tag{5}
\]

Let
\[
h=s(U_0)-s(V_0)
\tag{6}
\]
be the base ordinary defect.

The two diagonal records have the same exact scalar level iff
\[
T(V_1)-T(V_0)=\Delta.
\tag{7}
\]

We work on the already-paid live branch
\[
\boxed{abc\ne0.}
\tag{8}
\]
In the genuine first-prime family this follows from the feature-equality
deletions \(p\nmid abc\).

## 2. Switching identity gives at most two base defects

A02's exact pure-cubic switching identity is
\[
6\Delta_\square R
=
abK(h,a,b)+2\Delta(a-b)+3cd,
\tag{9}
\]
where
\[
K(h,a,b)
=
6h^2+6h(a+b)+2a^2+3ab+2b^2.
\tag{10}
\]

A03's pure-cubic centered phase is
\[
\boxed{
W_\square=9cd.
}
\tag{11}
\]

Fix exact values
\[
b=b_0,\qquad
\Delta_\square R=D_0,\qquad
W_\square=W_0.
\]

Since \(c\ne0\), (11) either gives no physical solution or fixes
\[
d=\frac{W_0}{9c}.
\tag{12}
\]

Substituting \(3cd=W_0/3\) into (9) gives
\[
abK(h,a,b)
=
6D_0-2\Delta(a-b)-\frac{W_0}{3}.
\tag{13}
\]

Because \(ab\ne0\), the left side is a genuine quadratic polynomial in
\(h\), with leading coefficient
\[
6ab\ne0.
\]
Therefore
\[
\boxed{
h\text{ has at most two possible values.}
}
\tag{14}
\]

No divisor estimate is used.

## 3. One base defect fixes both inner pair sums

For one candidate \(h\), equation (6) gives
\[
S_0:=s(V_0)=s(U_0)-h.
\tag{15}
\]
By (4),
\[
S_1:=s(V_1)=S_0-b.
\tag{16}
\]

Thus both inner ordinary sums are exact.

## 4. Same-level equality fixes the base inner square sum linearly

Write
\[
Q_0=Q(V_0),
\qquad
Q_1=Q(V_1)=Q_0-d.
\tag{17}
\]

For a two-root pair with ordinary sum \(S\) and square sum \(Q\),
\[
T=\frac{3SQ-S^3}{2}.
\tag{18}
\]

The same-level condition (7) is therefore
\[
2\Delta
=
3S_1Q_1-S_1^3
-
3S_0Q_0+S_0^3.
\tag{19}
\]

Using \(S_1=S_0-b\) and \(Q_1=Q_0-d\),
\[
2\Delta
=
-3bQ_0
-3(S_0-b)d
+
S_0^3-(S_0-b)^3.
\tag{20}
\]

Since \(b\ne0\),
\[
\boxed{
Q_0
=
\frac{
S_0^3-(S_0-b)^3
-3(S_0-b)d
-2\Delta
}{3b}.
}
\tag{21}
\]

So \(Q_0\), and then
\[
Q_1=Q_0-d,
\]
are uniquely determined for each candidate \(h\).

If the displayed rational values are not integers, there is no physical
completion.

## 5. Recover the two inner pairs

A two-root pair with prescribed ordinary sum \(S\) and square sum \(Q\) has
prescribed product
\[
yz=\frac{S^2-Q}{2}.
\tag{22}
\]
Hence its endpoints are the two roots of
\[
X^2-SX+\frac{S^2-Q}{2}=0.
\tag{23}
\]

There are at most two ordered physical pairs with the prescribed
\((S,Q)\).

For each candidate \(h\):

* \(V_0\) has at most \(2\) ordered realizations;
* \(V_1\) has at most \(2\) ordered realizations.

Together with (14),
\[
\boxed{
\#\{
(V_0,V_1):
(b,\Delta_\square R,W_\square)
=(b_0,D_0,W_0)
\}
\le 8.
}
\tag{24}
\]

This bound is uniform in the ambient set \(A\), the height \(M\), and the
fixed outer pair, on the nondegenerate branch (8).

## 6. Consequence for a fixed outer rich fan

For fixed \(U_0,U_1\), let \(\mathcal C(U_0,U_1)\) be any collection of
inner-pair transitions \(V_0\to V_1\) for which the two diagonal records have
the same scalar level and satisfy the live nondegeneracy conditions.

Then
\[
\boxed{
\#\{
(b,\Delta_\square R,W_\square)
\text{ attained}
\}
\ge
\frac{|\mathcal C(U_0,U_1)|}{8}.
}
\tag{25}
\]

Thus the same-level switch family is essentially injective in a
three-coordinate code containing simultaneously:

1. A07's exact ordinary pair-sum frequency \(b\);
2. the achieved mixed resultant difference;
3. A03's actual centered phase.

The exact cubic switching frequency \(\Delta\) is already fixed by the outer
pair \(U_0,U_1\).

## 7. Relation to the four-coordinate surface-energy code

The preceding hereditary surface theorem gives maximal difference dispersion
for **all** inner transitions in
\[
(\Delta T,\Delta S,\Delta D,W_\square).
\]

The present theorem is different and sharper on the scalar-diagonal slice:
once
\[
\Delta T=\Delta
\]
is forced by the fixed outer pair, the remaining exact code
\[
(b,\Delta_\square R,W_\square)
\]
has an absolute fibre at most \(8\), not merely subpower multiplicity after
energy trimming.

This is the preferred fixed-outer-pair interface for a future signed
shared-root argument.
