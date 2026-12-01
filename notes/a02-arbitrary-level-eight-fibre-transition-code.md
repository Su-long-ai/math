# A02 — an eight-to-one arbitrary-level transition code on a fixed outer pair

**Status: PROVED exact constant-fibre theorem (pure cubic).**

This strengthens both the fixed-outer same-level theorem and the
resultant--potential surface-energy theorem on a rich fan.

Fix outer pair vertices
\[
U_0,U_1.
\]
For **arbitrary** inner pair vertices
\[
V_0,V_1,
\]
with no equal-scalar-level hypothesis, the exact transition code
\[
\boxed{
\bigl(
\beta,\ b,\ \Delta_\square R,\ W_\square
\bigr)
}
\]
has absolute fibre at most \(8\) on the generic branch.

Here

* \(\beta=T(V_1)-T(V_0)\) is the exact inner cubic pair-score shift;
* \(b=s(V_0)-s(V_1)\) is A02's inner ordinary-sum increment;
* \(\Delta_\square R\) is the mixed resultant difference;
* \(W_\square\) is A03's centered phase.

The outer pair fixes the corresponding outer shifts
\[
a,\ c,\ \alpha.
\]

## 1. General rectangle identity

For
\[
s(U)=x+w,\qquad
Q(U)=x^2+w^2,\qquad
T(U)=x^3+w^3,
\]
put
\[
a=s(U_1)-s(U_0),
\tag{1}
\]
\[
c=Q(U_1)-Q(U_0),
\tag{2}
\]
\[
\alpha=T(U_1)-T(U_0).
\tag{3}
\]

For the inner pairs, in the standard A02 rectangle convention,
\[
b=s(V_0)-s(V_1),
\tag{4}
\]
\[
d=Q(V_0)-Q(V_1),
\tag{5}
\]
and
\[
\beta=T(V_1)-T(V_0).
\tag{6}
\]

Let
\[
h=s(U_0)-s(V_0).
\tag{7}
\]

A09's arbitrary-level switching identity is
\[
\boxed{
6\Delta_\square R
=
abK(h,a,b)
+
2a\beta
-
2b\alpha
+
3cd,
}
\tag{8}
\]
where
\[
K(h,a,b)
=
6h^2+6h(a+b)+2a^2+3ab+2b^2.
\tag{9}
\]

For the pure cubic, A03's centered rectangle label is still
\[
\boxed{
W_\square=9cd.
}
\tag{10}
\]

We assume the generic outer/inner sum branch
\[
\boxed{abc\ne0.}
\tag{11}
\]
The \(a=0\) and \(c=0\) outer-pair families are lower-dimensional / already
paid in the current rich-fan reductions; \(b=0\) transitions are handled
separately below.

## 2. The four-code fixes the base defect up to two choices

Prescribe exact values
\[
\beta=\beta_0,\qquad
b=b_0,\qquad
\Delta_\square R=D_0,\qquad
W_\square=W_0.
\]

Since \(c\ne0\), (10) either has no physical solution or fixes
\[
d=\frac{W_0}{9c}.
\tag{12}
\]

Substitution in (8) gives
\[
abK(h,a,b)
=
6D_0
-2a\beta_0
+2b\alpha
-\frac{W_0}{3}.
\tag{13}
\]

Because \(ab\ne0\), this is a genuine quadratic equation in \(h\), with
leading coefficient
\[
6ab\ne0.
\]
Therefore
\[
\boxed{h\text{ has at most two values.}}
\tag{14}
\]

## 3. One \(h\) fixes the two inner sums

For one candidate \(h\),
\[
S_0:=s(V_0)=s(U_0)-h.
\tag{15}
\]
By (4),
\[
S_1:=s(V_1)=S_0-b.
\tag{16}
\]

So both inner ordinary sums are exact.

## 4. The prescribed \(\beta\) fixes the base square sum linearly

Write
\[
Q_0=Q(V_0),
\qquad
Q_1=Q(V_1)=Q_0-d.
\tag{17}
\]

For any two-root pair,
\[
T=\frac{3SQ-S^3}{2}.
\tag{18}
\]
Thus
\[
2\beta
=
3S_1Q_1-S_1^3
-
3S_0Q_0+S_0^3.
\tag{19}
\]

Using \(S_1=S_0-b\) and \(Q_1=Q_0-d\),
\[
2\beta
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
-2\beta
}{3b}.
}
\tag{21}
\]

Hence \(Q_0,Q_1\) are uniquely determined for each candidate \(h\).

## 5. Recover the physical pairs

A pair with prescribed \((S,Q)\) has prescribed product
\[
yz=\frac{S^2-Q}{2}
\]
and hence at most two ordered endpoint lifts.

Thus each candidate \(h\) contributes at most
\[
2\cdot2=4
\]
ordered transitions, and (14) gives
\[
\boxed{
\#\{
(V_0,V_1):
(\beta,b,\Delta_\square R,W_\square)
=(\beta_0,b_0,D_0,W_0)
\}
\le8.
}
\tag{22}
\]

This is uniform in \(A,M\) and does not use a divisor estimate.

## 6. Rich-fan maximal transition support without an energy theorem

Let \(\mathcal V\) be a generic rich inner fan of size
\[
|\mathcal V|=N=n^{2-o(1)}.
\]

There are
\[
N^2=n^{4-o(1)}
\]
ordered transitions \(V_0\to V_1\).

The branch \(b=0\) means equal inner pair sums.
For each fixed sum \(S\), there are at most \(n\) ordered physical pairs
\((y,z)\in A^2\) with \(y+z=S\).  Therefore
\[
\#\{(V_0,V_1)\in\mathcal V^2:b=0\}
\le
n\,|\mathcal V|
=
n^{3+o(1)}.
\tag{23}
\]
This is negligible against \(n^{4-o(1)}\).

After the already-standard generic outer deletions \(a,c\ne0\), equation
(22) therefore implies directly
\[
\boxed{
\#\{
(\beta,b,\Delta_\square R,W_\square):
V_0,V_1\in\mathcal V
\}
=
n^{4-o(1)}.
}
\tag{24}
\]

No Jing--Wu partition theorem, additive-energy trimming, or subpower
multiplicity argument is needed for this fixed-outer statement.

The transition code is actually bounded-to-one.

## 7. Same-level slice

The two diagonal records
\[
(U_0,V_0),\qquad(U_1,V_1)
\]
have the same exact scalar level iff
\[
\beta=\alpha.
\tag{25}
\]

Thus the previous fixed-outer same-level code
\[
(b,\Delta_\square R,W_\square)
\]
is exactly the \(\beta=\alpha\) slice of (22), with the same fibre bound
\(8\).

## 8. Impact

This gives the strongest current physical transition code on a generic rich
fan:

\[
\boxed{
V_0\to V_1
\mapsto
(\Delta T_{\rm inner},
\Delta S_{\rm inner},
\Delta_\square R,
W_\square)
}
\]
is absolute \(8\)-to-\(1\) on the nonzero-sum branch.

The four coordinates are precisely:

1. the exact cubic Fourier shift retained by A02's hybrid theorem;
2. the exact ordinary-sum shift used by A07's two-frequency operator;
3. the achieved mixed resultant;
4. the centered oscillatory phase.

Therefore the current signed obstruction cannot come from repeated exact
physical transitions, even before averaging or energy trimming.  It lies
entirely in the reciprocal first-prime row weights / cross-prime coherent
aggregation.
