# Fixed-score B09 curve transform: a fourth-moment TT* gain of \(p^{-1/4}\)

**Status: PROVED complete-score-row operator theorem on the generic nonsingular score rows. Physical superwide C4 composition remains OPEN.**

The bank-first short-C4 carrier supplies a root-scale prime

\[
p\asymp n
\]

and native transitions whose source and target chord scores are equal modulo
\(p\).  The literal antisymmetric B09 kernel on one fixed score row is much
better than the ambient score\(\times\)Cayley completion.

For one nonprincipal multiplicative character \(\chi\), let

\[
K_{S,\chi}(c,d)
=
\chi(\varphi(c,d))
\]

on the complete clean finite-field chord curve

\[
\mathcal C_S:
\qquad
P_\kappa(x)-P_\kappa(y)=S,
\qquad
S\ne0.
\]

On every nonsingular good score row,

\[
\boxed{
\|K_{S,\chi}\|_{2\to2}
\ll_P
p^{3/4}.
}
\tag{1}
\]

Thus the genuine exact-score geometry already gives a fixed-power
\(p^{-1/4}\) gain over the trivial \(O(p)\) row norm.

The proof is a fourth-moment \(TT^*\) argument.  For two different source
chords, the row correlation is one multiplicative character sum on the same
cubic score curve.  Except for \(O_P(p)\) source pairs, its rational
function has a simple zero at one source point and therefore cannot be a
nontrivial power.  The usual Weil bound on a curve gives
\(O_P(\sqrt p)\).  Summing squared correlations yields

\[
\operatorname{tr}(KK^*)^2\ll_Pp^3.
\]

The theorem also survives:

* restriction to any vertex subset of the score row;
* an exact integer transition-difference projector
  \[
  d_{\mathbf Z}(d)-d_{\mathbf Z}(c)=D
  \]
  imposed by Fourier on the exact scores.

It does **not** automatically survive an arbitrary edgewise Schur mask.
That is the remaining typing gate for the superwide C4 graph.

---

## 1. The fixed-score cubic curve

Write a chord in midpoint-gap coordinates

\[
c=(s,j),
\qquad
s=x+y,
\qquad
j=x-y.
\]

For

\[
P_\kappa(X)=X^3+\kappa X,
\]

the oriented score is

\[
P_\kappa(x)-P_\kappa(y)
=
\frac14j(j^2+3s^2+4\kappa).
\]

Hence, after fixing \(S\ne0\),

\[
\boxed{
\mathcal C_S:
F_S(s,j)
=
j^3+3js^2+4\kappa j-4S
=
0.
}
\tag{2}
\]

The curve is absolutely irreducible.

Indeed every reducible plane cubic has a linear factor.  A vertical line
\(j=j_0\) cannot divide (2): the \(s^2\)-coefficient forces \(j_0=0\),
then the constant is \(-4S\ne0\).  A nonvertical line \(s=aj+b\) also
cannot divide \(F_S\), because substituting \(j=0\) again leaves
\(-4S\ne0\).

The singular equations are

\[
6js=0,
\qquad
3j^2+3s^2+4\kappa=0,
\qquad
F_S=0.
\]

Since \(S\ne0\), \(j\ne0\), so a singular point has \(s=0\) and

\[
3j^2+4\kappa=0.
\]

Thus only \(O_P(1)\) score values \(S\) can produce a singular cubic.
They are kept on the existing exceptional-score ledger.

For every other \(S\), the projective normalization has genus one and

\[
|\mathcal C_S(\mathbf F_p)|=O_P(p).
\tag{3}
\]

---

## 2. Literal same-score B09 kernel

Use the exact antisymmetric B09 kernel

\[
\varphi(c,d)
=
\frac{N(c,d)}{\mu(c,d)}
\]

from the main parallel-ladder checkpoints.

For

\[
c=(s,j),\qquad d=(t,k)
\]

on the same score row, put

\[
A=j^2+3s^2+4\kappa.
\]

The native same-score factorization proved on the companion branch gives

\[
\boxed{
\varphi(c,d)
=
\frac{
A(j^2-k^2)(z-x)Q(z,x)
}{
2k(s-t)\bigl(j(2s+t)+k(s+2t)\bigr)
},
}
\tag{4}
\]

where

\[
x=\frac{s+j}{2},
\qquad
z=\frac{t+k}{2},
\qquad
Q(u,v)=u^2+uv+v^2+\kappa.
\]

All denominator-zero and standard B09 bad charts are bounded-degree
relations.  For a fixed source chord each meets \(\mathcal C_S\) in
\(O_P(1)\) target points.

Define \(K_{S,\chi}(c,d)\) to be \(\chi(\varphi(c,d))\) on the clean chart
and zero on the deleted \(O_P(1)\) exceptional target points.

This zeroing changes every row and column in only \(O_P(1)\) positions, so
its contribution to the operator norm is \(O_P(1)\).

