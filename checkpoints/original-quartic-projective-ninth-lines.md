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
This note pays the fully multi-affine stratum: independent binary
projections (§5) and dense or sparse proportional systems (§§6–9).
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

## 6. The dense proportional quartic system

Write the centered quartic, using its four raw cubic coefficients
as shifts, as
\[
                   P=\prod_i X_i+\sum_{i<j}B_{ij}X_iX_j
                              +\sum_i b_iX_i+c .
\]
For each pair \(i,\ell\) the two other slots \(j,k\) give the
augmented cross block with rows \((B_{ij},B_{ik},b_i)\) and
\((B_{\ell j},B_{\ell k},b_\ell)\). If any has rank two, §5
applies, since the other binary polynomial \(A\) has a
nonzero quadratic leading coefficient while these two are
affine in the centered coordinates. Here assume all have
rank at most one and **all six \(B_{ij}\ne0\)**.
The usual equal-cross-products calculation gives nonzero
rational loadings \(u_i\), a nonzero \(\eta\), and a \(\rho\)
with \(B_{ij}=\eta u_i u_j,\ b_i=\rho u_i\). For example all
three disjoint products \(B_{12}B_{34},B_{13}B_{24},
B_{14}B_{23}\) agree. Setting one \(u_i=1\) then solves the
others and \(\eta\) by ratios of three nonzero incident entries;
the augmented-column minors make \(b_i/u_i\) constant.

The physical projective line at one head, in the affine
coefficient chart with its surviving triple coefficient one,
has quadratic direction proportional to the three products
\(u_j u_k\) for the three other raw slots; all are nonzero.
Consequently two line types give the common loading ratios.
Choose a common normalization and write \(V_j=u_jx_j\).
The quadratic coordinates in the loaded line have the form
\(s_j+A w\) (indexed by the omitted surviving slot \(j\)),
where \(s_j\) are the four loaded translations, \(A\ne0\) is
the normalized quadratic multiplier and \(w\) is a head
parameter. Thus the static coordinate differences of the two
overlapping lines give all shift differences \(s_j-s_k\).
After translating the \(V_j\) by these known differences, call
them \(W_j\); the complete polynomial is symmetric:
\[
                e_4(W)+q_3e_3(W)+q_2e_2(W)+q_1e_1(W)+q_0.
\]
In these coordinates the affine normalized head line, projecting
onto the coefficients of \((e_2,e_1,1)\) in the three remaining
slots, has formal affine intercept \((q_3,q_2,q_1)\) from the
head at infinity and direction
\((q_2-q_3^2,q_1-q_3q_2,q_0-q_3q_1)\).
Its first direction is nonzero by \(A\ne0\). Write the line
as \((z,\alpha z+\beta,\gamma z+\delta_0)\). The first
direction ratio imposes
\[
       (\gamma-\beta-\alpha^2)q_3+\delta_0-\alpha\beta=0 .
\]
If the coefficient is nonzero this gives \(q_3\), then \(q_2,q_1\)
by the intercept, and \(q_0\) by the third direction ratio.
If it is zero and the constant is nonzero there is no
such line. In the remaining case this is exactly
\[
 q_2=\alpha q_3+\beta,\quad
 q_1=(\alpha^2+\beta)q_3+\alpha\beta,\quad
 q_0=\alpha(\alpha^2+2\beta)q_3+(\alpha^2+\beta)\beta.
\]
The completed polynomial case is paid by the same two heavy
line palettes and bilinear-grid argument as at the end of §5.
In the remaining case, let \(r,s\) solve
\(z^2-\alpha z-\beta=0\). If \(r\ne s\), the last displayed
relations say that the polynomial is a linear combination
of \(\prod_i(W_i+r)\) and \(\prod_i(W_i+s)\), with top
coefficient one. If \(r=s\), it is
\[
              \prod_i(W_i+r)
                  +(q_3-r)\sum_i\prod_{j\ne i}(W_j+r).
\]
These exceptional scalar-pencil cases use **ordinary** palettes,
not the larger projective line palettes.

