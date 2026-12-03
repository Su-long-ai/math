# Integrator checkpoint — native Mellin conic pullbacks are either paid genus-one isogeny carriers or genuinely higher genus

**Status: PROVED structural split for the nonpure smooth-row branch. Scalar eighth remains OPEN on the higher-genus branch.**

Assume the depressed cubic
\[
P_\kappa(x)=x^3+\kappa x,
\qquad
\kappa\ne0,
\]
and work on two smooth nonexceptional p-score rows
\[
E_+=E_{\Lambda_+},
\qquad
E_-=E_{\Lambda_-},
\qquad
\Lambda_+-\Lambda_-=H\ne0.
\]

C01's native-Mellin strictness inverse says that a power excess forces many
physical records whose pair-potential coordinates \((A,B)\) lie on one
source-pair ratio fibre
\[
(A-A_i)(B-B_i)
=
\lambda(A-A_j)(B-B_j).
\tag{1}
\]

On the live nondegenerate lane, (1) is a Möbius graph
\[
\boxed{
B=M(A)
}
\tag{2}
\]
for one fractional-linear map \(M\in\operatorname{PGL}_2\).

Let
\[
\Phi_+:E_+\to\mathbf P^1_A,
\qquad
\Phi_-:E_-\to\mathbf P^1_B
\]
be the genuine pair-potential maps.  The physical carrier is therefore a
component of the fibre product
\[
\boxed{
\Gamma_M:
\Phi_-(V)=M(\Phi_+(U))
\subset E_+\times E_-.
}
\tag{3}
\]

Every irreducible one-dimensional live component \(\Gamma\) of (3) satisfies
the following dichotomy:

\[
\boxed{
g(\widetilde\Gamma)=1
\quad\text{or}\quad
g(\widetilde\Gamma)\ge2.
}
\tag{4}
\]

Genus zero is impossible.

Moreover, the genus-one case is already paid on the nonpure branch:
\(\widetilde\Gamma\) gives an isogeny of degree at most \(36\) between
\(E_+\) and \(E_-\).  C02's nonzero-shift \(j\)-invariant theorem then allows
only \(O_{\kappa}(1)\) p-row residues \(\Lambda_+\) for this case.  Hence the
total genus-one native-Mellin conic sector is at the cubic baseline.

Consequently, after the existing singular/degenerate ledgers,

\[
\boxed{
\text{nonpure native-Mellin strictness failure}
\Longrightarrow
\text{a power-rich component of }\Gamma_M\text{ with genus }\ge2.
}
\tag{5}
\]

This is a genuine narrowing: the remaining nonpure algebraic obstruction is
not an arbitrary elliptic correspondence and not a hidden row isomorphism.
It is a bounded-degree **higher-genus fibre product** of the two exact
pair-potential covers.

---

## 1. Degree of the pair-potential map

Fix one smooth pair-score row
\[
E_\Lambda:
x^3+y^3+\kappa(x+y)=\Lambda.
\]

The A01 pair-code theorem proves that fixing
\[
(\Lambda,A)
\]
leaves at most six ordered pair states \((x,y)\) on the live algebraic
chart.  Algebraically this says the rational potential map
\[
\Phi:E_\Lambda\to\mathbf P^1
\]
has degree at most
\[
\boxed{\deg\Phi\le6.}
\tag{6}
\]

Equivalently, using the pair-sum coordinate \(s=x+y\), the relation
\[
s^3-(3A+2\kappa)s+2\Lambda=0
\]
has at most three \(s\)-values, and the ordered pair involution contributes
at most a factor two.

Thus both
\[
\Phi_+,\Phi_-
\]
have degree at most six.

---

## 2. Projection degrees of the fibre product

On the nondegenerate ratio-fibre lane, (1) is equivalent to (2).

Fix
\[
U\in E_+.
\]
Then \(A=\Phi_+(U)\) is fixed, hence
\[
B=M(A)
\]
is fixed.  The target points \(V\in E_-\) satisfy
\[
\Phi_-(V)=B.
\]
There are at most six of them.

Therefore every irreducible component of (3) which dominates \(E_+\) has
projection degree
\[
\boxed{
\deg(\Gamma\to E_+)\le6.
}
\tag{7}
\]

By symmetry,
\[
\boxed{
\deg(\Gamma\to E_-)\le6.
}
\tag{8}
\]

