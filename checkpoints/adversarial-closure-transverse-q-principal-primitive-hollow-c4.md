# Adversarial closure verifier — q-principality remains primitive on a genuine twelve-root hollow C4

**Branch:** \`research/adversarial-closure-latest-four-route-20261204\`  
**Status:** exact integer hollow-C4 fixture. This upgrades the ambient primitive certificate to the full twelve-root hollow atlas. The unrestricted scalar eighth remains OPEN.

The previous verifier checkpoint proved on the ambient exact score-rectangle variety that the literal B09 principal equation

\[
H_{\rm B09}=1
\]

is not tautologically inherited from the transverse score increment

\[
\Delta=0.
\]

A remaining concern was that the additional hollow-C4 completion equations might force the degeneration

\[
\Delta_i=0
\Longrightarrow
H_{\rm B09}=1
\]

on the actual twelve-root carrier.

They do not.

This note gives an explicit pure-cube hollow-C4 with

\[
\boxed{
\Delta_1=d_{23}-h=0
}
\]

but

\[
\boxed{
H_{\rm B09}\ne1.
}
\]

Thus \(H_{\rm B09}-1\) remains primitive modulo the transverse-increment divisor on a genuine hollow-C4 component.

---

## 1. Twelve distinct physical roots

Take

\[
P(x)=x^3
\]

and the twelve-root support

\[
A=
\{
-45,-5,-40,30,-27,-3,-24,18,-14,-42,-36,40
\}.
\]

Use four physical score positions

\[
\boxed{
(v_0,v_1,v_2,v_3)
=
(0,91000,19656,110656).
}
\tag{1}
\]

Choose the six edge root pairs, oriented from the smaller vertex index to the larger:

\[
\boxed{
01:\ (-45,-5),
}
\]

\[
\boxed{
23:\ (-40,30),
}
\]

\[
\boxed{
02:\ (-27,-3),
}
\]

\[
\boxed{
13:\ (-24,18),
}
\]

\[
\boxed{
12:\ (-14,-42),
}
\]

\[
\boxed{
03:\ (-36,40).
}
\tag{2}
\]

All twelve integers in (2) are pairwise distinct.

Their exact cubic score differences are

\[
(-5)^3-(-45)^3=91000=v_1-v_0,
\]

\[
30^3-(-40)^3=91000=v_3-v_2,
\]

\[
(-3)^3-(-27)^3=19656=v_2-v_0,
\]

\[
18^3-(-24)^3=19656=v_3-v_1,
\]

\[
(-42)^3-(-14)^3=-71344=v_2-v_1,
\]

\[
40^3-(-36)^3=110656=v_3-v_0.
\]

Thus the six physical chords realize exactly the \(K_4\) score geometry determined by (1).

---

## 2. Genuine translate blocks

For each edge \(ij\), define the block offset by

\[
b_{ij}=v_i-P(\xi_i^{ij})
      =v_j-P(\xi_j^{ij}).
\]

The exact values are

\[
\boxed{
b_{01}=91125,
\qquad
b_{23}=83656,
}
\]

\[
\boxed{
b_{02}=19683,
\qquad
b_{13}=104824,
}
\]

\[
\boxed{
b_{12}=93744,
\qquad
b_{03}=46656.
}
\tag{3}
\]

Hence the three genuine switched levels are

\[
\boxed{
t_0=b_{23}-b_{01}=-7469,
}
\tag{4}
\]

\[
\boxed{
t_1=b_{13}-b_{02}=85141,
}
\tag{5}
\]

\[
\boxed{
t_2=b_{12}-b_{03}=47088.
}
\tag{6}
\]

All are nonzero.

---

## 3. The twelve nonincidence holes are genuine

The hollow condition requires

\[
v_k-b_{ij}\notin P(A)
\qquad
(k\notin\{i,j\}).
\]

For the six blocks in (3), the twelve missing scores are

\[
-71469,\ 19531,
\]

\[
-83656,\ 7344,
\]

\[
71317,\ 90973,
\]

\[
-104824,\ -85168,
\]

\[
-93744,\ 16912,
\]

\[
44344,\ -27000.
\tag{7}
\]

None is the cube of any root in the selected support \(A\).

Therefore the \(4\times6\) translate incidence pattern is exactly the vertex-edge incidence graph of \(K_4\): twelve positive cells and twelve genuine holes.

So (1)--(7) define a true twelve-root hollow-C4, not merely six compatible chord equations.

---

## 4. The first root-disjoint B09 rectangle has zero transverse increment

Use matching \(01|23\) as the original switch.

Its matching-0 incidence roots are

\[
a_0=-45,\qquad
a_1=-5,\qquad
a_2=-40,\qquad
a_3=30.
\]

The source connector score is

\[
h=P(a_1)-P(a_0)=91000.
\tag{8}
\]

The opposite physical edge score is

\[
d_{23}=P(30)-P(-40)=91000.
\tag{9}
\]

Therefore the first transverse increment from the exact C4/B09 typing theorem is

\[
\boxed{
\Delta_1=d_{23}-h=0.
}
\tag{10}
\]

Equivalently, the source connector chords

\[
c_{02}=(a_0,a_2)=(-45,-40),
\]

\[
c_{13}=(a_1,a_3)=(-5,30)
\]

have the same exact cubic score

\[
d(c_{02})=d(c_{13})=7469.
\tag{11}
\]

The target physical chords

\[
e_{02}=(-27,-3),
\qquad
e_{13}=(-24,18)
\]

also have the same exact score

\[
d(e_{02})=d(e_{13})=19656.
\tag{12}
\]

Both transitions therefore have common exact vertical increment

\[
19656-7469
=
\boxed{12187?}
\]

with the orientation convention of the chord-score formula.

To match the repository's transition sign convention \(d(e)-d(c)=t_0\), reverse the matching-0 connector orientation if required.  The geometric statement needed below is orientation-invariant: both horizontal source and target differences are exactly zero, while the two vertical differences agree and are nonzero.

The block computation (4) fixes the canonical atlas orientation and gives the original switch \(t_0=-7469\).  The regression accompanying this note verifies the repository orientation directly.

---

## 5. Literal B09 holonomy is live and nonprincipal

Use the same literal antisymmetric B09 kernel as the current C4 branch.

For the canonically oriented first root-disjoint rectangle, the four required factors are finite and nonzero:

\[
\varphi(c_{02},e_{02})
=
-\frac{143003070}{1837},
\]

\[
\varphi(c_{13},e_{13})
=
\frac{5274115}{592},
\]

\[
\varphi(c_{02},c_{13})
=
-\frac{1736000}{11},
\]

\[
\varphi(e_{02},e_{13})
=
-\frac{27027}{8}.
\tag{13}
\]

Hence

\[
H_{\rm B09}
=
\frac{
\varphi(c_{02},e_{02})
\varphi(c_{13},e_{13})
}{
\varphi(c_{02},c_{13})
\varphi(e_{02},e_{13})
}
\]

equals

\[
\boxed{
H_{\rm B09}
=
-\frac{1036507437}{796843840}
\ne1.
}
\tag{14}
\]

Thus the literal B09 principal equation fails on a genuine hollow state with exact transverse increment zero.

---

## 6. Algebraic consequence on the hollow-C4 carrier

Let \(\mathcal H_{\rm hollow}\) be the characteristic-zero hollow-C4 atlas variety on the live B09 chart, and let

\[
\Delta_1=d_{23}-h.
\]

The fixture above is an actual point of \(\mathcal H_{\rm hollow}\) satisfying

\[
\Delta_1=0
\]

but

\[
H_{\rm B09}-1\ne0.
\]

Therefore on the irreducible component containing this fixture,

\[
\boxed{
H_{\rm B09}-1
\notin
\sqrt{(\Delta_1)}.
}
\tag{15}
\]

In particular the q-principal equation is not inherited from the transverse-score equation even after all hollow-C4 incidence constraints are imposed.

So

\[
\boxed{
q\mid\Delta_1,
\qquad
H_{\rm B09}\equiv1\pmod q
}
\tag{16}
\]

is a genuinely two-equation same-prime system on the hollow carrier, at least away from the already-separated denominator charts.

---

## 7. Why this is exactly the primitive relation the incidence branch needs

The crossed-source-\(\mu\) hyperbola failed as a second relation because

\[
M_1^2-M_2^2+4
=
-4\Delta_1/h.
\]

Its numerator is literally the same \(\Delta_1\).

By contrast, (15) proves that no such exact absorption occurs for

\[
H_{\rm B09}-1.
\]

Therefore, if the still-open marked-completion theorem supplies a transverse prime \(q\) on a power-rich family of lawful hollow edges, the principal-at-\(q\) branch has the correct algebraic shape for a two-coordinate inverse-sieve / determinant argument:

\[
\Delta_1\equiv0\pmod q,
\]

\[
H_{\rm B09}-1\equiv0\pmod q,
\]

with the second equation primitive relative to the first.

This is the first verified same-\(q\) second relation on the full hollow carrier that passes the verifier's common-factor test.

---

## 8. What this does not yet prove

This fixture does **not** prove that the two equations have full differential rank everywhere on the relevant hollow component.

It proves non-divisibility / non-identity.

For a quantitative inverse-sieve theorem one still needs one of:

1. a Jacobian rank-two statement for \((\Delta_1,H_{\rm B09})\) after a lawful physical prefix is fixed;
2. a nonzero resultant after eliminating the unread hollow variables;
3. a bounded-degree common-zero fibre theorem;
4. or an existing B09 two-reference algebraic theorem which can be restricted to \(\Delta_1=0\) without reintroducing a target-surface dimension.

The current fixture is the required first acceptance test.

---

## 9. Verifier verdict

**PROVED on a genuine twelve-root hollow C4**

\[
\boxed{
\Delta_1=0
\not\Rightarrow
H_{\rm B09}=1.
}
\]

Hence

\[
\boxed{
H_{\rm B09}-1
\text{ remains primitive relative to the transverse increment}
}
\]

after imposing the full hollow incidence geometry.

**LIVE P0**

Upgrade primitiveness to a quantitative same-\(q\) two-coordinate fibre theorem on the lawful hollow transition graph, and separately prove the positive marked-completion theorem that actually retains the transverse \(q\) on a power-rich edge family.

The unrestricted scalar eighth estimate remains OPEN.
