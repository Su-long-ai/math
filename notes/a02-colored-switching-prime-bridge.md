# A02 — colored switching and a first-prime / mixed-resultant bridge

**Status: PROVED (exact identity + fifth-scale exceptional branch).**

This note starts from a pair of actual four-root records on the same
pure-cubic scalar level and cross-switches their root pairs.  The main result
is an exact formula that recovers the switching scalar offset modulo the
first-prime mark from the mixed resultant, outside a branch that costs only
the fifth scale.

## 1. Same-level diagonal and cross-switch

Write outer and inner pair vertices as
\[
U_i=(x_i,w_i),\qquad V_j=(y_j,z_j),
\]
and define on each edge
\[
t_{ij}=x_i^3+w_i^3-y_j^3-z_j^3,
\]
\[
h_{ij}=x_i+w_i-y_j-z_j,
\]
\[
q_{ij}=x_i^2+w_i^2-y_j^2-z_j^2,
\]
with resultant \(R_{ij}=R(U_i,V_j)\).

Assume the two diagonal records have the same exact scalar level:
\[
t_{00}=t_{11}=t.
\tag{1}
\]
Put
\[
\Delta=t_{10}-t.
\]
The potential-difference structure gives automatically
\[
t_{10}=t+\Delta,\qquad
t_{01}=t-\Delta.
\tag{2}
\]

Set the base cell
\[
h=h_{00},\qquad q=q_{00},
\]
and define row/column increments
\[
a=h_{10}-h_{00},\qquad b=h_{01}-h_{00},
\tag{3}
\]
\[
c=q_{10}-q_{00},\qquad d=q_{01}-q_{00}.
\tag{4}
\]
Then the parallelogram identities give
\[
h_{11}=h+a+b,\qquad q_{11}=q+c+d.
\tag{5}
\]

## 2. Exact mixed-resultant switching identity

For every edge of the pure-cubic rectangle,
\[
12R_{ij}=h_{ij}^4+3q_{ij}^2-4h_{ij}t_{ij}.
\tag{6}
\]
Apply the mixed finite difference
\[
\Delta_\square R=R_{00}-R_{01}-R_{10}+R_{11}.
\tag{7}
\]
A direct expansion using (2)--(5) yields
\[
\boxed{
6\Delta_\square R
=
ab\,K(h,a,b)+2\Delta(a-b)+3cd,
}
\tag{8}
\]
where
\[
\boxed{
K(h,a,b)
=
6h^2+6h(a+b)+2a^2+3ab+2b^2.
}
\tag{9}
\]

Equivalently,
\[
\boxed{
2(a-b)\Delta
=
6\Delta_\square R-abK(h,a,b)-3cd.
}
\tag{10}
\]

This is an exact integer identity.  It uses only the four edge labels and does
not divide by any root gap.

## 3. Meaning of the coefficient \(a-b\)

Let
\[
\Sigma_{ij}=x_i+w_i+y_j+z_j
\]
be the unsigned sum of the four roots on edge \((i,j)\).  From (3),
\[
a=(x_1+w_1)-(x_0+w_0),
\]
while
\[
b=(y_0+z_0)-(y_1+z_1).
\]
Therefore
\[
\boxed{
a-b=\Sigma_{11}-\Sigma_{00}.
}
\tag{11}
\]

Thus the only denominator in (10) is the difference of one extremely simple
integer label attached to the two original same-level records.

## 4. Joint collision budget for scalar level and unsigned root sum

Let \(\mu_{t,\sigma}\) count ordered four-root records
\[
r=(x,y,z,w)\in A^4
\]
with
\[
P(x)-P(y)-P(z)+P(w)=t,
\qquad
x+y+z+w=\sigma
\]
for a fixed integral cubic \(P\).  Distinctness or marking can only decrease
these counts.

