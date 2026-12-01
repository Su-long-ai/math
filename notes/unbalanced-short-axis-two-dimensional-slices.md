# A nonperturbative range of unbalanced primitive rank-three score boxes
Write M~n² and three coefficient lengths as n^{u+o(1)},n^{b+o(1)},
n^{v+o(1)} with 0<=u<=b<=v and u+b+v=2. This note counts distinct
high actual cubic roots x with P(x) in one translate of that box.
The separate global arguments reduce an alleged n^{1-o(1)} occupancy
to x~X=n^{2-o(1)} and total stride gcd n^o(1); those reductions are
used, not asserted as a global inverse theorem. Along an exponent
range with a positive fixed margin, n^{o(1)} losses are chosen
sufficiently small. Below the true signed/root coset conditioning is
used only with one fixed modulus, not adaptively for each curve.

**Short-axis slicing exit.** If u>0 fixed and v+4u<2, the box cannot
contain n^{1-o(1)} distinct roots. Example (u,b,v)=(1/5,4/5,1) has
v+4u=1.8, well outside an infinitesimal balanced perturbation. An
unconditional-without-coset-sieve version already works for u<1/8
and v+4u<2. This does not cover every intermediate anisotropic shape.

Fix the shortest coefficient and call the other two (k1,k2), with
lengths L1,L2, L1 L2=n^{2-u+o(1)}, max Lj=n^{v+o(1)}. Write
y=log_n max(|d1|L1,|d2|L2), q=gcd(d1,d2). If both face strides
are zero or the full support is a line, the usual direct-root or
one-dimensional bound applies. For the main cases assume q>0.
For all roots in this one slice, the score varies by O(n^y), so the
real span of its high x values is O(n^{min(2,y-4)+o(1)}) when y>=4;
when y<4 a slice has O(n^o(1)) roots. At y<=5+kappa use the
existing physical footprint m_slice^4 << M^eta (L1 L2) |C+C|,
where C is the root subset in the slice. Here |C+C|<=O(n^{1+kappa+o(1)}),
so all slices combined give exponent 3/4+3u/4+kappa/4+o(1)<1.
Indeed v>=(2-u)/2 and v+4u<2 imply u<2/7. Take kappa fixed small
enough. This sidesteps low physical spans without any determinant.

For the remaining faces y>5+kappa the true root coset/valuation
pruning at the single modulus q restricts effective high occupancy to
                     q<=n^{1+u+o(1)}.                               (1)
More precisely, if a fixed positive excess over 1+u occurs, the
whole-box coset bound in `balanced-rank-three-oblique-fibre.md`,
sec. 1, removes valuation/horizontal states where q loses a positive
power against the actual root pitch. It uses all three lengths >=n^u,
small total gcd, and polynomial q (if the face has two distinct
roots then q<=O_P(M³)). On the surviving n^{o(1)} states each fixed
score residue mod q is covered by n^{o(1)} root classes of pitch
q n^{-o(1)}. Each shortest-coordinate slice is in one such residue;
therefore n^{u+o(1)}(1+M/q n^{o(1)}) is sublinear in the large-q
case. One may equivalently fix small quantitative losses and split
at 1+u+kappa/4; the error does not affect the strict y>5+kappa
used below. Nothing is inferred about every individual root from
the densely occupied valuation states in the discarded branch.

## Whole two-dimensional determinant and variable physical binning
Within each fixed slice use graph P(x)=B_j+d1 k1+d2 k2, reordering
so |d1|L1 is maximal. The canonical weight-w basis is x^a k1^i k2^j,
a<=2, a+3(i+j)<=w. In a high bin U=n^h center x and k2, substitute
k1=(P(x)-B_j-d2 k2)/d1. The chart has triangular diagonal
((lc P)/d1)^i U^(3i+a) L2^j. In degree t=i+j the logarithm of the
absolute determinant contributes, up to constants,
      (t+1)[a h + t(3h-y+2-u)/2].
Choose h=min((y-2+u)/3,(4+u)/3)-eps with eps sufficiently small
relative to the target fixed margin. This exponent is positive in
y>5+kappa, and the cubic t² saving beats the bounded residue-a
cost for sufficiently large FIXED w. The integer evaluation
determinant consequently produces a bounded-degree proper true
curve cover of each bin. This whole-space cut uses no prime or
primitive-face assumption. The number of bins per slice is
 O(1+n^{min(2,y-4)-h+o(1)}) << n^{2/3-u/3+eps+o(1)};
for y<=6 the exponent increases with y, while for y>=6 it is
constant by choice of h and the shell length M. A full-length bin
cover of the possible root interval costs at most one extra bin.