## 7. Read two linear factors from an actual ternary cut

In the distinct-root case an actual ternary section is
a sum of two products of three affine linear forms; both
coefficients are nonzero off at most two raw anchors per
level, and the two forms in each raw slot are independent.
The whole quartic cannot be a single product by irreducibility.
For one of the three surviving raw variables, view this
ternary form as a bilinear polynomial in the other two, with
a \(2\)-by-\(2\) coefficient matrix depending on the given
variable. Its determinant is a nonzero constant times the
product of the two affine forms in that variable: it is the
determinant of a sum of the two rank-one terms. The two measured
roots are thus the true fixed roots, independent of the actual
anchor. The labels match across surviving slots by evaluating
at a root in one slot: its rank-one specialization gives
the two factors from the other summand. Fix an ordering using
a shared surviving slot. Two ordinary constant palettes
therefore recover all four oriented pairs of raw roots, in
degree at most two and of polynomial height over \(\mathbb Q\);
no arbitrary algebraic input is needed. The height follows
by the rational evaluation-minor argument and by solving
these fixed-degree linear/quadratic coefficients.

In the repeated case, off the analogous fixed exceptional
anchors, write the normalized ternary form in each loaded
root \(Z_j=W_j+r\) as
\(Z_1Z_2Z_3+h(Z_1Z_2+Z_1Z_3+Z_2Z_3)\), with \(h\ne0\).
Its same bilinear determinant is \(-h^2 Z_j^2\) up to the
nonzero raw-scaling constants. Thus the doubled raw roots
and then the ratios of the three inverse loadings (the
quadratic coefficients in centered raw coordinates) are
a static read. Two heads again give at most \(LJ^2\) fixed
profile classes. The measured roots and loadings in this
case are rational, since they are double roots and rational
coefficient ratios. All exceptional anchors discarded in
these reads cost \(Ln\) per true level.

## 8. Pay the two scalar pencils

In the distinct-root case the owner constraint is
\(\prod_i \chi_i(x_i)=\tau_H\), with \(\tau_H\ne0\) arbitrary
per true level and \(\chi_i(x)=(x-a_i)/(x-b_i)\) for the
fixed oriented measured roots. Drop roots at zeros and poles
at cost \(Ln\) per level. A fixed left pair quotient
\(\chi_1(x_1)\chi_2(x_2)=v\ne1,0\) is a bilinear equation
with nonzero mixed coefficient and determinant: the latter
is \(v(a_1-b_1)(a_2-b_2)\) up to sign. Factor over the fixed
quadratic field to get \(L\) pairs per genuine quotient.
For completeness, clearing polynomial-height denominators
gives an algebraic-integer product of polynomial height;
its principal ideal has divisor-many prime ideal factors,
and generators of any one ideal in polynomial height differ
by units in an \(O(\log M)\) interval of the logarithmic
embedding (uniform as the degree is at most two).
The quotient \(v=1\) is a genuine nonzero affine row in
these two roots and costs \(Ln\) owners per \(H\) by fixing
the pair sum's partner with the true binary score cap.