Put
\[
F(\alpha,\beta)=\sum_{x\in A}e(\alpha P(x)+\beta x).
\]
The generating function for \((t,\sigma)\) is
\[
F(\alpha,\beta)^2F(-\alpha,\beta)^2.
\]
Parseval and Cauchy give
\[
\sum_{t,\sigma}\mu_{t,\sigma}^2
=
\int_{\mathbb T^2}
|F(\alpha,\beta)|^4|F(-\alpha,\beta)|^4
\]
\[
\le
\left(\int|F(\alpha,\beta)|^8\right)^{1/2}
\left(\int|F(-\alpha,\beta)|^8\right)^{1/2}.
\tag{12}
\]
The coefficient-uniform two-phase sixth moment, followed by
\(\|F\|_\infty^2\le n^2\), yields
\[
\boxed{
\sum_{t,\sigma}\mu_{t,\sigma}^2
\ll_{P,\eta}M^\eta n^5.
}
\tag{13}
\]

This is the unsigned-sum analogue of the ordinary-defect collision budget.

## 5. The branch \(p\mid(a-b)\) is fifth scale

On the genuine fixed-ratio heavy family, the first-prime mark satisfies
\[
p\asymp \frac{n^2}{D}=M^{1-o(1)},
\tag{14}
\]
with the binary-score multiplicity \(D=M^{o(1)}\).  A nonzero scalar
\(t=O_P(M^3)\) has only \(O_P(1)\) prime divisors in this large range.

For a same-level pair of records, (11) shows that
\[
p\mid(a-b)
\]
is exactly
\[
\Sigma_{11}-\Sigma_{00}=jp
\tag{15}
\]
for an integer \(j\).  Since every unsigned four-root sum lies in an interval
of length \(O(M)\),
\[
|j|\ll M/p=M^{o(1)}.
\tag{16}
\]

For any fixed level \(t\) and fixed shift \(s\),
\[
\sum_\sigma
\mu_{t,\sigma}\mu_{t,\sigma+s}
\le
\sum_\sigma\mu_{t,\sigma}^2
\tag{17}
\]
by Cauchy.  Summing the \(M^{o(1)}\) possible shifts \(s=jp\), the
\(O(1)\) possible large prime marks attached to one level, and then all
levels, (13) gives
\[
\boxed{
\#\{\text{same-level record pairs}:p\mid(a-b)\}
\ll_{P,\eta}M^\eta n^5.
}
\tag{18}
\]

Thus a genuine \(n^{5+\delta}\) branch may discard all
\[
p\mid(a-b)
\]
switches at a power saving.

## 6. Prime-modular recovery of the switching offset

On the surviving branch,
\[
p\nmid a-b.
\tag{19}
\]
The first prime is polynomially large, so \(p\nmid6\).  Reducing (10) modulo
\(p\) gives the explicit recovery formula
\[
\boxed{
\Delta
\equiv
\bigl(6\Delta_\square R-abK(h,a,b)-3cd\bigr)
\bigl(2(a-b)\bigr)^{-1}
\pmod p.
}
\tag{20}
\]

Therefore the cross-switch scalar offset is no longer an independent
quantity modulo the real first-prime mark: it is determined by

* the achieved mixed resultant \(\Delta_\square R\);
* the ordinary/square-defect row and column increments \(a,b,c,d\);
* the base ordinary defect \(h\).

This is a genuine bridge from A01's real first-prime denominator to
A04/A09's achieved mixed-resultant object.

## 7. What this does and does not solve

Equation (20) does **not** identify the prime denominator \(p\) with the
mixed resultant, so by itself it does not justify applying a sparse-moduli
large sieve whose moduli are the achieved mixed resultants.  The
prime/resultant denominator mismatch identified by A09 therefore remains a
real boundary.

What has changed is that the mismatch is now one-dimensional and explicit:
outside a fifth-scale branch, the numerator \(\Delta\bmod p\) is a rational
linear function of the mixed resultant modulo \(p\).

Combined with the earlier A02/A09 conclusion that
\[
\Delta_\square R
\]
takes at least \(n^{8/5-o(1)}\) distinct nonzero values on the genuine
rectangle reservoir, the next precise question is whether (20) supplies
enough dispersion of these values **modulo the actual first prime** to gain
before absolute values are taken.
