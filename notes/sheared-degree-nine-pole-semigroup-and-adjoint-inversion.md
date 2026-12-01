# The exact pole semigroup and a cubic adjoint inversion

For a genuine one-place genus-one large-centroid degree-nine
pure score chart, pole orders \((6,8,9)\) for \(s,z,t\)
force the entire pole semigroup of its affine image ring
to be \(\langle6,8,9\rangle\). They also give low actual
ambient degrees for inversion of the normalization:
there are a nonzero quadratic \(G\) and cubic polynomials
\(G_x,G_y\) in the actual physical coordinates with
\[
                         x=G_x/G,\qquad y=G_y/G
\]
on the smooth affine locus away from the conductor,
where \(x,y\) are any chosen short Weierstrass coordinates
of pole 2 and 3. This is an exact degree statement, not
a small coefficient-height result.

## 1. Saturation of the pole filtration

Let \(C\) be the projective complete-intersection curve and
\(E\) its normalization. Its unique place \(O\) at infinity
is smooth on the image: in the affine projective chart
with homogeneous \(t=1\), the function \(z/t\) has order
one at \(O\), so the formal image branch is smooth.
Explicitly this order-one function gives the full
completed normalization parameter ring in the local
branch; there is no other branch at that point.

The complete intersection of two cubics has arithmetic
genus ten, so the affine normalization defect is nine.
Write \(A=\mathbb Q[s,z,t]\) and
\(B=\mathbb Q[E\setminus\{O\}]\), for restrictions to
the true integral image. Then \(B/A\) has dimension nine.
Every monomial pole in \(\langle6,8,9\rangle\) is attained
in \(A\). Its gaps among nonnegative integers are exactly
\[
                       1,2,3,4,5,7,10,11,13,19.
\]
The list can be checked through weight 24: weights
20 through 25 all occur, and adding 6 gives all larger
weights. In \(B\), the only positive gap is 1 by genus-one
Riemann–Roch. The associated graded spaces of the
single-pole filtration have dimension one at each
attained weight (the unique pole is rational). Hence the
nine missing positive weights other than 1 exhaust the
codimension of \(A\) in \(B\); no additional cancellation
among its monomials can create such a pole. It follows
also that any \(F\in A\) of pole at most \(W\) is a
rational linear combination of actual monomials of
weight at most \(W\), by successive leading subtraction.

## 2. The adjoint generates the affine conductor

Let \(F=4z^3+s(3t^2+s^2)-4L\) be the score polynomial,
and \(\Phi\) the actual independent cubic section. Since
the chart is large-centroid, \(\Phi\) has a nonzero
\(t^2\) coefficient, with its only degree-three term in
\(s^3\). A generator of the affine dualizing module
of the complete intersection is the residue differential
\[
       \omega_C=\frac{ds}{J},\qquad
       J=F_z\Phi_t-F_t\Phi_z.
\]
This expression on the smooth chart gives the dualizing
generator; the other residue expressions agree by
the equations. Its pullback is a meromorphic differential
on \(E\). The term \(F_z\Phi_t\) has pole exactly 25 at
\(O\) (weights 16 and 9, nonzero leading coefficient),
whereas \(F_t\Phi_z\) has weight at most 24 (weights
15 and at most 9). Thus \(J\) has pole 25; \(ds\)
has pole 7. The pullback of \(\omega_C\) has zero
of order 18 at \(O\).

For an integral Gorenstein curve, finite-map duality
identifies the pushforward of the normalization dualizing
module with the conductor times the image dualizing
module. In this affine presentation this can be seen
as
\[
 \nu_*\omega_E=\operatorname{Hom}_A(B,\omega_C)
                  =\mathfrak c\,\omega_C,
 \quad
 \mathfrak c=\{g\in\mathbb Q(C):gB\subset A\}.
\]
Here the equality on the right uses the common fraction
field and the free rank-one affine dualizing module.
Choose a nowhere-vanishing elliptic differential
\(\omega_E^0\). Since \(\omega_E=B\,\omega_E^0\) on the
affine normalization, the conductor is \(G B\), where
\(G=\omega_E^0/\omega_C\). In particular \(G\in A\)
and its pole at \(O\) is exactly 18.

By §1, \(G\) is a linear combination of physical
monomials of weight at most 18. The only possible
monomial of total degree three within this range
is \(s^3\), and the section \(\Phi\) expresses this
as a degree-two polynomial (its coefficient is
nonzero). Thus \(G\) has an ambient quadratic
expression. Likewise \(Gx,Gy\in G B\subset A\)
have poles 20 and 21, so their monomials of weight
at most those orders have physical degree at most
three. These are \(G_x,G_y\) as asserted.

## 3. A literal denominator constraint at an actual point

