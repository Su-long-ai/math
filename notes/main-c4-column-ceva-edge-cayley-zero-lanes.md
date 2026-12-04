# Column-Ceva zero factors are globally fourth-scale

**Branch:** \`research/c4-switch-grid-block-response-20261204\`  
**Date:** 2026-12-04  
**Status:** PROVED exact edge-Cayley retyping and global payment of every
zero factor in the column-Ceva branch.  The remaining switch-grid critical
lane is a genuine all-nonzero Ceva equation among six actual edge Cayley
increments, plus the previously isolated response-collision branch.

Continue from

\`main-c4-switch-grid-column-ceva-response-split.md\`.

For \(\kappa\ne0\), on the derivative-regular chart choose
\(c^2=-3/\kappa\) and

\[
\zeta(r)=\frac{1+cr}{1-cr}.
\tag{1}
\]

The \(4\times3\) incidence grid is

\[
r_{i,m},
\qquad
0\le i\le3,\quad 0\le m\le2,
\]

where column \(m\) is the perfect matching

\[
m=0:01|23,\qquad
m=1:02|13,\qquad
m=2:03|12.
\]

Define the actual physical edge-Cayley increment

\[
\boxed{
Z_{ij}
=
\zeta(y_{ij})-\zeta(x_{ij}),
}
\tag{2}
\]

using the selected ordered root pair on edge \(ij\).

Then the six column-Ceva factors are just sums/differences of the six
actual edge increments:

\[
\boxed{
\begin{aligned}
S_1(0)&=Z_{01}+Z_{23},&
S_2(0)&=Z_{01}-Z_{23},\\
S_0(1)&=Z_{02}+Z_{13},&
S_2(1)&=Z_{02}-Z_{13},\\
S_0(2)&=Z_{03}+Z_{12},&
S_1(2)&=Z_{03}-Z_{12}.
\end{aligned}}
\tag{3}
\]

Consequently the column-Ceva equation is exactly

\[
\boxed{
(Z_{02}+Z_{13})
(Z_{03}-Z_{12})
(Z_{01}-Z_{23})
=
(Z_{03}+Z_{12})
(Z_{01}+Z_{23})
(Z_{02}-Z_{13}).
}
\tag{4}
\]

Every lane in which one displayed factor vanishes has only

\[
\boxed{
M^{o(1)}n^4
}
\tag{5}
\]

physical hollow \(K_4\) states globally.

Thus all zero-factor lanes are below the private-\(C_4\) target on every
hard dyad, and the surviving column-Ceva branch may assume all six factors
in (4) are nonzero.

---

## 1. The two column factors recover the two actual matching edges

For column \(0\), write

\[
z_i=\zeta(r_{i,0}).
\]

The sign vectors are

\[
s_1=(-1,+1,-1,+1),
\qquad
s_2=(-1,+1,+1,-1).
\]

Hence

\[
S_1(0)
=
-z_0+z_1-z_2+z_3,
\]

\[
S_2(0)
=
-z_0+z_1+z_2-z_3.
\]

Therefore

\[
S_1(0)+S_2(0)
=
2(z_1-z_0)
=
2Z_{01},
\]

and

\[
S_1(0)-S_2(0)
=
2(z_3-z_2)
=
2Z_{23}.
\]

This proves the first row of (3).

The other two columns are identical:

- column \(1\) contains physical edges \(02,13\);
- column \(2\) contains physical edges \(03,12\).

No crossing-pair interpretation remains after this linear change.

---

## 2. Fixed nonzero Cayley increment has subpower many integer chord lifts

The key arithmetic input is stronger than injectivity of \(\zeta\).

Fix one nonzero algebraic value \(K\) of polynomial height which occurs as

\[
K=\zeta(b)-\zeta(a)
\]

for one actual integer chord.

We claim

\[
\boxed{
\#\{(x,y)\in A^2:
\zeta(y)-\zeta(x)=K\}
\le
M^{o(1)}.
}
\tag{6}
\]

The same holds with \(K\) replaced by \(-K\).

### 2.1 Exact bilinear identity

Direct subtraction gives

\[
\zeta(y)-\zeta(x)
=
\frac{2c(y-x)}
{(1-cy)(1-cx)}.
\tag{7}
\]

Thus the equation

\[
\zeta(y)-\zeta(x)=K
\]

is

\[
-Kc^2xy
+(Kc-2c)x
+(Kc+2c)y
-K
=
0.
\tag{8}
\]

The associated bilinear determinant is nonzero:

\[
(Kc-2c)(Kc+2c)
-
(-Kc^2)(-K)
=
-4c^2\ne0.
\tag{9}
\]

Equivalently,

\[
\boxed{
(-Kcx+K+2)
(-Kcy+K-2)
=
-4.
}
\tag{10}
\]

So the target chord lies on a nondegenerate rectangular hyperbola, never on
a line.

### 2.2 Rational Cayley parameter

If \(c\in\mathbb Q\), then \(K\in\mathbb Q\).

Clear the fixed polynomial-height denominators in (10).  One obtains

\[
(\alpha x+\beta)(\gamma y+\delta)=N,
\tag{11}
\]

where \(N\ne0\) is an integer of polynomial height.

Every integer solution gives a signed divisor of \(N\), and conversely each
divisor determines at most one \(x\) and one \(y\).

Hence

\[
\#\{(x,y)\}
\ll
\tau(|N|)
=
M^{o(1)}.
\tag{12}
\]

For integral \(\kappa\), the rational-\(c\) case is exactly the exceptional
coefficient family \(\kappa=-3m^2\) after a harmless rational scaling, but
no classification of \(\kappa\) is needed for (12).

### 2.3 Genuine quadratic Cayley parameter

Assume \(c\notin\mathbb Q\), with \(c^2\in\mathbb Q\).

Galois conjugation sends

\[
c\mapsto-c,
\qquad
\zeta(r)\mapsto\zeta(r)^{-1}.
\]

Put

\[
X=\zeta(x),
\qquad
Y=\zeta(y).
\]

The original equation gives

\[
Y-X=K.
\tag{13}
\]

Its conjugate gives

\[
Y^{-1}-X^{-1}=\overline K.
\tag{14}
\]

Since \(K\ne0\),

\[
\overline K
=
-\frac{K}{XY},
\]

so

\[
\boxed{
XY=-\frac K{\overline K}
}
\tag{15}
\]

is fixed.

The ordered pair \((X,Y)\) is therefore determined up to \(O(1)\) by its
fixed difference and product.  Since the Cayley map is injective on the
live chart, \((x,y)\) has \(O(1)\) possibilities.

This proves (6) in all fixed-\(\kappa\ne0\) cases.

---

## 3. A zero column factor fixes the opposite edge at divisor cost

Consider for example

\[
S_2(0)=0.
\]

By (3),

\[
Z_{01}=Z_{23}.
\tag{16}
\]

Choose the actual ordered edge \(01\) in at most

\[
n^2
\]

ways.

Its nonzero Cayley increment \(Z_{01}\) is then fixed.  Equation (6) leaves
only

\[
M^{o(1)}
\]

possible actual ordered chords on edge \(23\).

Therefore the complete matching column \(01|23\) has only

\[
\boxed{
M^{o(1)}n^2
}
\tag{17}
\]

physical realizations on this zero-factor lane.

The lane

\[
S_1(0)=0
\]

gives

\[
Z_{23}=-Z_{01}
\]

and has the same bound.

The other four factors are identical by permutation.

---

## 4. Completing a fixed opposite-edge matching costs only \(M^{o(1)}n^2\)

Fix the actual ordered chords on one opposite-edge matching, say

\[
01,\qquad23.
\]

Their two physical score differences are now fixed:

\[
d_{01}=v_1-v_0,
\qquad
d_{23}=v_3-v_2.
\]

Choose one further actual edge chord, say \(02\), in at most

\[
n^2
\]

ways.

Set \(v_0=0\).  Then

\[
v_1=d_{01},
\qquad
v_2=d_{02},
\qquad
v_3=d_{23}+d_{02}.
\tag{18}
\]

Thus the remaining three physical edge scores

\[
d_{03},\ d_{12},\ d_{13}
\]

are all fixed exact nonzero integers.

For a fixed nonzero cubic score, the actual ordered chord fibre is
\(M^{o(1)}\) by the standard binary cubic-difference divisor theorem.

Hence, once the matching \(01|23\) is fixed,

\[
\boxed{
\#\{\text{full physical }K_4\text{ completions}\}
\le
M^{o(1)}n^2.
}
\tag{19}
\]

All hollow/privacy/root-disjoint/switch-high conditions only delete
completions.

---

## 5. Global zero-factor payment

Combine (17) and (19):

\[
\boxed{
\#\{\text{hollow }K_4:S_2(0)=0\}
\le
M^{o(1)}n^4.
}
\tag{20}
\]

The same estimate holds for

\[
S_1(0),\
S_0(1),\
S_2(1),\
S_0(2),\
S_1(2).
\]

There are only six lanes, so

\[
\boxed{
\#\{\text{column-Ceva states with any zero factor}\}
\le
M^{o(1)}n^4.
}
\tag{21}
\]

The private-\(C_4\) target is

\[
M^{o(1)}nU^2.
\]

Every hard dyad has

\[
U\ge n^{1+o(1)},
\]

so

\[
n^4
\le
nU^2
\]

throughout the relevant range.

Thus every zero-factor lane is globally paid.

---

## 6. The surviving column-Ceva equation lives on actual chord labels

After deleting (21), all six quantities

\[
Z_{02}\pm Z_{13},\qquad
Z_{03}\pm Z_{12},\qquad
Z_{01}\pm Z_{23}
\]

are nonzero.

Equation (4) may therefore be written as the genuine multiplicative ratio
identity

\[
\boxed{
\frac{Z_{02}+Z_{13}}{Z_{02}-Z_{13}}
\cdot
\frac{Z_{03}-Z_{12}}{Z_{03}+Z_{12}}
\cdot
\frac{Z_{01}-Z_{23}}{Z_{01}+Z_{23}}
=
1.
}
\tag{22}
\]

Every \(Z_{ij}\) is attached to one actual selected edge chord and has a
subpower physical fibre by (6).

So the column-Ceva branch is now an honest six-edge multiplicative-energy
problem on a divisor-thin physical chord code.

No incidence-grid cross-pair label remains.

---

## 7. Relation to the tangent-Ceva branch

The tangent-Ceva carrier uses the six edge tangent slopes

\[
\rho_{ij}
=
\frac{x_{ij}+y_{ij}}
{\kappa-3x_{ij}y_{ij}}.
\]

The column-Ceva carrier now uses the six edge Cayley increments

\[
Z_{ij}
=
\frac{2c(y_{ij}-x_{ij})}
{(1-cy_{ij})(1-cx_{ij})}.
\]

Both are:

- one label per actual physical edge chord;
- rational/algebraic functions of its two true roots;
- subpower-fibre labels on the integer chord set;
- coupled by one three-factor Ceva identity.

Thus the critical short-\(C_4\) frontier has two parallel explicit
six-edge energy problems, not one explicit and one opaque determinant.

The remaining response-collision branch from the block decomposition is
still separate.

---

## 8. Pure-cube analogue

For \(\kappa=0\), the unified coordinate is

\[
w(r)=1/r.
\]

The same linear column calculation gives edge increments

\[
Z_{ij}^{(0)}
=
w(y_{ij})-w(x_{ij})
=
\frac{x_{ij}-y_{ij}}{x_{ij}y_{ij}}.
\]

A fixed nonzero value \(K\) satisfies

\[
Kxy+x-y=0,
\]

or

\[
(Kx-1)(Ky+1)=-1.
\]

After clearing the fixed rational denominator of \(K\), this again has
only \(M^{o(1)}\) integer solutions by divisor enumeration.

Therefore the zero-factor payment (21) holds in the pure-cube case as
well, with the reciprocal edge increment in place of \(Z_{ij}\).

---

## 9. Updated switch-critical frontier

The switch-grid branch may now be reduced to

\[
\boxed{
\begin{array}{ll}
\textbf{A.}&
\text{all-nonzero edge-Cayley Ceva }(22),\\[1mm]
\textbf{B.}&
\text{Cayley response collision }R_+c=R_-c.
\end{array}
}
\tag{23}
\]

Every zero column factor is already fourth-scale.

A highest-value successor for Branch A is therefore a weighted
multiplicative-energy/incidence theorem for the six divisor-thin edge
increments \(Z_{ij}\), retaining the self-high scalar \(K_4\) and rooted
books.

**Main scalar eighth remains OPEN.**