---

## 3. Generic source has a simple vertical B09 zero at itself

Fix a source

\[
c=(s,j)\in\mathcal C_S.
\]

Put

\[
B=3j^2+3s^2+4\kappa.
\]

At the target point \(d=c\), assume

\[
\boxed{
sB
\bigl(3(j-s)^2+4\kappa\bigr)
P_\kappa'(x)
\ne0.
}
\tag{5}
\]

This fails at only \(O_P(1)\) points of \(\mathcal C_S\).

Take

\[
u=t-s.
\]

By the implicit-function theorem on the finite-field local ring, because
\(B\ne0\),

\[
k
=
j+a u+O(u^2),
\qquad
a=-\frac{6js}{B}.
\tag{6}
\]

Then

\[
j^2-k^2=-2ja\,u+O(u^2),
\]

\[
z-x=\frac{1+a}{2}u+O(u^2),
\]

\[
s-t=-u,
\]

and

\[
j(2s+t)+k(s+2t)
=
6js+O(u).
\]

Also

\[
Q(z,x)
=
Q(x,x)+O(u)
=
P_\kappa'(x)+O(u).
\]

Substituting into (4),

\[
\varphi(c,d)
=
C(c)\,u+O(u^2),
\tag{7}
\]

where

\[
C(c)
=
\frac{
A\,a(1+a)P_\kappa'(x)
}{
12js
}
\ne0
\]

under (5), because

\[
1+a
=
\frac{3(j-s)^2+4\kappa}{B}.
\]

Therefore

\[
\boxed{
\operatorname{ord}_{d=c}\varphi(c,d)=1
}
\tag{8}
\]

for all but \(O_P(1)\) source points.

---

## 4. Row-correlation ratio is generically not a character power

Take two distinct source chords \(c_1,c_2\in\mathcal C_S\).

Consider the rational function of the target

\[
R_{c_1,c_2}(d)
=
\frac{\varphi(c_1,d)}{\varphi(c_2,d)}.
\tag{9}
\]

Assume:

1. \(c_1\) satisfies the regularity condition (5);
2. \(\varphi(c_2,c_1)\) is finite and nonzero.

Then, by (8),

\[
\operatorname{ord}_{d=c_1}R_{c_1,c_2}=1.
\tag{10}
\]

Hence \(R_{c_1,c_2}\) is not an \(m\)-th power in the function field
\(\overline{\mathbf F}_p(\mathcal C_S)\) for any \(m\ge2\).

For each fixed \(c_1\), condition 2 fails for only \(O_P(1)\) choices of
\(c_2\):

* zeros are controlled by the already-proved fixed-source bounded fibre of
  the literal \(\varphi\) kernel;
* poles are intersections with the fixed bounded-degree B09 denominator
  charts.

Condition 1 fails for only \(O_P(1)\) choices of \(c_1\).

Therefore the number of exceptional ordered source pairs is

\[
\boxed{O_P(p).}
\tag{11}
\]

---

## 5. Weil bound for generic row correlations

Let \(\chi\ne1\) have order \(m\).

For a nonexceptional pair \((c_1,c_2)\), (10) shows that
\(R_{c_1,c_2}\) is not an \(m\)-th power.

The divisor degree of (9) is \(O_P(1)\), uniformly in the sources.
The standard multiplicative-character Weil bound on the smooth projective
normalization of \(\mathcal C_S\) therefore gives

\[
\boxed{
\left|
\sum_{d\in\mathcal C_S(\mathbf F_p)}
\chi\!\left(
R_{c_1,c_2}(d)
\right)
\right|
\ll_P
\sqrt p.
}
\tag{12}
\]

Deleting the bounded bad-chart set changes the sum by only \(O_P(1)\).

For exceptional source pairs use the trivial bound

\[
O_P(p).
\tag{13}
\]

---

## 6. Fourth \(TT^*\) moment

Let

\[
K=K_{S,\chi}.
\]

The row correlation is

\[
(KK^*)(c_1,c_2)
=
\sum_d
K(c_1,d)\overline{K(c_2,d)}.
\]

For \(c_1=c_2\),

\[
|(KK^*)(c_1,c_1)|\ll_Pp.
\]

There are \(O_P(p)\) diagonal pairs.

For all but \(O_P(p)\) off-diagonal source pairs, (12) gives

\[
|(KK^*)(c_1,c_2)|\ll_P\sqrt p.
\]

For the \(O_P(p)\) exceptional pairs use (13).

Consequently

\[
\begin{aligned}
\operatorname{tr}(KK^*)^2
&=
\sum_{c_1,c_2}
|(KK^*)(c_1,c_2)|^2\\
&\ll_P
p\cdot p^2
+
p^2\cdot p
+
p\cdot p^2.
\end{aligned}
\]

Hence

