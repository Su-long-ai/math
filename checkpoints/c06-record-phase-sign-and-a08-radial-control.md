# C06 checkpoint — the physical exact-record phase uses the product sign; A08 is a sharp sign-control family

**Issue:** #27  
**Branch:** \`research/c06-counterexample-stress\`  
**Status:** PROVED character-orientation audit + growing exact-carry control family. Scalar eighth remains open.

C04's corrected tensor checkpoint leaves the combined exact-record phase in
the schematic form
\[
\Phi_\sigma(q,d)
=
\theta(c,d)\,\theta(c',d')^\sigma,
\qquad
\sigma\in\{+1,-1\},
\]
for
\[
q=(c,c')\in\mathcal E_g(t),
\qquad
d=(d,d')\in\mathcal E_h(t).
\]

For the actual A03 scalar branch the sign is not ambiguous.

A03's exact switching identity is
\[
\chi(W_\square)
=
\chi(-1)\chi(\xi)\chi(\zeta).
\]
The outer and inner switching factors therefore carry the **same**
multiplicative character with the same exponent.  The B09 physical phase on
one crossed transition is
\[
\chi(\theta)=\chi(\lambda)\overline{\chi(\mu)}.
\]
Reversing a crossed transition obeys
\[
\theta(d,c)
=
-\frac{g}{h}\theta(c,d),
\]
which is only a row-diagonal character gauge and does not invert \(\theta\).

Hence, up to a factor depending only on the fixed ordered row pair,
the physical exact-record character is
\[
\boxed{
\Phi(q,d)
=
\theta(c,d)\theta(c',d').
}
\]

This sign matters sharply.  The known A08 exact-carry affine family is a
growing counterexample to the inverse-sign convention, while it has an
absolute fibre bound for the correct product sign.

---

## 1. Pure-cube radial chord formula

Take
\[
P(X)=X^3
\]
over \(\mathbf F_p\).

Fix a nondegenerate chord shape
\[
(a,b),
\qquad
ab(a-b)(a^2+ab+b^2)\ne0.
\]

For \(r\ne0\), let
\[
c_r=(ar,br).
\]

For distinct nonzero \(r,s\), the source and target score rows are
\[
g_r=r^3(a-b)(a^2+ab+b^2),
\]
\[
g_s=s^3(a-b)(a^2+ab+b^2).
\]

The gap ratio is
\[
\alpha=\frac rs.
\]

Using the physical B09 definitions,
\[
\lambda
=
\frac{g_s}{g_r}\alpha-\alpha^{-1}
=
-\frac{s(r-s)}{r^2}.
\]

For pure cubes
\[
Q(u,v)=u^2+uv+v^2.
\]
The second B09 phase has numerator
\[
N
=
(z-x)Q(w,y)-(w-y)Q(z,x)
\]
and denominator
\[
D=P(z)-P(x).
\]
Substituting
\[
x=ar,\ y=br,\ z=as,\ w=bs
\]
gives
\[
N
=
ab(a-b)(r-s)(r^2+rs+s^2),
\]
\[
D
=
-a^3(r-s)(r^2+rs+s^2).
\]
Therefore
\[
\mu
=
-\frac{b(a-b)}{a^2}.
\]

Thus
\[
\boxed{
\theta_{a,b}(r,s)
=
K(a,b)\,f_r(s),
}
\]
where
\[
K(a,b)=\frac{a^2}{b(a-b)},
\qquad
f_r(s)=\frac{s(r-s)}{r^2}.
\]

The entire dependence on the radial parameters \(r,s\) is universal.

---

## 2. Two radial chord shapes in one exact record

Now take a second nondegenerate shape
\[
(c,d)
\]
and define
\[
q_r=(c_r,c'_r),
\qquad
c'_r=(cr,dr).
\]

For two records \(q_r,q_s\),
\[
\theta(c_r,c_s)
=
K(a,b)f_r(s),
\]
\[
\theta(c'_r,c'_s)
=
K(c,d)f_r(s).
\]

Therefore the two possible record phases are:

### inverse-sign convention
\[
\boxed{
\Phi_-(q_r,q_s)
=
\frac{K(a,b)}{K(c,d)},
}
\]
which is completely independent of \(r,s\);

### physical product convention
\[
\boxed{
\Phi_+(q_r,q_s)
=
K(a,b)K(c,d)\,f_r(s)^2.
}
\]

So the wrong inverse sign has a full linear target fibre, while the physical
product sign does not.

For fixed source \(r\) and fixed nonzero phase value \(\varphi\),
\[
f_r(s)^2
=
\text{constant}
\]
is a polynomial equation of degree at most four in \(s\).  Hence
\[
\boxed{
\#\{s:\Phi_+(q_r,q_s)=\varphi\}\le4.
}
\]

This is an absolute rooted record-phase fibre on the radial carrier.

---

## 3. The A08 exact-carry family is exactly radial modulo \(p\)

The integrated A08 affine family uses
\[
(x_r,y_r,z_r,w_r)
=
p\,B+r\,V
\]
with
\[
V=(289,78,2809,2808).
\]

Thus modulo \(p\),
\[
c_r=(289r,78r),
\]
\[
c'_r=(2809r,2808r).
\]

Over the integers every record has the same exact nonzero carry
\[
t_0
=
-1111111014653925143040\,p^3.
\]

Hence A08 is not merely a modular toy: it is a genuine growing exact-\(t\)
record family whose mod-\(p\) crossed phases are exactly the radial formulas
above.

For \(p=10007\),
\[
K(289,78)=8765,
\qquad
K(2809,2808)=6919,
\]
so
\[
\boxed{
K(289,78)/K(2809,2808)=1692\pmod{10007}.
}
\]

Directly on the 100-record A08 fixture:

- the inverse-sign record phase equals \(1692\) on all \(100\cdot99\)
  ordered distinct record pairs;
- the product-sign phase has rooted fibres of size at most \(3\) on this
  finite range, consistent with the theoretical bound \(4\).

The same inverse-sign constancy occurs for other admissible primes because
it is the symbolic radial identity, not a numerical accident.

---

## 4. Consequence for the current C04 successor

The A08 affine matching is one of the strongest known exact-carry controls.
It would completely kill any proposed theorem using
\[
\theta(c,d)/\theta(c',d')
\]
as the physical record phase.

It does **not** kill the actual scalar phase
\[
\theta(c,d)\theta(c',d').
\]

Indeed on this extremizer the exact carry plus the shared character improves
the rooted target fibre to \(O(1)\).

Thus:

\[
\boxed{
\text{the sign/conjugation convention must be fixed before any
record-level }C_4\text{ count.}
}
\]

For the A03 scalar branch the correct convention is the product sign, up to
fixed row gauges.

---

## 5. Regression role

The attached regression evaluates the exact A08 integer records and checks
both conventions.

It is intentionally a two-sided guard:

1. the inverse convention must remain completely flat;
2. the physical product convention must remain nonconstant with small
   rooted fibres.

Any future refactor which accidentally conjugates the second crossed leg at
the record level will turn a safe extremizer into a false large phase fibre.

---

## 6. Highest-value successor

The radial family now supplies a positive control, not a counterexample.

The next C06 stress target is the actual product phase
\[
\Phi(q,d)=\theta(c,d)\theta(c',d')
\]
under the two exact carry equations.

Search for a genuinely non-radial exact-\(t\) family with a growing fixed
\(\Phi\)-fibre.  If none exists, eliminate the target record variables using

\[
P(d_1)-P(d_2)=h,
\qquad
P(d_1')-P(d_2')=h,
\qquad
\omega(d)-\omega(d')=t,
\]
together with
\[
\Phi(q,d)=\varphi,
\]
and prove the strongest bounded-degree / divisor-fibre theorem that survives.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
