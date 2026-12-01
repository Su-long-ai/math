# Removing the upper bound/comparability of the primitive strides
Supplement to `balanced-three-macro-all-native-weights.md`. The entire
numerical staircase can be run on **all** canonical profiles, including
coefficient-only surfaces and all old mirror cases. No old coarse
small-degree exception is required. This also permits arbitrarily
large maximum stride D, assuming polynomial data height (automatic
for a full-dimensional actual coefficient configuration) and
D>=n^(16/3-o_fixed(1)). All quantitative power margins in the attached
exact schedule are fixed; an arbitrarily small fixed negative deviation
is harmless. Subpower total gcd is handled with the explicit losses
below. The separate low-stride/low-root/large-gcd reductions and the
global passage from high energy to a carrier are not asserted here.

## Every true curve, including coefficient-only base fibres
Given any irreducible algebraic true curve on G, project to its full
three k coordinates. A constant root contributes at most one distinct
x; for a nonconstant x the coefficient image is a curve, since the
cubic graph is finite over coefficient space. Let e be image degree,
K0=C(C_k), K=K0(x), and f=[K:K0] in {1,2,3}. A curve not invariant
under complex conjugation has only O_deg(1) real points in its
intersection with its conjugate. Likewise, for a non-Q-defined
component, rational points lie on the intersection with a distinct
Galois conjugate (equations are algebraic in the present setting).
We can therefore take a real model when needed.

If f=1, `primitive-stride-volume-on-parametric-curves.md` bounds all
bounded-degree curves on the high shell in a bin of width U=L² n^-s
by O(n^eta[1+L^(1/6)+(L n^(-s+O(sigma)))^(1/5)]). The proof for
nonplanar polynomial k(x) has X²L²/D on the right of the decisive
volume upper, hence only improves when D grows; planar proofs use
actual tangential score, never an upper bound on D. The size of the
coefficient equations is polynomial in n (degree fixed), or the
needed polynomial/rational parametrizations can instead be recovered
by interpolation from bounded true coordinates when there are many
of them. On an integral simultaneous progression the nonplanar
determinant lower h^r/(E!)³ is replaced by h^r/[g(E!)³] if the whole
stride gcd is g, since h^r divides each entry of det(N)d. Thus at
most g^O(1) is lost; the planar case has no primitive-d requirement.

If f=2, the minimal quadratic over K0 is a real-coefficient factor
of P(T)-B-d.k (one may express it as a monic polynomial using the
invariant real model). Outside the fixed finite locus where its
coefficients fail to specialize, it gives an actual real-coefficient
quadratic factor at each real coefficient point. For high positive
actual x, P(T)-P(x) has a unique simple real root, the other two
forming a nonreal conjugate pair by the negative discriminant of
(P(T)-P(x))/(T-x). A real quadratic factor cannot contain this
unique simple real root. The exceptional locus has O_deg(1) points
by bounded-degree elimination. Alternatively avoid the specialization
argument entirely when e>=3 by the next bivariate estimate with f=2;
e=1,2 f=2 cannot generically occur on a high-real true branch.

For f=3 take t=v.k for a generic bounded integral vector v. Then
[K0:C(t)]=e (generic affine linear pencil misses all finitely many
infinity branches at its center), and K=C(x,t): a generic linear
combination of the k_i separates the finitely many distinct
embeddings over C(x), since the k_i together with x generate K in
characteristic zero. The two open conditions can be met with bounded
integer v independently of heights: the first excludes at most e
linear hyperplanes and the second at most O_deg(1) function-field
linear hyperplanes, each of which is avoided on a degree-bounded
integer grid. Thus the planar implicit curve in x,t has degree in
x exactly [K:C(t)]=3e. The rectangular uniform integer plane-curve
bound (Heath-Brown, as in the old curve-exit note) for x-width U and
t-width O(L), with box weight T=max U^i L^j over occurring monomials,
has T>=U^(3e); so the bound is O(n^eta L^(1/(3e))) after integral
translations. E.g. e>=2 costs at most L^(1/6+eta) whether or not the
projected curve is rational. If e=1 the rational coefficient line
has k=k0+t b through a true point for primitive integer b; every
integral true k has integral t, ranging over an interval O(L/|b|).
Put q=|d.b|. If q=0 the score is constant. Otherwise all roots
belong to P(x)=constant mod q, a union of O(n^eta) complete APs,
each of pitch h>=c_P q^(1/3) by the 3rd finite difference of P on a
complete AP. Here q is polynomial whenever there is more than one
root (indeed the distinct score difference is at most O_P(M³) and
is a nonzero multiple of q). Their total high-root span is
O(min(U,q L/X²)) by the monotone derivative. Since
 min(U,qL/X²)/q^(1/3) <= U^(2/3)L^(1/3)/X^(2/3) = o(1)
