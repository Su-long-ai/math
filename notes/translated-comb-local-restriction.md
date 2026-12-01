# All-denominator translated comb: genuine local scalar restriction

Let P be a fixed integer cubic, A subset [1,M], n=|A|>=1,
F(alpha)=sum_{x in A}u_x e(alpha P(x)), |u_x|<=1. For any q>=1,
any beta, and any single circular interval I of length ell, set

    U(q,beta,I) = union_{0<=a<q} (beta + a/q + I).

**Theorem.** For every fixed real p>=4 and every eta>0,

    int_{U(q,beta,I)} |F|^p
        <<_{P,p,eta} M^eta ( n^{p-3} + q ell n^{p-1} ).          (1)

All q are allowed, with no size, radical or powerfulness restriction.
This is simultaneously uniform in the center, *not* an assertion for
the sum of the integrals of arbitrarily many adaptively translated combs.
In particular the eighth integral is at the desired endpoint n^5 on
each comb of nominal measure q ell <= n^{-2}. The roots, coefficients and
center do not need heredity or randomization.

**Archimedean input.** Partition into O_P(log M) root intervals on which
x~X and |P'(x)| >>_P X^2 with constant derivative sign. Bounded positive
x preceding this large-x range are singleton pieces. For double-root
derivative one may instead use separate signs and dyadic scales of
|3a x+b|, as detailed below. On each interval scores are injective and
their gaps are >= c_P X^2 times the corresponding horizontal gaps.

For q>diam P([1,M]) all distinct scores on such a piece are inequivalent
mod q. Integrating the sum over all grid windows (possibly overlapping)
and using orthogonality gives at most q ell times m for the second
moment, m the number of roots in the piece. Multiply by m^{p-2}, and
sum pieces by Holder with logarithmic loss. Thus assume q<=C_P M^3.
All divisor factors and bounded constant-to-omega(q) in what follows cost
M^eta with arbitrarily smaller exponents at intermediate steps.

**Local modular input, pure cubes.** Write q=prod p0^e, where p0 denotes
a prime. For each root coordinate x let h have p0-adic exponent
min(v_{p0}(x),ceil(e/3)). For a fixed such h, x=h z. Put
g=gcd(q,h^3), d=q/g. For every prime dividing d, z is a unit. For given
score residue r (mod q), all z in this cell map to a prescribed unit
cube modulo d (unless there are no solutions). Thus they form at most
3^{omega(d)} classes modulo d: for odd p0 the unit cube map modulo
p0^k has kernel size gcd(3,phi(p0^k))<=3, including p0=3; for p0=2
cubing is injective in the unit group. We use only these elementary unit
group facts. There are <=tau(q) initial h.

On a dyadic interval X<=x<2X fix a cell h of m roots. In each resulting
(r,z mod d) class the horizontal root gaps are multiples of h d; hence
distinct consecutive scores differ by >=c X^2 h d. For t roots in one
such class, expanding an interval second moment and bounding the
off-diagonal integrals by 1/(pi |P(x)-P(y)|) gives

    int_{beta+I} |sum_{class} u_x e(alpha P(x))|^2
      <= ell t + C t log(2M)/(X^2 h d)                         (2)

(the error is zero if t<=1). Orthogonality after summing **all** q grid
locations drops cross terms of unequal r. Inside a fixed r, Cauchy costs
at most M^eta for the number of z mod d. Summing (2) in r and classes
yields

    sum_{a(q)} int_{beta+I} |F_cell(alpha+a/q)|^2
        << M^eta m (q ell + g/(X^2 h)).                        (3)

Use |F_cell|<=m for the remaining p-2 powers. Here g<=h^3 and, for
m>=2, m h<=X+h<=2X, since all its roots belong to h Z on an interval
of length X. Therefore

    m^{p-1} g/(X^2 h) <= m^{p-1} h^2/X^2 <= 4 m^{p-3}.       (4)

