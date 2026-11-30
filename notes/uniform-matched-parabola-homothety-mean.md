# Uniform true mean for linearly varying parabolic defects, including automatic lanes

Let \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|\) with
\(n\gtrsim\sqrt M\), including the critical density.
This is a genuine scalar square-mean upper for the
**entire pure-cube parabolic stratum with linearly varying
ordinary defect** in the balanced marked extraction.
The leading ratio, rational conic, and CRT behavior are not
supplied, and the result includes every automatic-\(p\) lane.
It complements the [absolute constant-defect mean](constant-ordinary-defect-parabolic-square-mean.md).
There is no claim that the actual residual consists of
parabolic conics, nor a count for their quadratically
varying ordinary defect.

Consider the actual nonzero-score four-distinct inner
profile \(B(d)\), on no rational line at its level and lying
on a rational parabolic conic with nonconstant linear
ordinary defect. Mark the inner lengths by the true \(p,q\)
paths of the [mixed CRT inverse](target-scale-mixed-crt-path.md),
optionally with the coherent \(m\) of the
[third-axis variant](coherent-third-modulus-crt-path.md).
Use the corresponding typical light rows and common actual
retained sets of those inverses; no further arithmetic
discipline on the conics or prime ranges is assumed.
Put \(p\asymp P\). Uniformly
\[
              \boxed{\sum_{d\ne0}B(d)^2
                      \ll_\eta M^\eta n^{22/5}P^{-4/5}.}
\tag{1}
\]
Each valid label is counted, rather than just its root tuple.
The mean (1) gives a strict saving for this stratum in the
balanced coherent forced count. At \(P=n^{1/2+\delta/8}\)
its square-mean exponent is \(4-\delta/10\), below
\(T/(P^2R_0^4)\) whenever \(T\ge n^{5+\delta}\),
\(R_0=n^\kappa\), \(0\le\kappa<3\delta/16\),
since \(17\delta/20-4\kappa>0\).
This is a pruning result for this true stratum, not a
bound on the generic eighth moment.

## 1. Subpower many cone points per fixed actual coordinate

Fix a rational parabola chart \(f=(f_1,\ldots,f_4)\)
with rational quadratic-or-lower coordinate polynomials
of height \(M^{O(1)}\), and with fixed nonzero pure cube
score \(d_0=\sum\epsilon_i f_i^3\).
Consider all true integral four-distinct root tuples in
all rational homotheties of this curve. The charts may be
oriented in signed versions of \(A\), but no two actual
roots agree in absolute value. If the chart has any
allowed hit then none of its coordinate polynomials are
identically zero.

Homogenize to four integer binary quadratics \(\Phi_i(U,V)\)
by clearing a common denominator. Their one common
constant score identity is
\[
             \sum_i\epsilon_i\Phi_i(U,V)^3
                        = d_1 V^6,\qquad d_1\ne0 .
\tag{2}
\]
They have no common projective complex zero: for \(V\ne0\)
this follows from (2); at \(V=0\) at least one coordinate
has an actual quadratic term. At a primitive integral
pair \((U,V)\) with \(V\ne0\), the gcd \(g\) of the four
evaluations divides a fixed nonzero polynomial-height
integer \(C\) depending on the chart. Dehomogenize in
the two standard patches, use bounded-degree polynomial
Bézout and clear denominators. After homogenizing one
obtains identities for two fixed integer multiples of
powers of \(U,V\). Primitivity gives the stated bound
on \(g\). The constants have polynomial height by
bounded-degree elimination (one may first take two
coprime bounded integer combinations in each patch,
then take their resultant).

At least one of the four binary quadratics has
**nonzero discriminant**. Otherwise each is a nonzero
rational constant times the square of a rational linear
form; this includes coordinates constant in the affine
parameter, whose homogenization is proportional to
\(V^2\). The distinct projective linear forms involved,
including \(V\), have linearly independent sixth powers:
there are at most five, and this is the binary
Vandermonde independence of up to seven distinct
directions at degree six. Group (2) by these directions.
At least one nonconstant group exists, and the direction
\(V\) itself needs a nonzero original coordinate to
match the right side. Each nonconstant group therefore
has at most three coordinates. A singleton cannot
cancel. Two imply that the two coordinates agree up
to sign identically, which is impossible at an allowed
four-distinct hit. Three would give a sum of three
nonzero rational cubes equal to zero, impossible by
Fermat exponent three. This proves the discriminant
assertion uniformly for any chart with an allowed
hit, without a bound on the leading-ratio height.