The rational multiplicative-character estimate used in
[the three-linked-head proof](https://github.com/Su-long-ai/math/blob/9f942093/notes/support-astra63-dependent-ninth-fibre-cubic-tensors.md#6-an-isolated-top-ruler-and-three-linked-leaf-heads)
extends uniformly to these quadratic numbers of polynomial
height. To check it, split the multiplicative group into
principal fractional ideals and units, choosing an abstract
splitting of the free abelian ideal subgroup. For one ideal,
the support coefficients of polynomial height differ by
at most logarithmically many units, since the ratio has
polynomial height; apply Cauchy to them at each unit character.
Haar on all prime-ideal exponents pushes to Haar on its
principal ideal subgroup. Separate prime ideals of norm
\(\le(\log M)^{1/2}\), where at most \(M^{o(1)}\) exponent
vectors occur. The total absolute exponent degree on the
others is \(O(\log M/\log\log M)\); the same tensor circle
Poisson \(L^4\) estimate gives \(M^{o(1)}\) loss.
Consequently the left pair's true joint score-and-quotient
energy is at most \(Ln^4\), even dropping the score, by
its \(L^2\) norm from the pair divisor bound. The right
pair's true joint energy is at most \(T\) by dropping the
quotient. The mixed score/multiplication convolution and
Cauchy in true \(H\), exactly as in
[the two-isolated-head energy](original-isolated-cubic-ruler-heads.md#3-the-last-product-chart-exact-mixed-character-energy),
give weighted cost \(LnT^{3/4}\) per profile, and \(LJ^2\)
profiles still give a power saving.

In the repeated case the owner constraint is a fixed-profile
weighted reciprocal row
\[
              \sum_{i=1}^4 c_i/(x_i-\rho_i)=\tau_H,
                      \qquad c_i\ne0 .
\]
It has joint ternary sixth moment at most \(Ln^3\), including
arbitrary rational shifts of polynomial height. Here is the
arithmetic check. By Hölder in the score and rational-additive
characters reduce to one fixed weight and shift \(\rho\),
with variables from the same signed raw set. Split that set
by the sign of \(z=x-\rho\), also using Hölder or the triangle
inequality in \(L^6\), and exclude zero. For a triple set
\(s_1=\sum z_i,\ e_2=\sum_{i<j}z_i z_j,\ e_3=\prod z_i\).
Its reciprocal sum is \(t=e_2/e_3\ne0\). Newton gives the
true score identity
\[
        K=g(s_1+\rho)+2g(\rho)+3e_3-3(s_1+2\rho)e_2 .
\]
Clear the fixed denominators and scale the score with the
cube of the same denominator, giving integral symmetric
variables. Write \(t=a/b\) in lowest terms in these
coordinates, so \(e_2=a d,\ e_3=b d\). The integer
\(b-(s_1+2\rho)a\) divides the fixed numerator obtained by
evaluating the cubic in \(s_1\) at \(s_0=b/a-2\rho\) and
clearing \(a^3\). If that numerator is nonzero, true divisor
choices fix \(s_1,d\) and the triple, at cost \(L\).
Otherwise \(K=g(1/t-\rho)+2g(\rho)\) in original units.
This is a nonzero bounded-degree polynomial restriction on
the three raw roots after clearing their nonzero
denominators: holding two generic variables fixed and
sending the third to infinity makes \(K\) unbounded and
the other side bounded. It has only \(O(n^2)\) grid triples.
Each exceptional \((K,t)\) has at most \(Ln\) triples by
the true binary cap on the same signed raw tail. This gives
at most \(Ln^3\) energy from the exceptional tuples too.
Nonzero rational weights merely push Haar on rational
additive characters to itself; no order or sign of a
weight is needed.

For clarity the reciprocal-row incidence can use all profiles
jointly and does not lose a pigeonhole factor cubed. At a
fixed profile take one real chart per true \(H\):
\[
             (K,t)=(H-g(x),\,\tau_H-c_i/(x-\rho_i)).
\]
Distinct true levels give distinct curves, by comparing
their pole \(\tau_H\) and constant \(H\) after rationally
inverting the second coordinate. Two vertices at distinct
\(K\)'s have \(L\) marked pair codegree by the actual nonzero
binary difference cap, and no physical curve has two
marked vertices at the same \(K\). Let \(P_0\le LJ^2\)
be the number of profiles. Over their disjoint graphs use
a common dyad for ternary multiplicity \(r\) and then
vertex incident degree \(s\), retaining \(Nrs\ge T/(LR)\)
over all profiles, with \(N=\sum_\Gamma N_\Gamma\).
Each profile has \(N_\Gamma r^2\le Ln^3\) by the sixth
moment, and \(Nr\le P_0 n^3\). The number of label curves
summed over classes satisfies \(Q\le T/R^2\), because each
true \(H\) has one profile. Marked planar crossing gives
\[
 Ns\le L\left(N+Q+
                 (Nn^3/r^2)^{1/3}Q^{2/3}\right).
\]
The sum in the nonlinear term is obtained by Hölder from
\(\sum_\Gamma N_\Gamma^{2/3}Q_\Gamma^{2/3}\).
The linear terms are negligible: \(Q/(Ns)\le Lr/R\)
with \(r\le Ln\) from the retained proper ternary score cap,
and \(s\ge T/(LRP_0 n^3)\) is a power of \(n\) using
\(J=1+n^{2/9-2\delta_T-w+o(1)}\).
The nonlinear term contradicts
\[
       \frac{N^2 r^2 s^3}{n^3Q^2}
           \ge\frac{T^2}{LP_0 n^{10}}\gg n^{6\delta-4/9}/L .
\]
In particular no positivity of shifted reciprocal roots
across the four slots was invoked. This pays the repeated
pencil and completes the dense proportional subcase.

## 9. Sparse proportional quartic systems

Keep centered raw variables
\(P=\prod X_i+\sum B_{ij}X_iX_j+\sum b_iX_i+c\)
and suppose all disjoint augmented cross blocks have rank at
most one. If any two nonzero mixed edges are disjoint, all
three matching products are equal nonzero, forcing all six
edges present, already treated. Otherwise the nonzero
undirected edge graph is a star, a triangle, or empty.
Any coordinate with no incident edge has zero \(b\) if
there is a nonzero mixed edge: compare its row with one
having a nonzero coefficient into the shared pair. In a
star with at least two nonzero edges, the same comparison
with another surviving leaf forces every leaf \(b\) to
vanish (choose a nonzero center-to-leaf edge not ending in
that head).

### Stars

Choose a center \(i\) such that only its linear coefficient
may be nonzero. This covers all stars of size at least two,
and an isolated single edge if at least one endpoint's
linear coefficient is zero (use the other as center).
At head \(i\), its normalized cubic in the other variables is
\[
 \prod_{j\ne i}X_j+\sum_{j\ne i}B_{ij}X_j+b_i+c/X_i .
\]
Its quadratic coefficients give the three true leaf shifts
as static labels; after centering the same is true of the
linear coefficients \(B_{ij}\). Take another head \(\ell\)
leaving a nonzero \(B_{ij}\) with \(j\ne\ell\). Its
normalized coefficient line, keeping the true center, has
expression
\[
 X_iX_jX_k+B_{i\ell}X_i+
       (B_{ij}X_iX_j+B_{ik}X_iX_k+b_iX_i+c)/X_\ell .
\]
The \(X_jX_k\) coefficient with \(x_i\) left raw gives the
center shift \(U_i\) unchanged. After centering it, on the
known line the point where the \(X_iX_j\) coefficient is zero
is the formal \(1/X_\ell=0\) point. Calibrate the line
direction by the fixed nonzero \(B_{ij}\) to recover \(b_i,c\).
A single ordinary plus a projective palette is bounded by
the same \(LJ_2^2\) cost, so the fixed bilinear-grid cut
estimate pays every star of this type.

### A triangle with one isolated vertex

Let \(i\) be isolated, with \(b_i=0\). The proportional
augmented minors on the other three vertices give nonzero
loadings so that, after scaling their centered variables
to \(Z_j,Z_k,Z_\ell\) and dividing by the top scale,
\[
                 P=X_i e_3(Z)+A e_2(Z)+B e_1(Z)+C,\qquad A\ne0 .
\]
At head \(i\) the normalized line has quadratic direction
whose raw entries give the relative three loadings, just
as in §6. At one triangle head \(j\) its normalized
coefficient of the raw variable \(x_i\) is \(Z_kZ_\ell\)
after conversion to these loading coordinates. It gives
the other two triangle shifts, which calibrate the point on
the first head's affine-chart line with formal \(1/X_i=0\),
using any one of the fixed shifts and the nonzero quadratic
drift there. Thus all three triangle shifts and the ratios
\(\beta=B/A,\gamma=C/A\) follow. In the remaining two loaded
variables, the second line has coefficient entries on
\((Z_kZ_\ell,Z_k+Z_\ell,1)\), with \(x_i\) still raw,
\[
             (U_i+A w,\ A+B w,\ B+C w),\qquad w=1/Z_j .
\]
The constants \(A-\beta U_i\) and \(\beta A-\gamma U_i\)
are read on this line. If \(\gamma\ne\beta^2\) they uniquely
give \(A,U_i\), and the quartic is recovered from two line
types as before.

If \(\gamma=\beta^2\) and \(\beta\ne0\), use the true identity
\[
 P=(X_i-A/\beta)\prod_{u\ne i}Z_u
                  +(A/\beta)\prod_{u\ne i}(Z_u+\beta).
\]
The first factor \(X_i-A/\beta=x_i-(A-\beta U_i)/\beta\)
has a genuine root that is fixed for that level's profile.
At a triangle head the two product terms in the remaining
slots have independent affine forms in every variable,
including the isolated slot whose second form is constant
and thus has root at projective infinity. Their bilinear
slice determinants and rank-one root evaluations give the
fixed roots and coherent orientations exactly as in §7.
Two **ordinary** palettes give all the fixed roots; the
variable ratio of the two summands is harmless. Choose
as the left pair two triangle slots (both factors in each
are genuinely linear) and apply §8's quotient energy.
The third triangle slot and the isolated slot are the
right pair and need only the upper bound \(T\) on their
score energy, which holds also for a linear instead of a
fractional multiplicative reading on the isolated slot.
Zeros of linear factors are paid separately as before.

If \(\beta=0\) and \(\gamma=\beta^2\), the polynomial
is \(e_3(Z)(X_i+A\sum 1/Z_u)\). Removing a triangle head
gives a normalized cubic whose raw \(x_i\) coefficient is
the product of the two remaining affine factors. Their
zero shifts, and the centered linear coefficient ratios
\(A/u_k,A/u_\ell\) after normalizing the cubic top in raw
coordinates, give an ordinary static read of these two
shifted reciprocal coefficients. Two ordinary palettes
give the fixed profile. Now the exact row is raw \(x_i\)
plus those three weighted reciprocals equal to an arbitrary
per-level constant. Apply §8 with \(i\) as the raw affine
head and the other three as the reciprocal triple. The
chart is the simpler polynomial \(t=\tau_H-x_i\),
\(K=H-g(x_i)\), and the same aggregate crossing applies.

### A single edge with both endpoint linear coefficients nonzero

Here
\[
 P=X_iX_jX_kX_\ell+B X_iX_j+b_iX_i+b_jX_j+c,\qquad b_i b_j\ne0 .
\]
If \(c\ne0\), put \(s_i=c/b_j,\ s_j=c/b_i\) and
\(\tau=b_i/s_i-B=b_j/s_j-B\). Then
\[
 P=X_i X_j(X_kX_\ell-\tau)+(B+\tau)(X_i+s_j)(X_j+s_i).
\]
The second scalar is \(b_i b_j/c\ne0\) and may vary
arbitrarily per \(H\). A head outside the edge, say \(k\),
has a ternary sum of two products with independent linear
factors in \(X_i,X_j\) and in \(X_\ell\) (where the second
term is constant). Read the two physical roots in each
endpoint slot by the bilinear determinants. Orient them
by evaluating there: \(X_i=0\) leaves a term independent
of \(X_\ell\), whereas \(X_i+s_j=0\) leaves a term with
nonconstant linear factor in \(X_\ell\). This determines
\(U_i,U_j,s_i,s_j\) with one ordinary palette. At head
\(i\) the three quadratic coefficients give the surviving
raw shifts without guesses and, after centering, the
constant coefficient minus \(s_i\) times the \(X_j\)
linear coefficient is \(b_i-s_i B=s_i\tau\). The
ordinary list rule with that palette therefore gives at
most \(LJ^3\) fixed profiles: if a genuine drifting
coordinate is needed, the \(X_j\) linear coefficient
\((B+b_j/X_i)\) is rational in the head with one pole.
Its true graph, after inversion, is
\(K=H-g(\text{constant}+b_j/(t-B))\); distinct labels
and true pair codegrees are checked exactly as in §8.
Thus the same simple-curve list bound holds for this read.

The owner equation is a product-multiplicative constraint
with left pair \(X_kX_\ell-\tau\) and right pair the two
fixed fractional factors. For each fixed nonzero left
reading the actual nonzero product \(X_kX_\ell\) is fixed,
so the divisor bound and the rational multiplicative
energy apply. Drop zero factors as before. The right
joint energy is at most \(T\). Hence the \(\ll L nT^{3/4}\)
mixed bound per profile also pays \(LJ^3\) profiles.

If \(c=0\), the shifts and \(b_i,b_j\) are directly static
on the two normalized endpoint cubics (read their quadratic
coefficients and then their centered constants). The
owner equation reads
\[
                   X_kX_\ell+b_i/X_j+b_j/X_i=-B_H .
\]
At head \(i\) the true ternary read uses a fixed profile
\(t=X_kX_\ell+b_i/X_j\). It has at most \(L\) true triples
for each \(t\) after discarding zero shifted roots.
In fact clear the fixed denominators so the products lie
in a fixed rational lattice. Any two admissible raw
\(z,z'\) in the \(j\) slot (cleared \(X_j\)'s) then
satisfy \(C(1/z-1/z')\in\mathbb Z\) for a fixed nonzero
integer \(C\) of polynomial height. With \(z=d a,z'=d b\)
and coprime signed \(a,b\), this implies \(ab\mid C\).
Keeping one \(z\) fixed, divisor choices for \(a,b\) fix
\(d,z'\). For each such \(z'\) the remaining nonzero
product has \(L\) ordered pairs. Thus the joint ternary
score/read energy is at most \(Ln^3\) trivially, and the
same profile-aggregated reciprocal chart crossing in
§8 at head \(i\) applies. No additive-energy property of
the product set was assumed.

### No edge

All four centered shifts are fixed from the static
quadratic coefficients on two ordinary head reads.
If at least two \(b_i\) are nonzero, pick those heads.
On either known projective coefficient line, in the
centered chart there is a unique point where all
linear coefficients vanish, the formal \(1/X_i=0\)
point; its constant is \(b_i\). The two nonzero
\(b_i\)'s calibrate the two line directions, revealing
every coefficient and \(c\). The \(LJ_2^2\) palette
payment applies as before.

With exactly one active \(b_i\), the equation is
\(\prod X_j/(X_i+\mu)=\tau_H\), where \(\mu=c/b_i\).
At any other head the normalized centered constant to
\(X_i\)-linear ratio gives this fixed \(\mu\), together
with its three static surviving shifts. A second ordinary
palette gives the fourth shift. Choose the left pair
outside \(i\); its nonzero true product has divisor
multiplicity, so the mixed score/multiplication estimate
pays this quotient with at most \(LJ^2\) profiles.
If no \(b_i\) is active, this is the ordinary four-factor
product with arbitrary right side and the same argument
is simpler.

**Scope.** The note now pays all fully multi-affine quartic
cuts with four geometrically connected ninth heads. Non-multi-affine
lower coefficients, other class-four footprints, and supply
remain separate. These are theoretical proofs with no new
finite computation.
