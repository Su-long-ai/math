# Adversarial closure verifier — transverse score and B09 principality have rank two on the hollow-C4 carrier

**Branch:** \`research/adversarial-closure-latest-four-route-20261204\`  
**Status:** exact tangent-rank theorem at a genuine twelve-root hollow-C4 fixture. The unrestricted scalar eighth remains OPEN.

The preceding checkpoint gave a genuine hollow C4 with

\[
\Delta_1=d_{23}-h=0
\]

but

\[
H_{\rm B09}\ne1.
\]

That proves non-divisibility of \(H_{\rm B09}-1\) by the transverse increment.

Here we prove the stronger local statement needed by a two-coordinate inverse-sieve / determinant argument:

\[
\boxed{
\operatorname{rank}
d(\Delta_1,H_{\rm B09})
=
2
}
\]

on the actual hollow-C4 tangent space at that same fixture.

Thus the transverse score equation and literal q-principal B09 equation are genuinely independent physical measurements on the full twelve-root carrier.

---

## 1. Algebraic hollow-C4 score constraints

For every edge \(ij\) of \(K_4\), write its ordered physical root pair as

\[
(x_{ij},y_{ij})
\]

and its exact cubic score

\[
d_{ij}=P(y_{ij})-P(x_{ij}),
\qquad
P(x)=x^3.
\]

A six-edge chord system comes from four physical score positions precisely when the three independent cycle equations hold:

\[
\boxed{
F_1=d_{02}-d_{01}-d_{12}=0,
}
\tag{1}
\]

\[
\boxed{
F_2=d_{03}-d_{01}-d_{13}=0,
}
\tag{2}
\]

\[
\boxed{
F_3=d_{23}-d_{13}+d_{12}=0.
}
\tag{3}
\]

The hollow/nonincidence and root-distinctness conditions are open conditions on this algebraic score carrier.

Use the exact fixture

\[
01=(-45,-5),
\qquad
23=(-40,30),
\]

\[
02=(-27,-3),
\qquad
13=(-24,18),
\]

\[
12=(-14,-42),
\qquad
03=(-36,40).
\tag{4}
\]

As proved in the companion checkpoint, this is a genuine twelve-root hollow C4.

Its scores are

\[
d_{01}=d_{23}=91000,
\]

\[
d_{02}=d_{13}=19656,
\]

\[
d_{12}=-71344,
\qquad
d_{03}=110656.
\tag{5}
\]

Hence

\[
F_1=F_2=F_3=0.
\]

---

## 2. Transverse observable

For the first root-disjoint parallel B09 rectangle,

\[
\boxed{
\Delta_1=d_{23}-d_{01}.
}
\tag{6}
\]

At the fixture,

\[
\Delta_1=0.
\]

The literal B09 holonomy is

\[
H
=
\frac{
\varphi(c_{02},e_{02})
\varphi(c_{13},e_{13})
}{
\varphi(c_{02},c_{13})
\varphi(e_{02},e_{13})
},
\tag{7}
\]

where

\[
c_{02}=(x_{01},x_{23})=(-45,-40),
\]

\[
c_{13}=(y_{01},y_{23})=(-5,30),
\]

\[
e_{02}=(x_{02},y_{02})=(-27,-3),
\]

\[
e_{13}=(x_{13},y_{13})=(-24,18).
\]

The fixture has

\[
H
=
-\frac{1036507437}{796843840}.
\tag{8}
\]

All B09 denominator factors are nonzero.

---

## 3. A hollow tangent preserving every edge score but changing B09

Vary only the edge \(02\) roots by

\[
\dot x_{02}=1,
\qquad
\dot y_{02}=81,
\tag{9}
\]

and keep all other ten roots fixed.

Since

\[
d_{02}=y_{02}^3-x_{02}^3,
\]

its first derivative is

\[
\dot d_{02}
=
3y_{02}^2\dot y_{02}
-
3x_{02}^2\dot x_{02}.
\]

At

\[
(x_{02},y_{02})=(-27,-3),
\]

\[
\dot d_{02}
=
3\cdot9\cdot81
-
3\cdot729
=
0.
\tag{10}
\]

Every other edge score is fixed, so

\[
\boxed{
\dot F_1=\dot F_2=\dot F_3=0.
}
\tag{11}
\]

Also

\[
\boxed{
\dot\Delta_1=0.
}
\tag{12}
\]

Exact rational differentiation of (7) along (9) gives

\[
\boxed{
\dot H
=
-\frac{
24102628528351
}{
5855208536320
}
\ne0.
}
\tag{13}
\]

Thus there is a genuine hollow tangent in the kernel of \(d\Delta_1\) on which \(dH\) is nonzero.

This already proves that \(dH\) is not a multiple of \(d\Delta_1\) on the hollow tangent space.

---

## 4. A second hollow tangent changes the transverse score

To prove rank two explicitly, construct another tangent by changing only the terminal roots on edges \(23,13,03\):

\[
\dot y_{23}
=
\frac1{3\cdot30^2}
=
\frac1{2700},
\]

\[
\dot y_{13}
=
\frac1{3\cdot18^2}
=
\frac1{972},
\]

\[
\dot y_{03}
=
\frac1{3\cdot40^2}
=
\frac1{4800},
\tag{14}
\]

with all other root derivatives zero.

Then

\[
\dot d_{23}=1,
\qquad
\dot d_{13}=1,
\qquad
\dot d_{03}=1,
\tag{15}
\]

and every other \(\dot d_{ij}\) is zero.

Therefore

\[
\dot F_1=0,
\]

\[
\dot F_2
=
\dot d_{03}
-\dot d_{01}
-\dot d_{13}
=
1-0-1
=
0,
\]

\[
\dot F_3
=
\dot d_{23}
-\dot d_{13}
+\dot d_{12}
=
1-1+0
=
0.
\tag{16}
\]

So this is also a genuine tangent to the hollow score carrier.

But now

\[
\boxed{
\dot\Delta_1
=
\dot d_{23}-\dot d_{01}
=
1.
}
\tag{17}
\]

---

## 5. Rank-two conclusion

Let \(T_{\rm int}\) be the internal edge-\(02\) tangent from §3 and \(T_{\rm tr}\) the score-changing tangent from §4.

On the pair of observables \((\Delta_1,H)\),

\[
d(\Delta_1,H)(T_{\rm int})
=
\left(
0,
-\frac{
24102628528351
}{
5855208536320
}
\right),
\tag{18}
\]

while

\[
d(\Delta_1,H)(T_{\rm tr})
=
(1,\ast).
\tag{19}
\]

The two vectors are linearly independent regardless of the unused value \(\ast\).

Hence

\[
\boxed{
\operatorname{rank}
d(\Delta_1,H_{\rm B09})
=
2
}
\tag{20}
\]

on the genuine hollow-C4 tangent space at the fixture.

Because all root-distinctness, hollow-hole and B09-live conditions are open, the same rank persists on a Zariski/open analytic neighbourhood of the fixture.

---

## 6. Consequence at one measuring prime

Suppose the still-open marked-completion theorem supplies a genuine transverse prime \(q\) on the same lawful C4 edge.

The two congruences

\[
\Delta_1\equiv0\pmod q,
\tag{21}
\]

\[
H_{\rm B09}-1\equiv0\pmod q
\tag{22}
\]

are therefore not only nonidentical but locally algebraically transverse on the characteristic-zero hollow carrier.

This passes the key verifier acceptance test for a same-\(q\) two-coordinate inverse:

- the second equation is not inherited from \(\Delta_1\);
- its differential remains independent after the full hollow completion equations;
- neither relation was manufactured by replacing the physical roots.

The earlier crossed-\(\mu\) hyperbola fails precisely this test.

---

## 7. What remains before a quantitative count

Rank two is a local algebraic certificate, not yet a global physical fibre theorem.

A quantitative incidence/inverse-sieve application must still control:

1. degree and height after clearing the B09 denominators;
2. exceptional components where the Jacobian rank drops;
3. physical sparse-root fibres on the common-zero variety;
4. aggregation over the moving transverse prime \(q\);
5. the positive marked-completion lower that actually retains \(q\) on the restricted C4 graph.

However the algebraic second measurement is now found.

The incidence P0 no longer needs to search for an arbitrary second native equation.

---

## 8. Verifier verdict

**PROVED**

On a genuine twelve-root hollow-C4 component,

\[
\boxed{
d\Delta_1
\ \text{and}\
dH_{\rm B09}
\text{ are linearly independent}.
}
\]

Equivalently,

\[
\boxed{
\operatorname{rank}d(\Delta_1,H_{\rm B09})=2.
}
\]

**CONSEQUENCE**

Literal q-principality is a valid primitive second physical measurement relative to the transverse q-mark.

**LIVE P0**

The remaining finite-field task is now primarily **source supply / aggregation**:

\[
\boxed{
\text{retain a power-rich transverse }q
\text{ on the lawful hollow-C4 edge family}.
}
\]

Once that is available, the principal-at-\(q\) branch has a genuine two-coordinate algebraic target; the nonprincipal-at-\(q\) branch has a genuine same-edge signed observable.

The unrestricted scalar eighth remains OPEN.