If m=1, (2) has zero error and the true p-integral is at most q ell.
Sum over all dyadic/valuation pieces with Holder:
|sum F_C|^p <= (#pieces)^{p-1} sum |F_C|^p. Since p-3>=1 and the
pieces partition A, sum m^{p-3}<=n^{p-3}; similarly for p-1.

For the general repeated-critical case P(x)=a x^3+b x^2+c x+d0,
b^2=3ac. Replace roots by y=3ax+b; y^3=27a^2P(x)+b^3-27a^2d0.
A given score residue mod q thus prescribes a cube residue y^3 mod q
without requiring q coprime to 27a^2. Actual score gaps are
|y_1^3-y_2^3|/(27a^2), so (2) applies up to a fixed constant in each
dyadic sign-separated y interval. y=0 is a singleton. This transfers
the estimate directly with the same modulus, not enlarged arc widths.

**Distinct critical points.** B=P' has fixed nonzero discriminant. Set
aside the at most two exact integer critical roots. Define h by
v_{p0}(h)=min(v_{p0}(B(x)),ceil(e/2)) for p0^e||q. In addition fix
x = r0 (mod h) with 0<=r0<h. There are O_P(C^{omega(h)}) choices:
for B(X)=uX²+vX+w, the congruence B(r0)=0 (mod p0^k) implies
(2ur0+v)^2=D (mod p0^k) for fixed D=v²-4uw!=0. There are
O(p0^{v_{p0}(D)/2}) square roots, with an absolute factor 4,
and at most p0^{v_{p0}(2u)} preimages under r0 -> 2ur0+v; the
exceptional primes dividing 2uD contribute a fixed total factor.
The total number of (h,r0) pieces is M^{o(1)}.

Write x=r0+h z, g=gcd(q,h²), d=q/g. Taylor expansion gives
P(x)=P(r0)+h² R(z) where R is an integer cubic with R'(z)=B(x)/h.
The precise valuation cutoff makes R'(z) a unit at every prime dividing
d. Consequently for each fixed score residue P(x) mod q, z lies in at
most 3^{omega(d)} classes mod d: there are at most three simple roots
of R(z)=c at each prime and each simple root lifts uniquely to any
prime power. If R mod p0 is a constant polynomial no simple root can
occur. This supplies exactly the same gap h d in (2). The count m h<=2X
for m>=2 holds for translated horizontal classes r0+h Z as well.
Now g<=h²<=h³, so (3)-(4) and the summation prove (1).
No square-root or complete exponential-sum estimate is required.

**Near-rational packs, not just rational centers.** Let T=M^3, take
1<=J<=T/n², q<=T/n² and ||q theta||<=C/T. For any beta and fixed c,
the union of J intervals of radius c/T centered at beta+j theta
is contained in one translated q-comb with length per window
<=2(c+CJ/q)/T, by choosing the nearest numerator a to q theta.
The nominal width is O((q+J)/T)=O(n^{-2}). Therefore the whole moving
pack costs O(M^eta n^5), without its having to be a subset of prior
untranslated Farey arcs. Likewise a subpower number of such combs is
affordable with the appropriate eta loss. This rules out a genuinely
leading single orbit pack with one such near-period at critical size.

An isolated irrational step with NO qualifying near-period, or a level
spread over too many packs, is not controlled by this statement. The
global scalar theorem remains open. The bound cannot be improved uniformly
to o(n^5): take P=x³, A=[1,n], M=n and q=1. At |alpha|<=c/n³
the eighth integral is >>n^5, inside a single interval even shorter than
n^{-2}. With x=t[1,n] the same lower bound occurs on translated grid beta=0,
q=t³, radius c/(t n)^3.

## Stronger weak level form; true four-defect arithmetic progressions

The proof also works for every real p>=3 (for 3<=p<4 bound
sum_{pieces}m^{p-3} <= (#pieces)n^{p-3}, with only M^eta cost).
In fact for 1<=V<=n, one has the more useful, unconditional

    |U(q,beta,I) intersect {|F|>=V}|
          << M^eta ( V^{-3} + n q ell V^{-2} ).                  (5)

To see it fix a small epsilon so the number H of pieces and the constants
in (3) are each M^{O(epsilon)}. Everywhere on this level some piece
has |F_cell|>=V/H, hence m>=V/H. Apply Chebyshev and (3) piecewise.
For m>=2 the spacing term m g/(X^2h) is <=4/m<=4H/V, while m=1
has zero spacing error. Sum with sum m=n and at most H pieces, and
absorb all powers of H in M^eta. The large q and singleton cases satisfy
the same conclusion. In particular for any family of N such translated
combs, sum of nominal measures Lambda, and dyadic V<=|F|<=2V,

    integral over the level intersect union << M^eta (N V^5 + n V^6 Lambda).

Thus subcritical amplitude permits a polynomial number of individually
translated combs, not merely subpolynomially many. The applicable
endpoint budget is N<=(n/V)^5, Lambda<=n^4/V^6. For an orbit of J
natural-scale intervals as above the true sufficient conditions are
q<=T/n² and J||q theta||<=1/n² (and radius O(1/T)), even when
the latter is weaker than the near-period threshold used above.

**Uniform actual label-count corollary.** Now u_x=1. Write
c(l)=#{(x1,x2,x3,x4) in A^4: P(x1)+P(x2)-P(x3)-P(x4)=l}.
Then for ANY integer b, q>=1 and K>=1,

    sum_{|k|<=K} c(b+kq) << M^eta (n K + n^3).                  (6)

In particular the desired size n per label holds in this averaged sense
on *every* (even translated and highly imprimitive) progression of length
at least n². One cannot conclude it holds for an individual nonzero label.
Indeed take the nonnegative triangular cutoff w(t)=(1-||t||/delta)_+
with delta=1/(4K); its Fourier coefficients are delta sinc²(pi j delta)
(where sinc(x)=sin(x)/x), hence >=c/K for |j|<=K. Integrate
e(-b alpha)w(q alpha)|F(alpha)|^4: by Fourier inversion the result is
a nonnegative weighted sum of the c(b+kq); its absolute value is at most
the integral of |F|^4 over the centered q-comb of nominal length 2delta.
Using (1) at p=4 gives (6). For a proper GAP partitioned into rows parallel
to a step, (6) gives O(M^eta(n volume+n^3 number_of_rows)); it does not
improve the balanced n-by-n near-saturation corner.

## Direct integer dual: arbitrary translates of parallel arithmetic rows

Let S be a union of H nonempty integer progressions of one common
nonzero step q, arbitrary unrelated initial terms, total nominal number
of terms W=sum_i K_i (overlap allowed). Then the actual cubic root
occupancy satisfies

    #{x in [1,M]: P(x) in S} <<_{P,eta} M^eta (H + W^{1/3}).       (7)

This is stronger than applying the ordinary cube-in-one-AP cap to each
row (which gives H^{2/3}W^{1/3}). Here H is *additive*, not
multiplicative. The sharp H term is needed for H arbitrarily chosen
singletons and W^{1/3} is attained by pure cubes on one long row.

Proof: use the same archimedean and valuation pieces as above. On one
piece let m be the number of *retained* roots, i.e. only those
having a value in S. Each row meets one output residue modulo |q|,
hence only O(M^eta) root classes of horizontal pitch h d.
Their actual score spacing is >= c_P X²h d. An arithmetic row of K_i
terms has diameter at most |q|K_i, so on that piece the total retained
root count from the row is O(M^eta(1+K_i g/(X²h))). Sum over rows.
Since m>=2 gives m h<=2X and g<=h³,

    m <= C M^eta (H + W h²/X²) <= C' M^eta (H + W/m²).

The elementary two-branch inequality implies (7), after summing
M^{o(1)} pieces and redistributing eta. For q bigger than the true
score span each row has at most one distinct score, giving <=3H.
No assumptions on the size of the rows or on properness are needed.

Fixed-rank GAP of formal volume W and longest side L is a union of
H=W/L such parallel progressions. Thus the stronger sharp-shape option
is M^eta(W/L + W^{1/3}), including for translates selected after fixing
one actual chord anchor y. For n~sqrt(M), W=n^{2+o(1)}, a side
L>=n^{1+delta} now saves a fixed power over n genuine root hits;
L>=n^{4/3} gives <=n^{2/3+o(1)} hits, so <=n^{5/3+o(1)} genuine
ordered chord marks after summing anchors. This meets the repository's
mixed eighth n^5 absorption threshold directly, including higher-rank
or nonproper inputs as long as the displayed volume/longest-side bounds
hold. This improves the simple row-by-row anisotropic cap from
notes/cubic-scalar-progression-cuts.md. The pre-existing
notes/rank-two-integer-cubic-score-progression.md has the separate
critical rank-two fixed-power exclusion even for balanced shape;
(7) does not replace it or close balanced, all-short rank-three cases.
