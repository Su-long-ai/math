# Integrator checkpoint — pure-cubic exact-score row isomorphisms are divisor-sparse at fixed level

**Status: PROVED exact characteristic-zero payment for the full rational isomorphism lane.**  
This does **not** classify higher-degree isogenies or arbitrary higher-genus correspondences.

Consider the pure cubic
\[
P(x)=x^3
\]
after affine normalization and fix one nonzero exact record level
\[
h\ne0.
\]

For an exact upper pair score \(S\), the companion lower score is
\[
T=S-h.
\]
Write
\[
\mathcal C_S:\ x^3+y^3=S,
\qquad
\mathcal C_T:\ x^3+y^3=T.
\]

Whenever these genus-one curves have rational points (as every physical
pair-score row in the book does), their Jacobian / Weierstrass model is the
standard Mordell cubic
\[
\boxed{
E_S:\ Y^2=X^3-432S^2.
}
\tag{1}
\]

Two such exact-score rows are isomorphic over \(\mathbf Q\) only if
\[
\boxed{
\frac{T}{S}=\pm c^3
}
\tag{2}
\]
for one
\[
c\in\mathbf Q^\times.
\]

Conversely the positive sign is the literal homogeneous Fermat scaling and
the sign is absorbed by the standard \(j=0\) twist convention.

If
\[
c=a/b
\]
is in lowest terms, (2) gives one of
\[
\boxed{
b^3-a^3\mid h
}
\tag{3}
\]
or
\[
\boxed{
b^3+a^3\mid h.
}
\tag{4}
\]

Therefore, for polynomial-height \(h\), the number of possible rational
isomorphism classes / ratios and exact scores \(S\) is
\[
\boxed{M^{o(1)}}.
\tag{5}
\]

Hence a polynomial-size synchronized pure-cubic exact-\(h\) book cannot be
carried by many rational **genus-one isomorphism graphs**, even though all
nonzero rows become geometrically isomorphic after reduction modulo the
retained primes.

This upgrades the previous homogeneous-plane-scaling statement: arbitrary
translations of the elliptic curve do not create new row-isomorphism
classes and are paid by the same twist calculation.

---

## 1. Fermat cubic to Mordell curve

The standard birational transformation for
\[
x^3+y^3=S
\]
is
\[
X=\frac{12S}{x+y},
\qquad
Y=\frac{36S(x-y)}{x+y},
\]
on the nonzero \(x+y\) chart.

A direct substitution gives
\[
\boxed{
Y^2=X^3-432S^2.
}
\tag{6}
\]

The omitted projective point supplies the usual completion, so a physical
row with a rational point is a genus-one torsor trivialized over
\(\mathbf Q\) and hence isomorphic to its Mordell model \(E_S\).

---

## 2. Rational \(j=0\) isomorphism classes

For nonzero
\[
B,B'\in\mathbf Q,
\]
short Weierstrass curves
\[
y^2=x^3+B,
\qquad
y^2=x^3+B'
\]
are isomorphic over \(\mathbf Q\), preserving the chosen origins, only if
\[
B'=u^6B
\]
for some
\[
u\in\mathbf Q^\times.
\]

Indeed in characteristic zero an isomorphism between short Weierstrass
models with \(a_1=a_2=a_3=a_4=0\) has the scaling form
\[
x=u^2x',
\qquad
y=u^3y'
\]
after preserving the point at infinity.

Apply this to
\[
B=-432S^2,
\qquad
B'=-432T^2.
\]
Then
\[
T^2=u^6S^2,
\]
hence
\[
\boxed{
T/S=\pm u^3.
}
\tag{7}
\]

An arbitrary isomorphism of the underlying genus-one curves may additionally
translate the chosen origin by a rational point.  Translation does not
change the elliptic-curve isomorphism class, so (7) remains necessary.

Thus the exact row-isomorphism condition is precisely the cubic-twist
condition (2).

---

## 3. Fixed exact difference forces a divisor of \(h\)

Put
\[
T=S-h,
\qquad
u=a/b,
\qquad
\gcd(a,b)=1.
\]

### Positive cubic twist

If
\[
T/S=(a/b)^3,
\]
then
\[
S(b^3-a^3)=hb^3.
\]
Since
\[
\gcd(b^3-a^3,b^3)=1,
\]
\[
\boxed{
b^3-a^3\mid h.
}
\tag{8}
\]

### Negative cubic twist

If
\[
T/S=-(a/b)^3,
\]
then
\[
S(b^3+a^3)=hb^3.
\]
Again
\[
\gcd(b^3+a^3,b^3)=1,
\]
so
\[
\boxed{
b^3+a^3\mid h.
}
\tag{9}
\]

---

## 4. Divisor-subpower count

For one signed divisor
\[
d\mid h,
\]
consider first
\[
b^3-a^3=d.
\]
Factor
\[
d=(b-a)(b^2+ab+a^2).
\]

Fix
\[
r=b-a\mid d.
\]
Then
\[
a=b-r
\]
and
\[
3b^2-3br+r^2=d/r,
\]
a quadratic equation for \(b\).  Hence there are at most two integer
solutions for each \(r\mid d\).

Therefore
\[
\#\{(a,b):b^3-a^3=d\}
\ll\tau(|d|).
\]

For
\[
b^3+a^3=d
\]
use
\[
d=(b+a)(b^2-ab+a^2)
\]
and the identical argument.

Summing over divisors of \(h\),
\[
\#\{a/b:\ b^3\pm a^3\mid h\}
\ll
\sum_{d\mid h}\tau(|d|)
\ll
\tau_3(|h|)
=
M^{o(1)}.
\tag{10}
\]

---

## 5. Exact score is determined

Once the sign and \((a,b)\) are fixed,
\[
S
=
\frac{hb^3}{b^3-a^3}
\]
in the positive case, and
\[
S
=
\frac{hb^3}{b^3+a^3}
\]
in the negative case.

So the exact score menu is also \(M^{o(1)}\).

For fixed nonzero \(S\), the integer equation
\[
x^3+y^3=S
\]
has \(M^{o(1)}\) ordered physical solutions from
\[
(x+y)(x^2-xy+y^2)=S
\]
and the standard divisor/Eisenstein-norm count.

Thus the entire rational row-isomorphism lane is subpower at one fixed
literal \(h\).

---

## 6. Relation to the finite-field \(j=0\) exception

Modulo a retained prime
\[
p\equiv2\pmod3,
\]
the cube map is bijective.  Hence every two nonzero residue rows are
geometrically related by a coordinate scaling.

That finite-field fact is real and explains why modular \(j\)-variation
cannot thin pure-cubic rows.

The present theorem shows the exact characteristic-zero situation is much
more rigid:

\[
\boxed{
\text{geometric mod-}p\text{ row isomorphism}
\not\Rightarrow
\text{many rational exact-}h\text{ row isomorphisms}.
}
\]

The fixed literal difference \(h\) reduces rational twist equivalence to
the divisor equations (8)--(9).

---

## 7. Remaining pure-cubic frontier

Paid:
- homogeneous plane scaling;
- coordinate swap composed with scaling;
- in fact every rational genus-one **isomorphism graph** between
  \(\mathcal C_S\) and \(\mathcal C_{S-h}\).

Still open:
- rational isogenies of degree \(>1\) between the cubic twists;
- higher-genus correspondences in
  \[
  \mathcal C_S\times\mathcal C_{S-h};
  \]
- modular correspondences which do not lift to a rational exact carrier.

Thus the next pure-cubic arithmetic question is bounded-degree **twist
isogeny** sparsity at fixed difference \(h\), not degree-one homogeneity.

No scalar-eighth closure is claimed.