for the present U<=L² and X~L³ n^O(sigma), every AP contributes O(1).
The same direct line argument would also cover f=2,e=1. For an
alternative purely field-numeric exclusion at e<=2: f=2 forces the
residual linear factor of the cubic to give a rational z-root on K0;
then [K0:C(B+d.k)] is a multiple of 3 for nonconstant score, whereas
its degree as linear function is <=e<3. Thus f=2 is actually
impossible generically at e<=2 even without real specialization.

Conclusion: the uniform per-curve O(n^(1/9+O(sigma)+eta)g^O(1))
holds on *every* full true curve of bounded degree at s>=.221, not
just non-base portions of mixed H; when needed at tiny original s0
replace 1/9 by max(1/9,2/15-s0/5)<1/3-s0. No restriction on the
ratios of the three strides or a lower bound for every stride was
used. This disposes of all special base curves once and for all.

## No mirror or primitive denominator assumption in the staircase
Write D=L^8 n^b for b>=0 and choose a maximum stride for the real
chart. The log-volume exponent becomes t_w(s)-b K_w, where
K_w=sum_{a,j} C(j+2,2)j/3 (exact sum of exponents on k1). In the
radial coarse jet theorem T0=X³/(d.e) loses n^-b, so for any fixed
profile its coarse lower may lose n^(-b m_max), m_max<=floor(d/3).
Here a bounded direction with |d.e|~D and nonzero integer leading
form always exists, even if only one stride is macro. The polynomial
profile bound requires T0 nonzero, not T0>=1: coefficient extraction
and normalized cubic jets are unchanged, and the displayed n^-b m_max
loss explicitly accounts for small radial coefficient reach.
For every finite quotient weight w>=d,
  K_w-K_(w-d) >= floor(d/3) R_(w-d):
just inject E_(w-d) monomials into E_w by multiplying by
k1^floor(d/3), thereby increasing their k1 exponent by floor(d/3).
Thus the improvement of the finite quotient threshold is always at
least the loss in the coarse lower. The Remez rarity inferred from
the two is no worse than at b=0. Whole-space terminal determinants
improve outright. This comparison is exact and does not require
choosing an astronomical w to turn a limiting O(b/w) into a loss.

For total stride gcd g, the finite multiplication lattice saturation
index is <=(g |lc P|)^O(w^4+1) with an unimportant fixed-degree exponent.
To see the needed fixed-w bound, at p choose j for which d_j/g is a
unit and substitute the constrained k_j into the free chart over Q_p.
On the canonical monomial coefficient sup norm the forward substitution
operator in weight <=w has norm <=|g|_p^-O(w); B,d_i and the integer
coefficients of P have p-adic norm <=1. The inverse map on chart
polynomials just rewrites powers x³ using the graph equation and
only divides by lc(P), with norm <=|lcP|_p^-O(w). Thus the Gauss
norm of the chart image of any canonical polynomial bounds its input
norm below by |lcP|_p^O(w). Exact multiplicativity of the chart Gauss
norm, followed by the forward operator bound on the canonical product,
provides the p-adic minimum norm inequality for integral multiplication
by primitive H (times the fixed lc(P)^2 clearing the product):
 ||can(lc(P)^2 H A)||_p >= |g|_p^O(w)|lcP|_p^O(w) ||A||_p.
Smith normal form bounds every elementary divisor, and hence the
saturation index after all p by g^O_w(1) times a constant depending
on P,w. Consequently g=n^o(1) is harmless, or one can take g<=n^gamma
with gamma sufficiently small AFTER fixing all the finitely many w
and the positive staircase margins. This statement concerns only
those fixed determinants; it is not uniform in arbitrarily growing w.

The exact companion `verify_all_profiles_large_stride.py` enumerates
ALL profiles of every weight 1..21, including coefficient-only cases,
without invoking the old mirror or any small-weight cutoff. The worst
coarse deficits are -2,-4,0,-1,-2,0,0,0 for weights 1..8 and exactly
the same list as in the main carrier note thereafter. In addition to
a terminal full determinant of smaller weight, it uses a trivial
terminal when (3) gives rho>1 plus fixed margin: the entire bad union
has at most O(n^(2/3+s-rho+errors)) intervals and each interval has
at most O(1+n^(4/3-s)) distinct integers. For s<4/3 this gives
O(n^(2-rho+errors))=O(n^(1-c)). Good bins at that stage are counted
with the PREVIOUS rho by (4), exactly as before. The exact printed
output `all-profiles-large-stride-verification.txt` records the new
terminal as W0 with margin 1-rho (not literally a weight-zero
negative determinant). At d=1,2 the last s is 1.105 and at d=3 it
is 1.043, all of whose bins have width tending to infinity. Thus no
coarse mirror/coefficient-only shortcut or separate special surface
is needed for the upper-stride extension.
