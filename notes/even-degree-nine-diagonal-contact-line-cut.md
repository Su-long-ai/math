# Diagonal contact divisors and the full z-parallel line cut

On the genuine rational even-\(t\) degree-nine chart, suppose the
degree-three effective divisor made by the three double-root contacts
on the true diagonal cubic has its hyperplane-section class.
Then both contact divisors are cut by rational lines, and those
lines must both be parallel to the \(s\)- or the \(z\)-axis.
The entire \(z=\mathrm{constant}\) case is an \(O(M^\eta n^3)\)
sixth-scale cut, even if the genuine contact \(\lambda\) varies.
The \(s=\mathrm{constant}\) case is the cyclic quotient,
not automatically removed here. The hyperplane-section condition
holds in particular when the diagonal cubic has trivial rational
\(\operatorname{Pic}^0\); it is not presumed on all scores.

Use the true rational canonical chart and notation of the
[noncube quotient and cyclic shapes](even-degree-nine-noncube-quotient-and-cyclic-shapes.md):
\[
 \begin{gathered}
 S=\sigma R,\quad R=u^3-3ABL\,u-A^3L-B^3L^2,\quad
 Z=(u+\ell)S+\frac{A^2u-B(u^2-2ABL)}{A^3-B^3L},\\
 t^2=P_9(u)=V(u)^2 W(u)=\kappa S^3+Q_2(S,Z),\quad
 \kappa=-4/(3\sigma),\\
 4Z^3+S(3P_9+S^2)=4L .
 \end{gathered}
\]
Here \(L\ne0\) is a rational noncube score, \(\sigma\ne0\),
\(V,W\) are coprime squarefree cubics, and \(Q_2\) has degree
at most two. The entire cut concerns the actual even form,
not a completion of a square after a nontrivial shear.

## 1. The divisor on the true affine t=0 cubic

Put
\[
 {\cal D}_0=\{s^3+4z^3-4Lw^3=0\},\qquad
 P^h=\kappa s^3+w Q_2^h(s,z,w),
\]
where \(w\) is the ordinary homogenizing coordinate and
\(Q_2^h\) is homogeneous of degree two. Write \(H_0\) for its
degree-three hyperplane divisor class. The normalized plane
quotient \(u\mapsto[S:Z:1]\) is birational onto the actual
quartic, whose equation is
\[
     w(s^3+4z^3-4Lw^3)+3sP^h=0.
\]
It has no infinity intersection with \({\cal D}_0\):
its sole infinity point is \([0:1:0]\), not on
\({\cal D}_0\).

Let \(D_V,D_W\) be the effective divisors on \({\cal D}_0\)
obtained by pushing the three roots of \(V,W\), respectively,
via the actual plane normalization map. Both are rational
degree-three divisors; repeated images, if any, retain their
pushforward multiplicities. The pullback of
\({\cal D}_0\)'s equation on the plane normalization is
\(-3S V^2W\) in the affine chart. Conversely restriction
of the plane quartic equation to \({\cal D}_0\) is
\(3sP^h\). These two computations count the same local
intersection multiplicities; the pullback-and-pushforward
description is valid even at a singular plane point.
The factor \(S\) accounts exactly for the divisor
\(s=0\) on \({\cal D}_0\): intersecting the two equations
with \(s=0\) gives the same \(4z^3-4L\) in the affine
chart. Subtract that contribution. Thus
\[
                 \operatorname{div}(P^h|_{{\cal D}_0})
                        =2 D_V+D_W\sim 3H_0 .
 \tag{1}
\]
No distinctness of the diagonal images or splitting of
either cubic is needed.

Suppose \(D_V\sim H_0\). This hypothesis follows from
\(\operatorname{Pic}^0({\cal D}_0)(\mathbb Q)=0\), but is
a separate algebraic mark even when that group is nontrivial.
By (1) also \(D_W\sim H_0\). A rational effective divisor
in the hyperplane class is cut by a rational line, since
the three sections of \(\mathcal O_{{\cal D}_0}(1)\) are
the restrictions of the plane linear forms. Equivalently,
a line over the algebraic closure cutting the rational
divisor is unique, hence Galois invariant. Let the two
lines be \(L_V,L_W\). Then for rational constants
\(c_0\ne0,c_1\), equality of the restricted divisors gives
\[
 P^h=c_0 L_V^2 L_W+c_1(s^3+4z^3-4Lw^3).
 \tag{2}
\]
Indeed the ratio of the restricted sections is constant,
and their difference is a degree-three multiple of the
irreducible diagonal cubic.

Set \(w=0\) in (2). Neither line can have identically zero
leading part: otherwise \(\kappa s^3=c_1(s^3+4z^3)\)
would be impossible. The product of their leading parts
has a double linear factor, but its expression as a
binary binomial in \(s^3,z^3\) has three distinct roots
when both coefficients are nonzero. Therefore one
coefficient must vanish and the product is a pure
cube of \(s\) or \(z\). Both lines consequently have
the same leading direction. This proves the alternative
with no real or rational root assumptions at infinity.

## 2. The z-parallel alternative either splits, or has a fixed Mordell code