\[
\boxed{
\operatorname{tr}(KK^*)^2
\ll_P
p^3.
}
\tag{14}
\]

Since

\[
\|K\|_{2\to2}^4
\le
\operatorname{tr}(KK^*)^2,
\]

we obtain

\[
\boxed{
\|K_{S,\chi}\|_{2\to2}
\ll_P
p^{3/4}.
}
\tag{15}
\]

This is the claimed fixed-power gain.

---

## 7. Vertex restrictions preserve the bound

Let

\[
X\subseteq\mathcal C_S(\mathbf F_p)
\]

be any physical chord subset.

Let \(P_X\) be the orthogonal coordinate projection.

Then

\[
K_X=P_XKP_X,
\]

so

\[
\boxed{
\|K_X\|_{2\to2}
\le
\|K\|_{2\to2}
\ll_Pp^{3/4}.
}
\tag{16}
\]

Thus arbitrary pruning of chord **vertices** is harmless.

On a globally root-injective bank-first carrier, every physical chord maps
to a unique finite-field chord point, so (16) applies without residue
multiplicity.

---

## 8. Exact integer transition differences are legal Fourier projections

Let \(d_{\mathbf Z}(c)\) denote the exact integer cubic score of a physical
chord.

Inside one residue row \(S\bmod p\), fix an exact transition increment
\(D\) with

\[
p\mid D.
\]

On a physical vertex subset \(X\), define

\[
T_D(c,d)
=
1_{\{d_{\mathbf Z}(d)-d_{\mathbf Z}(c)=D\}}
K_X(c,d).
\tag{17}
\]

Use the exact torus projector

\[
1_{\{u=D\}}
=
\int_0^1
e(\alpha(u-D))\,d\alpha.
\]

Then

\[
T_D
=
\int_0^1
e(-\alpha D)
U_\alpha^*
K_X
U_\alpha\,d\alpha,
\tag{18}
\]

where

\[
(U_\alpha f)(c)
=
e(\alpha d_{\mathbf Z}(c))f(c)
\]

is diagonal unitary.

Therefore

\[
\boxed{
\|T_D\|_{2\to2}
\le
\|K_X\|_{2\to2}
\ll_P
p^{3/4}.
}
\tag{19}
\]

So the exact characteristic-zero transition level itself introduces no
additional norm loss.

---

## 9. Numerical regression and the stronger square-root conjecture

Direct finite-field computations on complete nonsingular score curves give
a stronger pattern:

\[
\|K_{S,\chi}\|_{2\to2}
\asymp
C\sqrt p,
\qquad
C\approx1.5\text{--}2.2
\]

across dozens of tested choices of

\[
p,\ \kappa,\ S,\ \chi.
\]

The same computations show

\[
\operatorname{tr}(KK^*)^m
\asymp
C_m p^{m+1}
\]

for fixed small \(m\).

This suggests the stronger conjecture

\[
\boxed{
\|K_{S,\chi}\|_{2\to2}
\ll_P
p^{1/2}.
}
\tag{20}
\]

The curve admits the genus-one model

\[
3Y^2
=
4SX^3-4\kappa X^2-1,
\qquad
X=\frac1{x-y},
\qquad
Y=\frac{x+y}{x-y}.
\tag{21}
\]

However exact finite checks rule out the simplest explanation: after vertex
gauges, the kernel is **not** a pure convolution depending only on the
elliptic group difference, and even \(KK^*\) is not a difference kernel.

Thus (20) would require a genuine two-variable trace-function / higher
\(TT^*\) argument.

No use of (20) is made in the proved theorem (15).

---

## 10. Exact superwide-C4 interface still open

The theorem controls the one-transition native kernel

\[
(c,d)\mapsto\chi(\varphi(c,d))
\]

on a complete fixed score row, including the exact-\(D\) projector.

A parallel C4 principal/nonprincipal ladder between two transitions

\[
E=(a,b),
\qquad
F=(a',b')
\]

uses the four-edge holonomy

\[
\frac{
\varphi(a,b)\varphi(a',b')
}{
\varphi(a,a')\varphi(b,b')
}.
\]

The cross terms \((a,a')\) and \((b,b')\) need not stay in one common score
row.

Therefore (15) is **not yet** a bound for the full hard-hard C4 graph.

Likewise an arbitrary edgewise Schur restriction of \(K_{S,\chi}\) need not
inherit (15).

The proved gain is nevertheless a new reusable local input:

\[
\boxed{
\text{complete native score row}
+
\text{nonprincipal literal B09 character}
\Longrightarrow
p^{-1/4}\text{ operator saving}.
}
\]

The next composition problem is to place one of the two root-disjoint
parallel C4 pairings into a \(TT^*\) factorization in which the vertical
native legs use (15), while the cross legs remain Hilbert coefficients or
are paid by the existing bounded-fibre / cross-ratio ledger.
