# Integral transport and a controlled kernel on the even degree-nine chart

The shared true even-\(t\) genus-one degree-nine sector has an
\(O(M^\eta n^3)\) sixth-moment cut whenever its actual
\(2\)-division cubic has a rational root, or its étale
\(2\)-division algebra is in a fixed finite list. The chart's
\(j\)-invariant, pole-contact label, and arithmetic heights can
all vary. This works without any native prime-square mark.
It does not impose those kernel assumptions on all charts.

Use the canonical true plane quotient \(s=S(u),z=Z(u)\) and
\(t^2=P_9(u)=V(u)^2W(u)\), with cubic \(V,W\) squarefree and
coprime. The cases already cut by ramification or calibrated
multiple points are not needed. A constant can be absorbed into
\(W\) so that \(V\) is monic. We use the
[canonical polynomial-height and rational inverse facts](even-degree-nine-integral-parameter-square-contact.md).
If too few actual points determine a geometric chart or its
rational plane model, that chart has only boundedly many relevant
preimages and is paid by the finite geometric chart list.
Otherwise \(S,Z,P_9\) have rational coefficients of polynomial
height. The monic \(V\) is the monic gcd of \(P_9,P_9'\),
so its coefficients, and those of \(W=P_9/V^2\), have
polynomial height by bounded-degree rational linear algebra.

## A fixed lattice for each of the two native normalization coordinates

Away from the bounded number of singular plane images, the
actual plane parameter \(u\) is rational and lies on a fixed
denominator lattice \(D u\in\mathbb Z\) for the whole chart,
as obtained from the monic equation of \(S(u)-s\). The
possible actual points with \(V(u)=0\) are bounded in number,
and can also be paid directly. Elsewhere
\[
                       y=t/V(u),\qquad y^2=W(u)
\]
are the actual normalization coordinates. Although division
by \(V(u)\) on its own gives point-dependent denominators,
the exact square relation removes that issue. If \(C\) is
a common denominator of the four coefficients of \(W\),
then \(C D^3 W(u)\in\mathbb Z\) for every such \(u\).
The reduced denominator \(b\) of a rational \(y\) therefore
satisfies \(b^2\mid C D^3\); in particular the fixed integer
\(C D^3\) clears every \(y\). No per-point choice of model,
or uniformity assumption on denominators in the input, is used.

Write \(W(u)=w_3u^3+w_2u^2+w_1u+w_0\), \(w_3\ne0\).
Set \(X=w_3u+w_2/3,\ Y=w_3 y\). This gives the short equation
\[
 Y^2=X^3+\left(w_1w_3-\frac{w_2^2}{3}\right)X+
 \left(w_0w_3^2-\frac{w_1w_2w_3}{3}+\frac{2w_2^3}{27}\right).
\]
Let one polynomial-height integer \(\Lambda\) clear the
fixed denominators of these coefficients and of all \(X,Y\).
Then \(X^*=\Lambda^2 X,Y^*=\Lambda^3 Y\) are actual integral
points on one integral Weierstrass equation of nonzero
polynomial-height discriminant. The correspondence is
injective on the smooth chart points under consideration:
\((X^*,Y^*)\) gives \(u,y\), then \((S(u),Z(u),V(u)y)\),
hence the original signed roots. The nontrivial 2-torsion
\(x\)-coordinates have exactly the étale algebra
\(\mathbb Q[U]/(W(U))\), by the invertible affine change.

## Descent and the global charge

The rank is \(O(1+\omega(|\Delta|))=o(\log M)\) when the
2-division algebra comes from a fixed finite list, by
2-descent over that fixed algebra. For just one rational
root, the rational \(2\)-isogeny and its dual similarly
have Kummer maps supported on the primes of the (scaled)
model discriminants. This gives the same rank bound even
though the other two roots may generate a varying
quadratic field. Details of both standard sufficient rank
bounds are provided in the
[controlled-descent note](varying-j-integral-secant-models.md#1-unrestricted-j-with-a-controlled-descent).

The [Helfgott–Venkatesh integral-point bound, Corollary 3.11](https://arxiv.org/pdf/math/0405180),
in the integer-point form of
[Bhargava et al., Theorem 5.1](https://arxiv.org/pdf/1701.02458),
now gives \(O(M^\eta)\) actual points per chart for every
\(\eta>0\). The genuine integrality was necessary here;
a bounded rational projective height alone would not apply
this theorem. With a varying irreducible cubic 2-division
field \(K\), the same transport instead gives the weaker
\(O(M^\eta|\operatorname{Disc}K|^{0.112})\), by the
[Brumer–Kramer/class-group bound already tracked](varying-j-integral-secant-models.md#4-quantitative-intermediate-arithmetic-discriminant).
No small discriminant or rank is assumed for all \(K\).

Apply this chart point count to the
[bounded curve list through the first actual triple](one-place-elliptic-triple-incidence.md)
off the established proper exceptional locus. The exceptional
first triples themselves are \(O(n^2)\), with \(O(M^\eta n)\)
exact-score target completions each, so they do not affect
the sixth bound. On each chosen chart use the bound just
proved and separately count its bounded singular and \(V=0\)
images; those do not require a rational inverse. All genuine
native primes, if present, attach by divisors of nonzero
actual gaps after both root triples have been found.

The [exact algebra regression](../experiments/even_degree_nine_contact_division_checks.py)
checks the integral change of model and the polynomial valuation
pattern leading to the fixed Mordell equation. Its toy polynomials
are not presented as a genuine matched score configuration.
