# Projective coefficient-line lifts for the quartic ninth-fibre stratum

**A conditional payment in the supplied class-four stratum.**
Assume a true rational geometrically integral divisor \(W_H\) on the
smooth signed four-score cubic has class four, all four connected
geometric generic head fibres have degree nine, and a defining
quartic can be chosen fully multi-affine. The footprint then
gives \(v_i=1\) for all heads and leading section \(\Pi=\prod X_i\).
Use critical height \(M\le n^{2+o(1)}\) and fixed
\(\delta>1/12\) as in the
[actual ninth-fibre transfer](original-connected-ninth-fibre-cubic-colours.md).
This note pays the subcase where two head line types can be
recovered by the independent binary projections of §5.
It does not assume or prove a source of such cuts.

## 1. True projective coefficient lines

Normalize the affine global quartic so its quartic coefficient is
one. After fixing head \(i\), the specialized ternary cubic has
coefficient vector affine in the actual head \(x\), because the
quartic is multi-affine in all slots. The cubic-score gauge is
unambiguous: no pure cube occurs. A connected actual rich ninth
curve therefore determines the coefficient vector projectively,
since two cubic sections defining the same true divisor differ
up to scalar and score, and the score kernel has a nonzero pure
top. The physical projective line is genuine: otherwise the
quartic factors as a linear polynomial in the head times a
ternary cubic (or does not involve the head), inconsistent with
the irreducible degree-twelve \(W_H\).