## A genuine two-dimensional primitive-volume gain on curves
The full-coefficient-image degree e and projection degree f of a
subsidiary true curve behave as in the large-stride note. For f=1,
e>=6 costs n^{v/6+eta} from affine integer curve counting. Degrees
e<=5 instead force x to be a parameter, so k1,k2 are rational
functions of x. A genuinely nonconstant denominator gives the
usual resultant/divisor bound. If all coordinates are polynomials,
split integrality into n^eta complete APs x=r+ht' (in this section
h is the INTEGER AP pitch, unrelated to the bin-width exponent).
Their degree E is >=3 unless x is constant. A nonlinearly parametrized
plane cubic has two independent divided difference vectors V3,V2
at well-separated t' indices of m true roots, except the already
paid k_i=lambda_i P(x)+mu_i x+nu_i case. Their scaled entries are
integer after multiplying by 6; component i is O(L_i/m^j) for V_j.
Since d.V2 is divisible by h² and d.V3 by h³, the integral matrix
with these two columns has determinant divisible by h²/gcd(h²,q)
and hence its nonzero absolute determinant is >=h²/(36 q) before
clearing denominators. The 2D adjugate formula in *coordinate i*
uses the bounds for the OTHER coordinate j. Multiplying by L_i,
using d.V2=O(Xh²), d.V3=O(h³), hm<<X, gives
  (max_i |d_i|L_i) h²/q << X h² L1 L2/m³,
  thus m³ << q X L1 L2 / n^y << n^(5-y+o(1)).                       (2)
This excludes rich planar cubics at y>5+kappa by (1). If V3,V2
are dependent, some nonzero lambda_i on the full progression has
|lambda_i p3 h³|>=1/6, so its second divided difference is >>X/h;
UNLIKE the balanced case, this need not exceed Lmax. Instead use
its actual gaps: the same second divided difference is O(L_i/m²)
for widely separated true t', so m³<<W L_i/X with W<=U now denoting
the actual root span. This possible affine-in-P exception is discussed
below rather than assumed absent for all anisotropic widths.

For E>=4, V_E,V3 are independent since d.V_E=0,d.V3=p3h³!=0.
The same integral determinant is >=h³/[O_E(1)q], and the corresponding
coordinate adjugate gives m^E << q L1 L2/n^y. This is even stronger
than (2). Spatial cubic charts do not occur on this two-axis face.
For f=3, use generic bounded t=v.k and the rectangle curve bound
in x,t: degree_x=3e and t width O(n^v), so e>=2 costs n^{v/6+eta}.
For a coefficient line e=1 (any f), the complete-AP argument gives
O(n^eta[1+U^(2/3)n^(v/3)/X^(2/3)]), also <=n^{v/6+eta}
under v+4u<2 and h<= (4+u)/3, since v/6+2u/9<4/9.
The same generic projection deals with f=2,e>=3, and f=2,e<=2
with nonconstant score is impossible by the residual rational root.

In the dependent V3,V2 exception k_i=lambda_i P(x)+mu_i x+nu_i,
the true image is nonlinearly planar only if the vector of linear
coefficients mu is independent of lambda. Use instead divided
differences V3,V1, whose independent lattice determinant is
>=h/[O(1)q] as before (d.V1 is a multiple of h). The coordinate
identity now yields m³ << q X² L1 L2/n^y (not strong enough alone).
An alternative adequate estimate is the previous gap bound
m³ << W L_i/X with W<=n^h, L_i<=n^v. Its exponent (max with 0)
is (h+v-2)/3 <= v/6 whenever v+2u/3<=4/3. This holds AUTOMATICALLY
for v<=1 and u<2/7, and for other triples satisfying this explicit
additional constraint. For v>1 with u>0 the separate whole-box
long-axis state pruning below already excludes the alleged occupancy:
condition at q'=|d_long|, fix the other two coefficients to get one
score residue with within-line high span <=q' n^{v-4+o(1)}. On
effective-pitch states q' n^-o each such line has n^o roots, and
there are n^{2-v+o(1)} lines. The whole-box coset argument supplies
the effective states exactly as in (1). If q' is subpower, the same
within-line span is <1 anyway. If q' is huge but more than one root
on some line, q' is polynomial from the score difference; otherwise
each line already has one root. Thus v>1 is independently paid.

Consequently, in the remaining v<=1 branch, summed root count is
 O(n^{u+2/3-u/3+v/6+eps+o(1)})=o_power(n) if v+4u<2. To bypass
(1) entirely for a cruder partial conclusion at v<=1, the previously
proved metric physical cross inequalities for an arbitrary plane,
rescaled by Lj, give m^5<<W L1L2/X=n^{h-u+o(1)} for independent
quadratic/cubic coefficients, and m^(E+3)<<W² L1L2/X² for degrees
E>=4. Under u<1/8 the resulting additional cost (4-2u)/15 still
fits the per-slice budget, and the dependent cubic exception satisfies
the preceding v<=1 bound. This last version can include u=0 by assigning
n^o short-axis slices; the large-v claim without effective-state pruning
is NOT needed in that version.