A vertical or horizontal one-dimensional component would require the
Möbius relation itself to degenerate into an identically vanishing
vertical/horizontal factor.  These are exactly the shared-potential /
zero-denominator degeneracies already separated in the native-Mellin
inverse.  On the live lane both projections are nonconstant.

---

## 3. Genus zero is impossible

Let
\[
\widetilde\Gamma
\]
be the normalization of one live irreducible component.

If
\[
g(\widetilde\Gamma)=0,
\]
then
\[
\widetilde\Gamma\simeq\mathbf P^1
\]
over the algebraic closure.

But either nonconstant projection
\[
\widetilde\Gamma\to E_+
\]
would be a nonconstant morphism from genus zero to genus one.

Riemann--Hurwitz gives
\[
-2
=
d(2\cdot1-2)+R
=
R\ge0,
\]
a contradiction.

Hence
\[
\boxed{
g(\widetilde\Gamma)\ge1.
}
\tag{9}
\]

---

## 4. Genus one gives a bounded-degree row isogeny

Assume
\[
g(\widetilde\Gamma)=1.
\]

Choose origins on
\[
\widetilde\Gamma,\ E_+,\ E_-.
\]
Each nonconstant projection is a translation followed by an isogeny.

Let
\[
f_+:\widetilde\Gamma\to E_+,
\qquad
f_-:\widetilde\Gamma\to E_-.
\]
By (7)--(8),
\[
\deg f_+,\deg f_-\le6.
\]

Let
\[
\widehat f_+:E_+\to\widetilde\Gamma
\]
be the dual isogeny.  Then
\[
f_-\circ\widehat f_+
:
E_+\to E_-
\]
is an isogeny of degree
\[
\boxed{
\deg(f_-\circ\widehat f_+)
=
\deg f_-\deg f_+
\le36.
}
\tag{10}
\]

So every genus-one live component forces a degree-\(\le36\) isogeny between
the two p-score rows.

---

## 5. Invoke the corrected C02 row-shift theorem

C02 proves for
\[
\kappa\ne0
\]
and fixed nonzero row shift
\[
H=\Lambda_+-\Lambda_-
\]
that, outside one fixed finite bad-prime set, only
\[
O_{\kappa,D}(1)
\]
values of \(\Lambda_+\) can make
\[
E_{\Lambda_+}
\quad\text{and}\quad
E_{\Lambda_+-H}
\]
isogenous with degree at most \(D\).

Take
\[
D=36.
\]

Therefore the genus-one components of (3) occur on only a bounded p-row
menu.  In one canonical \(p\times q\) matrix their total zero-curl
rectangle contribution is at most
\[
O_\kappa(pq^2)
=
n^{3+o(1)},
\]
the already-paid cubic baseline.

Thus a fixed-power \(n^{3+\delta}\) excess cannot be carried by the
genus-one branch.

---

## 6. Exact remaining nonpure carrier

After removing:

- singular pair-score rows;
- zero/shared-potential native-Mellin lanes;
- genus-one fibre-product components;

every power-rich native-Mellin ratio fibre on the nonpure branch lies on a
component
\[
\boxed{
\widetilde\Gamma
\text{ of genus }\ge2,
\qquad
\deg(\widetilde\Gamma\to E_\pm)\le6.
}
\tag{11}
\]

This is much narrower than an arbitrary bounded-degree correspondence.

The next arithmetic theorem may therefore target exactly these
bounded-cover higher-genus curves, with the synchronized CRT integer
provenance retained.

Possible useful inputs are:

1. the common second-lift cocycle \(L(C)\);
2. exact-score low-doubling vs nonzero lift curvature;
3. simultaneous p/q reductions;
4. integral-point bounds specialized to this fixed-degree fibre-product
   family.

No claim is made that genus \(\ge2\) alone gives a uniform subpower physical
point bound.

---

## 7. Pure cubic

When
\[
\kappa=0,
\]
C02's row-isogeny sparsity is unavailable because all smooth geometric rows
have \(j=0\).

The present genus split still holds abstractly, but the genus-one branch is
not paid by row-isogeny counting.

The exact homogeneous scaling sublane is separately paid by
\`notes/integrator-pure-cubic-homogeneous-scaling-divisor-sparsity.md\`.

No scalar-eighth closure is claimed.