Retain the original multiplicity dyad \(R\); use \(Q_0=T/R^2\),
\(r_*=M^{1/9}\), and the same transfer parameters
\(N,r,s,I\) as in the [affine line lifting
note](original-multiaffine-ninth-fibre-line-lift.md#1-one-genuine-affine-coefficient-line-per-level).
In particular, up to subpower factors \(L\),
\[
 Nrs\ge T/(LR),\quad Nr\le n^3,\quad s\ge T/(LRn^3),\quad
 R\ge T/(Ln^4),\quad R\le Ln^2,\quad r\le Lr_*,
 \qquad I\ge Ns/L .                                                     \tag{1}
\]
Use a generic linear projective projection of the physical
coefficient space to \(\mathbb P^2\), distinguishing all
distinct lines and all distinct retained coefficient points.
The center avoids the finitely many lines, hence is an
isomorphism on each. Choose an image affine chart containing
all selected marked points; no projected line is at infinity.
On a projected line with affine coordinate \(z\), the actual
head \(x\) is given by a nonconstant linear fractional function
\(\varphi(z)\). Therefore each level gives a true curve
\[
                         K=H-g(\varphi(z)),\qquad g(x)=x^3+\kappa x .
                                                                         \tag{2}
\]
The curve projects isomorphically to the complement of its pole
on its projected line. It has degree at most four, and the
family (degree three and degree four treated separately if
needed) is constructible by its line, linear-fractional
coefficient, and level parameters. Distinct levels give
distinct physical lifted curves: choose the affine coordinate
on their common line sending their common pole to infinity,
so the two \(\varphi\)'s become affine. For \(H-g(a z+b)\)
the cubic and quadratic coefficients fix \(a,b\) over the
reals and then the constant fixes \(H\). Over \(\mathbb C\),
if \(\kappa\ne0\) the coefficients fix both \(a^3,a^4\) and
hence \(a\); if \(\kappa=0\), changing the cube-root choice
multiplies \(a,b\) by the same cube root of unity and keeps
\(H\) unchanged.

## 2. Four real degrees of freedom

Two distinct members meet in boundedly many points since they
are rational graphs of bounded degree. Fix four distinct real
points on a potential member's graph. Their projected
coordinates must be on a line with distinct \(z_1,\ldots,z_4\).
Write their last coordinates \(K_1,\ldots,K_4\). The four
distinct head values \(x_\nu=\varphi(z_\nu)\) solve
\[
                   g(x_\nu)=H-K_\nu,\qquad 1\le\nu\le4 .
\]
Moreover their ordered cross ratio equals the fixed cross
ratio of the four distinct \(z_\nu\). We show that this cross
ratio is nonconstant on every complex branch component of the
finite cover of the \(H\)-line on which the four \(x_\nu\) are
distinct. The four-standard-variable equality is a polynomial
of bounded degree after clearing the two differences in the
denominator. Thus Bézout then gives a uniformly bounded number
of candidates \(H,x_1,\ldots,x_4\), each fixing the projective
map \(\varphi\) uniquely from three values.

Group the slots by their common \(K\). At least two groups
exist since a cubic has at most three distinct preimages of
one value. If \(\kappa\ne0\), the cover of one value has simple
monodromies exchanging two roots at each of its two distinct
finite branch values, and its full monodromy on the three
roots is \(S_3\) (transitivity comes from the irreducible cover).
Choose a real extreme \(K\) group of multiplicity at most two.
There is a finite branch value of this group belonging to
no other shifted group: for real distinct branch values use
the outward extreme shift, and for nonreal conjugates use
their distinct imaginary parts. A loop there acts by a
transposition supported on this group. Conjugate the loop
by paths whose permutation in that group ranges over \(S_3\).
Thus the complete monodromy on the joint cover contains all
transpositions supported on that group, preserving each
monodromy orbit. Exchange one of its chosen roots with an
unchosen one, keeping all other three marked roots fixed;
this changes their cross ratio, which is a nonconstant
fractional linear function of the moved root. This establishes
the claim for every component. If \(\kappa=0\), the distinct
shifted groups have independent cyclic root monodromy. A
singleton group again moves exactly one root. The remaining
case is two groups of size two; after reordering, scaling,
and setting \(r=((H-K)/(H-K'))^{1/3}\), the cross ratio is
of the form
\[
            \frac{(r-a)(\omega r-b)}{(r-b)(\omega r-a)},
            \qquad a\ne b,\quad\omega^3=1,\quad\omega\ne1 .
\]
The numerator and denominator have the same quadratic
coefficient but different linear coefficients, since
\((a-b)(1-\omega)\ne0\). It is nonconstant. This proves the
real four-degrees-of-freedom condition in
[Sharir–Solomon, Theorem 1.4](https://arxiv.org/pdf/2007.04081#page=7);
the constructible complexified family is the one from §1.

## 3. Infinitely ruled surfaces

An irreducible surface whose projection is not dominant and
which contains such curves must be the vertical plane over
one projected line, by irreducibility and dimension. It then
contains only labels of one physical coefficient line type.
Otherwise, near a generic nonsingular point it is a complex
analytic graph \(K=F(t_1,t_2)\). One projected direction hits
only finitely many ruling curves through that point, as
their containing vertical plane meets the surface properly.
An infinitely ruled graph therefore has infinitely many
directions at such a point.

We first prove that \(F\) is rational of numerator and
denominator degrees at most three. At a generic center,
use the finite-slope directions \((1,w)\) and expand
\(F(t_0+z(1,w))=\sum_n c_n(w)z^n\); every \(c_n\) is a
polynomial in \(w\). At each ruling direction the series
is a rational function with numerator and denominator
degrees at most three. All \(4\times4\) minors of the
infinite four-column recurrence matrix
\((c_{4+r-j})_{r\ge0,\,0\le j\le3}\) therefore vanish at
infinitely many \(w\), hence identically. Over
\(\mathbb C(w)\) this gives a nonzero kernel vector
\((q_0,q_1,q_2,q_3)\); multiplying the series by its
polynomial \(Q(z)\) leaves a numerator of degree at most
three. A possible common initial power of \(z\) divides both
and can be cancelled. Substitute \(z=t_1-t_{0,1}\),
\(w=(t_2-t_{0,2})/(t_1-t_{0,1})\) to obtain a rational
expression in \(t\) agreeing on an analytic open cone with
the original graph. Thus the irreducible surface is the
closure of this rational graph. In a globally reduced
numerator/denominator expression, restriction to a generic
line through a center off their base locus preserves both
degrees and coprimality. Such a line can be a ruling:
there are infinitely many ruling directions and only finitely
many exceptions. This proves the asserted degree bounds.

A nonconstant denominator must be a cube of one affine
linear form. Indeed along a generic ruling it has exactly
one finite pole of multiplicity three; generic lines meet
different reduced components of the denominator in distinct
points, and meet a degree-at-least-two component in at least
two distinct points. This is also the separability of the
linear projection of an irreducible plane curve from the
chosen general center. If the denominator is constant, use
the identity chart. Otherwise send that projective pole line
to infinity by a fixed projective change of coefficient
coordinates. The graph becomes a polynomial of degree at
most three: homogenize the old numerator to degree three
and divide by the cube of the affine denominator line.
A contained ruling projects to a line not contained in the
pole line (the reduced numerator is not divisible by that
line). Along it a cancellation of order one or two at their
intersection would make a finite pole of lower order,
impossible in (2); a total cancellation gives a constant.
Thus its true head pole becomes infinity in the new line
chart and the true head function becomes affine there.
The same statement holds if their projective intersection
was already at the old infinity.

We can now use exactly the polynomial directional identity
of [the affine line lift, §2](original-multiaffine-ninth-fibre-line-lift.md#2-three-degrees-of-freedom-and-the-ruled-surfaces):
infinitely many directions of cubic restrictions
\(H-g(a z+b)\) force the polynomial graph to be univariate
in a fixed linear coordinate. In that coordinate its
polynomial fixes the true \(H\) of every contained marked
curve, also over the complexification by the uniqueness in
§1. Thus a nonvertical infinitely ruled surface contains
at most one actual label.

## 4. The projective line palette

Sharir–Solomon at four degrees gives
\[
 I\ll N^{4/10}Q_0^{9/10}+N^{4/7}Q_0^{3/7}q^{3/7}+N+Q_0.
\]
Set
\[
             J_2=n^\eta\left(1+
                      \frac{r_* n^4}{T^{1/3}R^{5/3}}\right)
\]
for fixed sufficiently small positive \(\eta\).
Discarding all physical coefficient lines carrying more
than \(Q_0/J_2\) labels leaves ruled occupancy at most
\(\max(1,Q_0/J_2)\), by §3. If the remainder were substantial,
(1) would apply to it. As usual \(N+Q_0\) is negligible
since \(s\gg n^\delta/L\) and \(Q_0/(Ns)\le Lr_*/R\).
The leading term is excluded by
\[
            \frac{N^6s^{10}}{Q_0^9}
                 \ge\frac{TR^8}{Lr_*^6n^{12}}
                 \ge\frac{T^9}{Lr_*^6n^{44}}
                 \ge n^{-1/3+9\delta}/L .
\]
The other term needs \(N^3s^7/Q_0^6\ll L/J_2^3\),
whereas (1) gives \(N^3s^7/Q_0^6\ge TR^5/(Lr_*^3n^{12})\),
contrary to the chosen \(n^\eta\) margin. If the strict
\(q<|\mathcal C|\) hypothesis needs padding, use generic
distinct levels and projected lines as in the affine lift.
If \(Q_0/J_2<1\) no light labels exist. There are at most
\(LJ_2\) heavy physical line types sufficient on any
substantial substock. Re-select the true dyad transfer after
a second head restriction, always with the same original \(R\).

## 5. Recover the full cut from independent binary projections

Choose distinct heads \(i,\ell\) and remaining slots \(j,k\).
As a polynomial in the two head variables write
\[
 P=x_i x_\ell A(x_j,x_k)+x_i B(x_j,x_k)+x_\ell C(x_j,x_k)+D(x_j,x_k).
\]
Here \(A\) has \(x_jx_k\) coefficient one. Suppose \(A,B,C\)
are linearly independent as binary polynomials. Project the
two known projective lines to the coefficients of the other
head variable. Their projective spans are respectively
\(\mathbb P\operatorname{span}(A,C)\) and
\(\mathbb P\operatorname{span}(A,B)\). Their intersection
determines \(A\), using its leading coefficient one. Each
projection is injective on the corresponding two-dimensional
coefficient-vector space. Lift \(A\) back in both to read
\(x_\ell A+B\) and \(x_i A+C\). Then lift \(C\) back in the
first line and read \(x_\ell C+D\). This recovers the entire
physical quartic from the two line types. If some pair of
heads works, group once by its choice. No actual zero or
infinite head variable is required in the stock; only the
formal line coefficient spaces enter these reads.

One fixed physically recovered \(P\) has at most \(Ln^2\)
true grid points. As before bounded-size evaluation minors
give a rational primitive polynomial-height representative
on each eligible rich level (a proper intersection on \(W_H\)
would have only \(O(n)\) actual words). The irreducible
degree-twelve \(W_H\) cannot be contained in a proper
lower-degree ambient factor, so \(P\) is irreducible.
Fix any two raw variables and factor the bilinear remaining
equation by the standard nonzero divisor method as in the
affine line note. The mixed coefficient is nonzero as a
polynomial from the quartic term; the bilinear determinant
cannot vanish identically by irreducibility and Gauss's
lemma. Its exceptional locus and the vanished mixed
coefficient give \(O(n)\) fixed pairs, each giving \(O(n)\)
solutions except the bounded number of all-zero equations
(primitivity). This gives the stated total over all true
levels. The weight for the at most \(LJ_2^2\) recovered
polynomials is \(LRn^2J_2^2\). Relative to \(T\), it is at most
\[
 L n^{2\eta}\left(\frac{n^4}{T}
     +\frac{r_*^2 n^{10}}{T^{5/3}R^{7/3}}\right)
 \le L n^{2\eta}\left(\frac{n^4}{T}
     +\frac{r_*^2 n^{58/3}}{T^4}\right)=n^{-c}.
\]
This is the required payment for the stated independent
projection subcase.

**Scope.** A proportional system of all six binary projections,
non-multi-affine lower coefficients, and other class-four
footprints are not settled here. This theoretical checkpoint
changes no code, uses no finite calibration, and does not
supply a cut or close the unrestricted eighth moment.
