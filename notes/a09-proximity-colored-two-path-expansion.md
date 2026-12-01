# A09 — proximity Elekes–Szabó gives colored two-path resultant expansion

Status: **PROVED external-theorem adaptation**.

This note upgrades the root-level expansion from checkpoints 2--3 to a
**marked common-neighborhood statement**.  The point is that the expanding
resultant differences are now carried by pairs of actual marked edges whose
scalar, ordinary-defect, and square-defect shifts are fixed.

## 1. External input

Solymosi--Zahl,
*Improved Elekes–Szabó type estimates using proximity*,
J. Combin. Theory Ser. A 201 (2024), 105813,
arXiv:2211.13294, prove the following asymmetric real-grid estimate.

For an irreducible constant-degree trivariate polynomial \(H\) that is
neither an axis-parallel cylinder nor an additive-group-structure
exception, and finite real sets
\[
|A_1|\le |A_2|\le |A_3|,
\]
one has
\[
\#\bigl(Z(H)\cap(A_1\times A_2\times A_3)\bigr)
\ll
(|A_1||A_2||A_3|)^{4/7}
+
|A_2||A_3|^{1/2}
+
|A_3|.
\tag{1}
\]
The implicit constant depends only on the degree.

For the graph polynomial
\[
H(y,z,w)=F(y,z)-w,
\]
the exceptional group case is exactly the Elekes--Rónyai additive or
multiplicative special form for \(F\).

Source:
https://arxiv.org/abs/2211.13294

## 2. Dense marked pair graph gives many huge common neighborhoods

Let
\[
G\subset U_A\times V_A
\]
be A04's actual marked root-pair graph.  It has
\[
|U_A|,|V_A|\le n^2,\qquad |E(G)|=n^{4-o(1)}.
\]

For ordered \(U_0,U_1\), let
\[
c(U_0,U_1)=|N(U_0)\cap N(U_1)|.
\]
Then
\[
\sum_{U_0,U_1}c(U_0,U_1)
=
\sum_V \deg(V)^2
\ge
\frac{|E(G)|^2}{|V_A|}
=
n^{6-o(1)}.
\tag{2}
\]

Since every codegree is at most \(n^2\) and there are at most \(n^4\)
ordered outer pair-pairs, (2) implies that there are
\[
n^{4-o(1)}
\tag{3}
\]
ordered pairs \(U_0,U_1\) with
\[
c(U_0,U_1)=n^{2-o(1)}.
\tag{4}
\]
For example, if \(|E|=n^{4-\varepsilon_n}\), thresholding at
\(n^{2-4\varepsilon_n}\) leaves at least \(n^{4-2\varepsilon_n-o(1)}\)
ordered pairs.

The number with equal outer pair-sum
\[
s(U_0)=s(U_1)
\]
is at most the ordinary additive energy
\[
E_+(A)\le n^3,
\]
so (3)--(4) still hold for
\[
s_0\ne s_1.
\tag{5}
\]

## 3. The actual resultant-difference polynomial

Fix one of these popular ordered outer pair-pairs and set
\[
P=N(U_0)\cap N(U_1)\subseteq A^2,
\qquad
|P|=n^{2-o(1)}.
\]
Every \(V=(y,z)\in P\) gives two **actual marked edges**
\[
(U_0,V),\qquad(U_1,V).
\]

As in checkpoint 3, define
\[
F(y,z)
=
R(U_0,(y,z))-R(U_1,(y,z)).
\tag{6}
\]
Because \(s_0\ne s_1\), this is a degree-three bivariate polynomial with
nonzero cubic part
\[
-(s_0-s_1)yz(y+z).
\]
The degree argument in
notes/a09-elekes-ronyai-zero-resultant-removal.md
proves that \(F\) is neither additive-special nor multiplicative-special.

Put
\[
S=F(P),\qquad K=|S|.
\tag{7}
\]
Every point of \(P\) gives a zero of
\[
H(y,z,w)=F(y,z)-w
\]
inside
\[
A\times A\times S.
\]
Thus
\[
|P|
\le
\#\bigl(Z(H)\cap(A\times A\times S)\bigr).
\tag{8}
\]

The polynomial \(H\) is irreducible because it is linear in \(w\), depends
on all three variables, and is not a group exception because \(F\) is not
Elekes--Rónyai special.

## 4. The proximity bound forces \(K\ge n^{3/2-o(1)}\)

If \(K\ge n\), apply (1) in the order \(n,n,K\):
\[
|P|
\ll
(n^2K)^{4/7}
+nK^{1/2}
+K.
\tag{9}
\]
Write \(K=n^\kappa\), \(1\le\kappa\le2\).  The three exponents on the
right are
\[
\frac87+\frac{4\kappa}{7},
\qquad
1+\frac\kappa2,
\qquad
\kappa.
\]
For every fixed \(\rho>0\), if
\[
\kappa\le\frac32-\rho,
\]
all three are at most \(2-c_\rho\).  This contradicts
\[
|P|=n^{2-o(1)}.
\]

If \(K<n\), order the sets as \(K,n,n\).  Then (1) gives
\[
|P|
\ll
(Kn^2)^{4/7}+n^{3/2}+n
=
n^{2-\Omega(1)},
\]
again impossible.

Therefore
\[
\boxed{
|F(P)|\ge n^{3/2-o(1)}.
}
\tag{10}
\]

This improves the \(n^{4/3-o(1)}\) value-support consequence obtainable
from the older Raz--Sharir--Solymosi energy bound on a dense restricted
subset.

## 5. Why this is a genuinely colored statement

For every common neighbor \(V\in P\), the two marked edges obey
\[
t(U_0,V)-t(U_1,V)
=
S_P(U_0)-S_P(U_1)
=:\Delta t_U,
\tag{11}
\]
\[
h(U_0,V)-h(U_1,V)
=
s(U_0)-s(U_1)
=:\Delta h_U,
\tag{12}
\]
and
\[
q(U_0,V)-q(U_1,V)
=
S_2(U_0)-S_2(U_1)
=:\Delta q_U.
\tag{13}
\]
These three shifts depend only on the fixed outer pair-pair, not on the
common neighbor.

At the same time,
\[
R(U_0,V)-R(U_1,V)
\]
takes at least
\[
n^{3/2-o(1)}
\]
distinct exact integer values as \(V\) ranges over the **actual marked
common neighborhood**.

Hence for
\[
n^{4-o(1)}
\]
ordered outer pair-pairs we have a large family of genuine marked two-paths
with fixed
\[
(\Delta t,\Delta h,\Delta q)
\]
and
\[
\boxed{n^{3/2-o(1)}}
\]
different resultant differences.

This is the colored bridge that was missing from the purely uncolored
rectangle expansion.

## 6. Exact scope

The theorem does **not** make the two edge scalar levels equal.  Their
difference is fixed but generally nonzero.  Therefore the current A03
same-level normal form cannot yet be applied without a shifted-level
extension.

This is now the precise next interface:

> prove or import a shifted-level analogue of A03's fixed
> \((t,h,h',R-R')\) divisor fibre when
> \((t'-t,h'-h,q'-q)\) is a fixed nonzero triple.

If such an analogue is divisor-sized (or even \(n^{o(1)}\)-weighted), the
\(n^{3/2-o(1)}\) colored resultant-difference support can be fed directly
into the scalar residual.