Write the two lines as \(z=c,z=d\) (in the order \(V,W\)).
The highest coefficients in (2) force the exact identity
\[
 P^h=\kappa (s^3+4z^3-4Lw^3)-4\kappa(z-cw)^2(z-dw).
\]
Use the original cubic-score equation to substitute the
first bracket on the actual chart, and put
\(H=1+3\kappa S=1-4R\). One obtains
\[
                  H V^2 W=-4\kappa(Z-c)^2(Z-d).
 \tag{3}
\]
Here \(H\) is exactly cubic. For reducible \(W\) the
[controlled-kernel integral transport](even-degree-nine-controlled-division-kernel.md)
already gives the requisite count. Assume \(W\) irreducible.

Every \(W\)-root maps to \(z=d\), so \(W\mid Z-d\) and its
multiplicity there is exactly one, since \(\deg Z=4\).
If \(c=d\), the \(W\)-valuation on the right of (3) is
three and on the left at most two (since \(W\nmid V\)),
impossible. If \(c\ne d\), its valuation on the right is
one, so \(W\nmid H\). The leftover linear factor of
\(Z-d\) has a simple rational root \(u_0\), not a \(W\)-root
and not a root of \(Z-c\). By (3) it is a simple root of
\(H\); the square \(V^2\) cannot account for it.
Every other root of \(H\) lies in \(Z-c\), with even
multiplicity, again by parity in (3), since \(W\) is
absent there. Thus \(H\) has one rational double root
\(\nu\ne u_0\). Rationality follows either from the
remaining degree-two rational square factor or by taking
the monic gcd of \(H,H'\).

The double root of \(R-1/4\) yields the exact identities
\[
 k=ABL=\nu^2,\qquad
 a=A^3L,\quad b=B^3L^2,\qquad
 a+b=-2\nu^3-\tfrac14,\qquad ab=\nu^6 .
\]
In particular both \(a,b\) are nonzero in the actual
double-not-triple case (since \(\nu=0\) would give a
triple root for the depressed cubic). Therefore
\[
                    [8(a-b)]^2=(4\nu)^3+4 .
 \tag{4}
\]
This is **one fixed** rational elliptic curve, not
the potentially moving native Weierstrass field of
the even chart.

When a chart has more than boundedly many actual bounded
points, its canonical normalized polynomials have polynomial
height by [interpolation and canonical normalization](even-degree-nine-integral-parameter-square-contact.md).
Thus \(k,a+b\) have polynomial height, and \(\nu,a,b\)
also do by the displayed bounded-degree equations, independently
of a prior height choice for \(A,B\). The rational points
of polynomial height on the fixed curve (4) are \(O(M^\eta)\):
the fixed Mordell–Weil lattice and the fixed-curve height
comparison give a polylogarithmic bound (no exact rank
is needed). Every such point determines \(a,b\), hence
places \(L\) in the cubeclass of nonzero \(a=A^3L\).
The total score cubeclass menu over these charts is
therefore subpower in \(M\), **across all scores**,
not a separate unknown menu per fixed \(L\).

Use the [binary pure cubeclass norm completion](pure-secant-conics-cubic-score-class-closure.md#2-exact-ideal-norm-completion):
after choosing two actual signed roots and a score
cubeclass, the remaining root and cube multiplier have
\(O(M^\eta)\) possibilities unless the two chosen scores
cancel, which costs only \(O(n^2)\) source triples.
Thus the whole score menu in (4) costs \(O(M^\eta n^2)\)
source triples and \(O(M^\eta n^3)\) exact-score pairs.
In this irreducible branch the mate need not even lie
on the same chart or carry a prime contact. Curves with
only boundedly many actual bounded points, including
nonrational charts, are paid separately for the shared
case by the finite chart list through the first actual
triple. As usual the exceptional first-triple locus
itself has the absolute sixth bound. This proves the
claimed cut for the entire shared \(z\)-parallel sector.

## 3. What the s-parallel alternative gives

**Later regular-square-contact update.** The linked cyclic chart
now has its [entire shared native \(q^2\) sector](even-degree-nine-cyclic-coupled-spacing-closure.md)
paid at the absolute sixth scale, with no height window. For an
\(s\)-parallel pair *without* a regular native square contact, the
arguments here still only give the cyclic restriction described
below, not a per-chart point bound.


For the \(s\)-parallel lines, comparison of highest
coefficients in (2) instead gives
\[
                t^2=\kappa(s-c)^2(s-d)
\]
exactly, with no \(z\)-dependence. Thus \(Z^3\in
\mathbb Q(S)\). Over the algebraic closure, adjoining
\(Z\) gives the cyclic cubic quotient extension:
\(Z\notin\overline{\mathbb Q}(S)\) since it has pole
order four at the sole pole and \(S\) has order three.
The deck transformation fixes the unique pole on the
rational parameter line. In the depressed canonical
parameter it acts by multiplication by a primitive
cube root of unity (compare the two top coefficients
of \(S\)). Then \(S\) is a cubic monomial plus a
constant, and \(Z\) has only powers \(u^4,u^1\) (its
leading term fixes its character). The exact quotient
normal form above now forces \(B=\ell=0\).
The remaining rational double-root shapes and their
fixed-score genus-two curve are described in the linked
cyclic note. Faltings finiteness separately at each
score does not imply a uniform height or curve-count
bound across the varying scores, so no general
\(s\)-parallel upper is inferred here.

The [exact algebra regression](../experiments/even_degree_nine_contact_division_checks.py)
checks the integral change of model and the polynomial valuation
pattern leading to the fixed Mordell equation. Its toy polynomials
are not presented as a genuine matched score configuration.