Every actual integral tuple from the cone is of the form
\(k(\Phi_i(U,V)/g)_i\) with an integer \(k\ne0\),
because the four scaled coordinate entries are
primitive and the common scale is rational.
A rational point on one of the real affine parabola
copies really has rational parameter: the parabola
as used here is the graph of a rational polynomial
in one rational affine linear coordinate; the
homothety scale is rational in the applications below.
Choose a nondegenerate coordinate \(i\) and pin its
actual value \(x_i\), with at most \(2n\) choices
in signed notation. Then
\(\Phi_i(U,V)\) is a signed divisor of \(C x_i\).
Every actual \((U,V)\) has polynomial height: choose
\(\Phi_j/\Phi_i\) nonconstant (otherwise the nonzero
identity (2) would make the curve projectively and
affinely constant), then apply the rational-root
theorem to the nonzero binary polynomial
\(x_i\Phi_j-x_j\Phi_i\) at its actual values.
The exceptional affine ratio endpoints are finite
and do not affect this uniform estimate.

For each of the subpower many prescribed nonzero
\(\Phi_i(U,V)\) values, the nondegenerate binary
quadratic has only \(M^\eta\) polynomial-height
integer representations. Complete the square and
use the uniform nonzero [quadratic norm count](crt-eight-path-score-fibres.md#1-an-adaptive-two-length-cut);
a rationally split form also factors directly.
Each parameter now fixes the homothety multiplier
from the prescribed \(x_i\).
Thus **the entire cone of a single supplied parabola
has \(O_\eta(M^\eta n)\) actual points** in the
input, not just \(O(n^2)\) from its dimension.
At nonzero \(d\) adding any actual eligible marked
gap primes costs only a subpower multiplicity.
The resulting square mean for its full labelled
profile is \(O_\eta(M^\eta n^2)\), even by squaring
the total mass.

## 2. Uniform subpower charts per moving leading ratio

Take the recast signed slots of
[the variable-defect height theorem](matched-parabola-variable-defect-directions.md),
so the leading infinity direction of our parabola is
\(V_\infty=(a,b,a,b)\) with primitive rational ratio
\(\rho=a/b\ne0,\pm1\). That theorem shows from one
allowed actual point that \(\rho\), the plane,
and its rational residual line all have polynomial
height, and at a fixed \(d\ne0\) only \(M^\eta\) conics
occur even with \(\rho\) varying. The signed pairing
orientations have only boundedly many choices.

We need the sharper **uniform** count of natural
homothety charts for one \(\rho\) of polynomial
height, but across all exact \(d\). In the notation
of the [residual direction criterion](matched-parabola-variable-defect-directions.md#5-what-an-actual-variable-defect-example-would-require-at-infinity),
a possible rational residual direction \(\ell\)
has four nonzero entries, \(\sum\epsilon_i\ell_i^3=0\),
and gaps \(e=\ell_1-\ell_3,\ f=\ell_2-\ell_4=-\rho^2e\),
with \(e\ne0\). Its coordinate product is a nonzero
rational square. Normalize \(e=1\), define
\[
         s=\ell_1+\ell_3,\quad t=\rho(\ell_2+\ell_4),
         \quad c=(\rho^6-1)/3,\quad k_\rho=(4\rho^6-1)/3 .
\]
The cube equation gives \(s^2-t^2=c\).
The square-product condition yields a rational \(w\)
with
\[
                    w^2=(s^2-1)(s^2-k_\rho).
\]
Indeed multiply the original product square by
\((4\rho)^2\) and use the cube equation. Therefore
\((X,Y)=(s^2,sw)\) is on the smooth Legendre elliptic
curve \(Y^2=X(X-1)(X-k_\rho)\). It is smooth because
\(k_\rho=1\) would give \(\rho=\pm1\), and
\(k_\rho=0\) would give the impossible rational
sixth power \(1/4\). There are at most four normalized
directions for each elliptic point (choose the signs
of \(s,t\)), and all relevant elliptic points have
polynomial height.

This reduction is quantitative and uniform as
\(\rho\) varies. The elliptic curve has its full
rational \(2\)-torsion. Its \(2\)-Kummer map places
\(E(\mathbb Q)/2E(\mathbb Q)\) in two rational
square-class spaces unramified away from 2 and its
bad primes: at good odd reduction the multiplication
by 2 map extends finite-étale on the smooth proper
model. All bad primes divide a single nonzero
polynomial-height integer \(N_\rho\) obtained by
clearing the coefficients and discriminant.
Thus the rank is \(O(1+\omega(N_\rho))=o(\log M)\)
uniformly. Apply
[Tran's uniform plane cubic estimate, Theorem 1](https://arxiv.org/pdf/1605.07856)
to the projective Weierstrass cubic, with height
bound \(M^{O(1)}\) and a fixed auxiliary descent
integer sufficiently large in terms of \(\eta\).
Its exponential factor in the rank is subpower,
so we obtain \(O_\eta(M^\eta)\) possible \(\ell\)'s
per moving ratio of polynomial height. No assertion
is made that there is a small number of such
ratios simultaneously.

For each possible \(\ell\), the base points of
affine residual lines in this direction come from
the two totally isotropic planes of
\(\sum\epsilon_i\ell_i x_i^2\) containing \(\ell\):
the two coefficients of the line equation give
exactly this orthogonality and isotropy. More
explicitly the quotient of \(\ell^\perp\) by
\(\langle\ell\rangle\) is a nondegenerate binary
quadratic, with at most two rational isotropic
directions. These give two rational planes of
polynomial projective height (use rational
linear algebra and the rational-root theorem for
the quadratic). Choose a polynomial-height
basis \(\ell,b\) in each. Every nonzero-score
residual line in that plane is a rational
homothety of \(L(t)=b+t\ell\): its offset is a
nonzero rational scalar multiple of \(b\) modulo
\(\ell\). Its score scales cubically.

The residual conic is likewise a homothety of
one fixed polynomial parabola \(f\): take the
plane spanned by \(L\) and the prescribed
infinity point \(V_\infty\) and divide its cubic
section by the line factor. In affine
coordinates \(L(t)+z V_\infty\), its other
points are parameterized by
\[
             f(t)=L(t)-V_\infty
                 \frac{\sum_i\epsilon_i (V_\infty)_i L_i(t)^2}
                      {\sum_i\epsilon_i (V_\infty)_i^2 b_i}.
\]
The denominator is constant along \(L\) by the
tangency relation. If it vanishes, the remaining
homogeneous quadratic in the plane is independent
of the direction \(V_\infty\) and splits over
\(\mathbb C\); no genuine parabola from this
plane is counted. If the line score is zero
the entire homothetic family has zero level
and is also omitted. The genuine charts thus
have rational polynomial-height coefficients
and nonzero \(d_0\), as in §1. The residual line
cannot have \(\ell=V_\infty\) for variable
ordinary defect, as proved in the direction
criterion. This produces a subpower number
of true chart cones for every specified
\(\rho\), with all heights uniform.

Combining §1 and §2, all marked points with
one such ratio have total \(O_\eta(M^\eta n)\)
and hence true square mean \(O_\eta(M^\eta n^2)\),
even if the ratio is chosen differently for
different values of \(M\).

## 3. Height interpolation over every actual ratio

For real dyadic \(H\ge1\), count the ratio height
band \(H\le\max(|a|,|b|)<2H\) in primitive
integer entries. There are \(O(H^2)\) such ratios.
Since at each exact \(d\) only \(O_\eta(M^\eta)\)
conics and consequently ratios can occur, summing
the per-ratio square means using Cauchy at that
same \(d\) costs
\[
                  \sum_d B_H(d)^2\ll M^\eta n^2H^2 .
\tag{3}
\]
This is **not** obtained by declaring that the
whole ratio menu is small.

There is a different upper in the large-height
range. On every exact integer-valued quadratic
progression of such a conic, twice the leading
vector is an integer vector proportional to
the primitive \(V_\infty\); the multiple is
a nonzero integer. Some coordinate therefore
has quadratic coefficient at least \(H/2\)
in absolute value. That coordinate and the
true height bound on an actual root restrict the
parameter to a bounded number of real intervals
of total length \(O(\sqrt{M/H})\) by completing
the square. The number of progressions and
conics at given \(d\) is subpower by the
[integer progression](closed-crt-parabolic-infinity-cut.md#2-true-integer-valued-quadratic-progressions)
and [fixed-level results](matched-parabola-variable-defect-directions.md).
Thus the marked profile has
\[
                B_H(d)\ll_\eta M^\eta(1+n/\sqrt H).
\]
The actual raw marked inner path total over
all exact scores is \(O(M^\eta n^4/P)\) by
the [true three-edge count](target-scale-mixed-crt-path.md);
the smaller \(m\)'s can only contribute
divisor-many labels at nonzero \(d\). Multiplying
total and maximum proves
\[
               \sum_d B_H(d)^2
                    \ll M^\eta \frac{n^4}{P}(1+n/\sqrt H).
\tag{4}
\]
These are height bounds for integer points, not
bounds at an arbitrarily given modulus residue.

Take \(H_*=(n^3/P)^{2/5}\). For \(H\le H_*\)
use (3), and for \(H>H_*\) use (4). The two
principal terms meet at \(n^{22/5}P^{-4/5}\)
and the additive \(n^4/P\) is smaller. The
number of height bands is logarithmic because
all actual directions have polynomial height;
their sum (including the Cauchy loss if
necessary) is absorbed in \(M^\eta\).
This proves (1). All arithmetic is for the
same actual input and exact integer levels and
works with zero, one or two automatic markings.


[Finite exact checks](../experiments/uniform_matched_parabola_homothety_checks.py)
verify the homogeneous divisor mechanism on a concrete
parametrization, the binary sixth-power independence,
and the rational Legendre projection. The last local
polynomial identity also compiles in
[Lean](../GoldbachResearch/CrossedNormResultantAlgebra.lean).
At sparser polynomial densities the same proof uses
\(\sqrt M\) instead of \(n\) in (4) and gives
\(O_\eta(M^\eta[n^2(n^2\sqrt M/P)^{4/5}+n^4/P])\);
this is a numerical bound, not necessarily enough to
prune at every sparse density.