Multiplying the three expressions by one rational scalar
makes them integer polynomials in the physical variables.
At an actual rational affine point with nonzero \(G\),
take an integral short Weierstrass equation and write its
actual point as \(x=a/d^2,y=b/d^3\) with the primitive
denominator. The integrality of \(Gy\) gives
\[
                          d^3\mid G(P),
\]
and consequently
\[
       d\,|y(P)|^{1/3}\le |G_y(P)|^{1/3},\qquad
       d\,|x(P)|^{1/2}\le |G_x(P)|^{1/2}|G(P)|^{-1/6}.
\]
These are exact actual observations, useful for testing
the source scalars in the
[invariant-flow threshold](sheared-degree-nine-invariant-flow-jet-threshold.md).
A proof that the primitive adjoint coefficients or
these observations have the required small exponent
is a separate missing input. The degree bound alone
does not remove arbitrary-height costs.

## 4. Exact quartic norm observation and the physical-height threshold

Let \(\iota\) be the actual elliptic involution
\((x,y)\mapsto(x,-y)\), whether or not it descends to
an affine involution of the image. The product
\(G\,\iota(G)\) belongs to \(G B\subset A\), because
\(\iota(G)\) is regular away from the unique pole.
It is an even polynomial in \(x\) of exactly degree 18:
the leading term of \(G\) has pole 18 and is an
\(x^9\) term, while its odd part has pole at most 17.
In the product, the leading \(x^{18}\) survives.

Every attained weight through 36 admits a physical
monomial of degree at most four. For example the weights
through 27 use at most three factors, and the consecutive
weights 28–36 are represented in order by
\[
 s^2z^2,\ s^2zt,\ s^2t^2,\ sz^2t,\ z^4,\ z^3t,\
                 z^2t^2,\ zt^3,\ t^4.
\]
The finite list through 27 follows by enumerating
the monomials of degree at most three; see the exact
check below. Successive leading subtraction as in §1
therefore expresses \(G\iota(G)\) by a genuine
ambient quartic. Clearing one scalar denominator
makes it an integer polynomial \(F(s,z,t)\), without
changing \(x\)-degree 18.

Suppose, as a numerical **chart condition**, that
there is such an integer representation with weighted
physical coefficient mass
\[
                     H_{\rm phys}
           =\sum_I |[s^{I_1}z^{I_2}t^{I_3}]F|\,(C M)^{|I|}
                         \ll Q^{18},                      \tag{1}
\]
where all physical coordinates have size at most \(CM\)
and the native prime band is \(p\asymp Q\).
At the critical band this is \(H_{\rm phys}\ll M^{9/2}\).
The criterion uses weighted actual coefficients,
not an assumption that the individual Weierstrass
coefficients have subpower height. For example it
does not penalize coefficients that increase exactly
by the usual scalar-dilation powers of their lower
physical degrees. No assertion that (1) is forced
on the full chart family is made.

Choose the ordinary polynomial-height chart model,
and clear \(x\) to \(r=D x\in\mathbb Z\) by the
monic degree-six equation in the
[low-normalized-height argument](sheared-degree-nine-low-normalized-height-adelic-cut.md);
no small-height exponent is needed for this integrality
or for the polynomial bound on \(|r|\). The observation
\(P(r)=F(s,z,t)\) is a rational polynomial of degree 18
whose actual values are integral and at most \(H_{\rm phys}\).
Transport a true physical \(p^2\) match to \(r\bmod p^2\)
using the exact inverse \(G_x/G\) away from primes
dividing a fixed chart denominator or the nonzero
actual numerator of \(G\). Also exclude primes
dividing the leading denominator of \(P\).
All these excluded score-unit primes attach to
polynomial-height integers fixed before the partner,
so the [arbitrary-height fixed-prime determinant](sheared-degree-nine-native-fixed-prime-determinant.md)
pays them. The score-ramified primes have their
separate [ramified cuts](sheared-degree-nine-double-score-ramification-closure.md).
Zeros of \(G\) on the chart form a bounded exceptional
menu and can be oriented from the other actual
endpoint; singular normalization lifts likewise
have only bounded multiplicity.

The
[two-endpoint polynomial spacing lemma](adelic-two-endpoint-polynomial-spacing.md)
gives a chart-exceptional menu of
\[
         O_\eta\!\left(M^\eta
               \big(1+H_{\rm phys}^{1/9}/Q^2\big)\right)
\]
values of \(r\) such that each matched pair with
unequal \(r\) at the remaining primes has one endpoint
there. Under (1) this is \(O_\eta(M^\eta)\).
Each value has at most two normalization lifts,
and equal-\(r\) distinct pairs have the same bounded
completion for a fixed source. Prime labels attach
by divisors of a nonzero physical gap after the
two actual endpoints are selected. The bounded
chart incidence through an actual source therefore
gives \(O_\eta(M^\eta n^3)\) in this conditional
shared-chart subclass. The observation needs only
degree four in physical variables; the unresolved
general step is its weighted primitive height (1).

[Exact monomial-weight and norm leading-degree checks](../experiments/sheared_degree_nine_adjoint_norm_checks.py).
