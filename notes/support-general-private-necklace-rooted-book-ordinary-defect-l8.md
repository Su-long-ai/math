# General private necklaces: a global Lai--Wu square bound for rooted-book ordinary-defect slices

**Branch:** \`research/main-general-induced-necklace-code-budget\`  
**Date:** 2026-12-04  
**Status:** PROVED weighted rooted-book \(L^8\) estimate and a high-dyad compressed-defect terminal. The unrestricted code budget remains OPEN.

A rooted proper book must keep the horizontal chord coordinate if one wants to
use the 2026 Lai--Wu cubic \(L^8\) theorem. There is, however, one global
quantity for which the horizontal coordinate is retained exactly rather than
summed out.

For every rooted book mark, select one canonical proper four-root witness and
record its **ordinary triangle defect**
\[
J=(a'-a)-\bigl((u-v)-(u'-v')\bigr).
\]

If two marks lie in the same rooted book and have the same \(J\), subtracting
their two six-root identities gives an exact eight-root equality of both the
first moment and the cubic moment. Hence the global square sum of the
\(J\)-slices is bounded by the Lai--Wu \(L^8\) moment.

## 1. Canonical defect slices of one rooted proper book

Use the rooted book
\[
\mathcal B(a',a)
\]
from the long-necklace trace reduction. Put
\[
h=P(a')-P(a)\ne0,\qquad j=a'-a.
\]

For every mark
\[
d\in\mathcal B(a',a)
\]
choose one canonical proper witness
\[
d=P(u)-P(v),\qquad d-h=P(u')-P(v'),
\tag{1}
\]
with
\[
a',a,u,v,u',v'
\]
pairwise distinct.

Define
\[
\lambda(d)=(u-v)-(u'-v')
\tag{2}
\]
and
\[
\boxed{J_{a',a}(d)=j-\lambda(d).}
\tag{3}
\]

Let
\[
c_{a',a}(J)
=
\#\{d\in\mathcal B(a',a):J_{a',a}(d)=J\}.
\tag{4}
\]
Then
\[
B_{a',a}=\sum_J c_{a',a}(J).
\tag{5}
\]

## 2. A same-\(J\) pair is an exact \((1,3)\) eight-root collision

Take two canonical marks
\[
d,e\in\mathcal B(a',a)
\]
with the same \(J\). Write the second witness as
\[
e=P(s)-P(t),\qquad e-h=P(s')-P(t').
\tag{6}
\]

Equality of ordinary defects gives
\[
(u-v)-(u'-v')=(s-t)-(s'-t').
\tag{7}
\]
The rooted book equations give
\[
P(u)-P(v)-P(u')+P(v')
=
h
=
P(s)-P(t)-P(s')+P(t').
\tag{8}
\]

Rearranging,
\[
u+v'+t+s'=v+u'+s+t',
\tag{9}
\]
and
\[
P(u)+P(v')+P(t)+P(s')
=
P(v)+P(u')+P(s)+P(t').
\tag{10}
\]

Thus every pair counted by \(c_{a',a}(J)^2\) gives an ordered eight-root
solution to simultaneous equality of the first and cubic moments. Repeated
roots between the two canonical marks are allowed in the ambient \(L^8\)
moment and cause no problem.

## 3. The anchor multiplicity is only subpower

An ordered eight-root solution arising from (9)--(10) determines
\[
h=P(u)-P(v)-P(u')+P(v').
\tag{11}
\]
For \(h\ne0\), the number of ordered anchor pairs
\[
(a',a)\in A^2,\qquad P(a')-P(a)=h
\]
is
\[
r(h)\le L=M^{o(1)}.
\tag{12}
\]

Once the anchor pair is chosen, \(j=a'-a\) and hence the common \(J\) are
determined. Therefore the map from a pair of rooted-book marks with common
\(J\) to the eight-root moment solution has multiplicity \(M^{o(1)}\).

## 4. Global Lai--Wu bound

Put
\[
\mathcal E_{\rm ord}
=
\sum_{a'\ne a}\sum_J c_{a',a}(J)^2.
\tag{13}
\]

After the fixed integral depression
\[
P(x)=x^3+\kappa x+\text{constant},
\]
equality of first moments makes the linear term cancel from (10). Hence
(9)--(10) are a subcount of the discrete \(L^8\) moment on
\[
x\mapsto(x,x^3).
\]

Using Lai--Wu,
\[
\boxed{
\mathcal E_{\rm ord}
\ll
M^{o(1)}
M^{1/2-1/47500+\varepsilon} n^4.
}
\tag{14}
\]

At
\[
M=n^{2+o(1)},
\]
this becomes
\[
\boxed{
\mathcal E_{\rm ord}
\ll
n^{5-\sigma+o(1)},
\qquad
\sigma=\frac1{23750}.
}
\tag{15}
\]

No fixed horizontal column was assumed. The horizontal coordinate is exactly
the equality (7) retained inside the moment.

## 5. Compressed ordinary-defect books have a square-sum saving

Let
\[
s_{a',a}
=
|\{J:c_{a',a}(J)>0\}|.
\tag{16}
\]

If \(s_{a',a}\le S\) on a selected family of rooted pairs, Cauchy gives
\[
B_{a',a}^2
\le
S\sum_J c_{a',a}(J)^2.
\]

Summing (14),
\[
\boxed{
\sum_{\substack{a'\ne a\\s_{a',a}\le S}}
B_{a',a}^2
\ll
M^{o(1)}
S\,M^{1/2-1/47500+\varepsilon}n^4.
}
\tag{17}
\]

At critical height,
\[
\boxed{
\sum_{s_{a',a}\le S}B_{a',a}^2
\ll
S\,n^{5-\sigma+o(1)}.
}
\tag{18}
\]

## 6. Insert into the two-mark propagation ledger

On the almost-regular long carrier, B16 gives
\[
\mathcal I_\ell^{\rm priv}(U)
\ll
M^{o(1)}
d^{2\ell-5}
\sum_{a_0,a_1,a_2}
B_{a_1,a_0}B_{a_2,a_1},
\qquad d=U/n.
\tag{19}
\]

Since the rooted book matrix is symmetric,
\[
\sum_{a_0,a_1,a_2}
B_{a_1,a_0}B_{a_2,a_1}
=
\sum_{a_1}
\left(\sum_a B_{a_1,a}\right)^2.
\tag{20}
\]

If all used rooted pairs satisfy \(s_{a',a}\le S\), then
\[
\left(\sum_a B_{x,a}\right)^2
\le
n\sum_a B_{x,a}^2.
\]
Using (17),
\[
\boxed{
\mathcal I_{\ell,\mathrm{ord}\le S}^{\rm priv}(U)
\ll
M^{o(1)}
S\,M^{1/2-1/47500+\varepsilon}
n^5 d^{2\ell-5}.
}
\tag{21}
\]

At critical height,
\[
\boxed{
\mathcal I_{\ell,\mathrm{ord}\le S}^{\rm priv}(U)
\ll
S\,n^{6-\sigma+o(1)}d^{2\ell-5}.
}
\tag{22}
\]

The target is \(n^3d^{2\ell-2}\). Thus this compressed ordinary-defect
sector is paid whenever
\[
\boxed{
S
\le
M^{o(1)}
\frac{d^3}{n^{3-\sigma}}.
}
\tag{23}
\]

## 7. Top-dyad consequence

At \(d\asymp n\), condition (23) becomes
\[
\boxed{S\le n^{\sigma-o(1)}.}
\tag{24}
\]

Therefore, after the compressed sector is paid, every relevant high rooted
book in the surviving top-dyad family may be required to have polynomial
ordinary-defect breadth
\[
\boxed{
s_{a',a}>n^{1/23750-o(1)}
}
\tag{25}
\]
unless its contribution has already been absorbed by another paid
book-light/startup-support sector.

## 8. Scope

This does **not** imply a pointwise near-linear cap on \(B_{a',a}\). A book
may be large by spreading across many ordinary defects, exactly the
variable-horizontal residual isolated in the short-\(C_4\) work.

The live near-top sector is now narrower: adjacent rooted-book products are
high, the true edge scores are rainbow, broad full-label support yields the
high-\(R\)/common-level carrier, and every surviving high book is broad in a
genuine ordinary chord coordinate.

The next Lai--Wu adaptation should therefore be an expansion theorem for this
broad horizontal-defect distribution, not another fixed-column estimate.
