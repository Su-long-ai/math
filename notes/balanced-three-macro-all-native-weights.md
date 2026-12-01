# All intrinsic auxiliary weights on a balanced primitive three-macro cubic carrier

**Conditional carrier theorem, not the unrestricted scalar eighth moment.**
Fix a genuinely cubic integer polynomial P, let n tend to infinity,
L asymptotic to n^(2/3), M asymptotic to n². Let d be a primitive
integer triple with max |d_i| asymptotic to n^(16/3)=L^8 (the original
three comparable macro strides suffice), and consider all x in a high
dyadic shell X<=x<2X, n^(2-sigma)<=X<=O(n²), for which
  P(x)=B+d.k,   k integral with all three coordinates in intervals
of lengths <=O(L). Translate them to [0,O(L)]^3; B then has polynomial
height as soon as there is an actual root. For some fixed c>0 and
sufficiently small sigma>0 the shell has O_P(n^(1-c)) DISTINCT actual
roots. Constants may depend on fixed comparability constants. A
logarithmic number of such shells is harmless. Where the earlier
near-maximal critical-carrier reduction supplies its low-root H-W cut,
this closes that specific near-maximal balanced carrier branch. This
is not a high-energy-to-carrier inverse theorem; mixed signed and other
unrestricted scalar issues outside these quantified hypotheses remain.

## 1. Initial component; local determinant and jet lower
Take a tiny fixed s0>0 and sigma much smaller. Split into coarse bins
of width U0=L² n^-s0; throughout one bin use an integer center x0 and
fixed origins b2,b3 for the transverse coordinates. Choose a dominant
stride d1; canonical coordinates on G:P(x)-B-d.k=0 are represented by
integer monomials x^a k^nu with 0<=a<=2, a+3|nu|<=W. Their span maps
over R to the full weighted (1,3,3) chart space under
  x=x0+U u, k2=b2+L v, k3=b3+L w, k1=(P(x)-B-d2 k2-d3 k3)/d1.
The absolute chart determinant log base n, up to O_(P,W)(1/log n),
for U=L² n^-s is
 t_W(s)= sum_{a=0}² sum_{j=0}^{floor((W-a)/3)} C(j+2,2)
                          [ (4/3)a - s(j+a) ],
 R_W= sum_{a,j} C(j+2,2).
Indeed k1^i contributes a leading coefficient (p3/d1)^i U^(3i+a)
along x, while k2/k3 contribute L powers; the diagonal sum of i over
all triples of degree j is C(j+2,2)j/3, and the three k exponents'
residual powers cancel exactly. This also shows t_W(s0)<0 for some
fixed W0 by taking W0 large: the negative s0*j term grows with W0.
The usual integral evaluation determinant yields a nonzero polynomial
on G of weight <=W0 vanishing on all actual points in the coarse bin.
Here and in every determinant use a fixed-height minors interpolation
representative if required; arbitrary constants depending on W0 are
absorbed before n tends to infinity. Factor the original equation on
G over Q by eliminating k1 (G is affine 3-space) and canonically
renormalize each factor to x-degree <=2; non-absolutely-irreducible
components only contribute intersections of conjugates, i.e. curves.
There are O_(W0)(1) relevant components per coarse bin. Weighted
degrees do not grow on factors because the associated graded graph
is a domain. Work on one absolutely irreducible primitive H of weight d.

Use `saturated-local-norm-native-surfaces.md`, Exact lattice and
orthogonal quotient argument, specifically its finite determinant
(5), not just its asymptotic-in-W corollary. For w>=d and r=R_(w-d),
any r-codimension quotient full evaluation minor is bounded by
       C_(P,w) n^(t_w(s)-t_(w-d)(s)) / ||Hloc||^r.                  (1)
(The actual minor size is R_w-r.) The integral saturation index of
multiplication is O_(P,w)(1), including finitely many primes dividing
lc(P); this is where the primitive stride triple is used. Whenever
 (i) ||Hloc|| >= n^(f+tau), f=(t_w-t_(w-d))/r,
all such minors vanish for large n; a second polynomial independent
of H puts the actual roots on bounded-degree proper curves. Condition
(ii) t_w(s)<0 for any w<d instead gives a whole-space polynomial of
weight <=w and hence independent of H, **with no local norm condition**.
Use fixed tiny tau throughout; finite constants in (1) do not depend
on locations, the particular integer generator or n. No choice of new
coarse surface is made in later bins.

As earlier, coefficient-only components, and any component passing the
mirror or coarse jet test, are already paid by their known coarse
curve covers. The mirror/jet source is `mirror-newton-native-surface-cut.md`
and `saturated-local-norm-native-surfaces.md`, one-dimensional jet test.
Those covers cost n^o_fixed(1) in the exponent budget, and the original
`secondary-determinant-and-true-curve-exit.md` pays their individual
curves at tiny s0. Alternatively the universal full-curve note below
can be used. For a remaining mixed H write H=sum x^i H_i(k), m_i=deg H_i
or -1, N=sum_i(m_i+1), A=max(3i+m_i) over present i. The existing
coarse radial Vandermonde lower bound, choosing a small integer
coefficient direction detecting a nonzero top coefficient, gives
          ||Hcoarse|| >> n^(-(2/3)Delta - O_d(s0+sigma)),
 Delta=N-1-A. The old test discharges A>=d, A>N-1 and A=N-1<d;
there were no surviving mixed d<=8 profiles. Subtract any fixed base
curves of H (all coefficients in x zero) ONCE using the original
coarse curve bound, not repeatedly per fine bin. For mixed quadratic
H with generic projection degree two, the high-real obstruction likewise
puts all true points in fixed base curves. On the other high actual
points x is rational in k via the linear root or the nonzero quadratic
pseudo-remainder. See `high-real-root-and-quadratic-projections.md`.

## 2. Uniform cost per curve after a finer cut
For any finer bin of width U=L² n^-s with .221<=s<=.5, a bounded-degree
subsidiary true curve outside that fixed base locus contains only
                           O(n^(1/9+O(sigma)+eta))                  (2)
distinct roots. As usual a branch not defined over Q contributes only
its intersections with conjugates. The full-coefficient image of a
nonconstant-root curve has degree e>=3 and x belongs to its function
field. If e>=6, affine integer curve counting in the coefficient box
costs L^(1/6+eta). If 3<=e<=5, the linear score P(x) has degree
3 deg(x)<=e, so x has degree one; the three k_i are rational functions
of x. A nonconstant reduced denominator yields an integer divisor of
its polynomial-height resultant. For integral polynomial k(x), the
complete AP and primitive volume proof is in
`primitive-stride-volume-on-parametric-curves.md`: nonplanar charts
cost n^eta by the h^r divisibility of a full-rank 3D lattice determinant;
planar charts of degree >=4 also cost n^eta by 2D cross area and
P'=asymp X². Remaining planar cubics pay
  O(n^eta[1+(L n^(-s+O(sigma))/|b|)^(1/5)])
with b the primitive plane normal. This is strictly <=n^(1/9+O(sigma)+eta)
for s>=.221, since 2/15-.221/5<1/9. Constant-root curves cost one.
This argument uses primitive d, but no lower bound for the other two
strides besides the quantitative dominant stride. The integral curve
bound is uniform in all fixed curve degrees, though its implied
constant can depend on the degree.

## 3. Rarity against the FIXED original coarse graph
Normalize the transverse v,w in fixed coordinates for the whole coarse
bin (if separate fine anchors are used they differ by bounded translations).
On a bad finer bin of scale s, (i) failed, so the whole normalized
chart polynomial on that bin is O(n^(f+tau)). Pick fixed transverse
v,w where the coarse norm lower bound is achieved up to a constant on
one bounded u interval; enlarge the latter by a fixed factor if needed.
The same fine bound is valid on the fine interval for these transverse
coordinates, by fixed-dimensional polynomial norm equivalence. In the
single original root coordinate this is a real polynomial of degree
<=d: each k1 substitution is cubic in x and canonical weights count
exactly this. If a univariate polynomial of degree <=d is bounded by
E on a measurable subset of interval-length fraction lambda, its full
sup is <=C_d lambda^-d E. Select d+1 points spaced >=c_d lambda
from the subset and interpolate to see this directly. The fraction of
all scale-s bins that can fail in one original coarse bin is thus
  O(n^(-rho+O_d(s0+sigma+tau))),
  rho=min(s, max(0,[-f-(2/3)Delta]/d)).                             (3)
Keep a full endpoint bin, or count one separately: its fraction is
O(n^(-s+s0)), which is harmless due to the cap rho<=s. Empty bins
need not enter the low-norm test; selecting the union of only bad
nonempty bins still justifies the upper. Remez always compares to
the ORIGINAL coarse lower bound; it is not multiplied spuriously
across incomparable levels.

## 4. Rarity staircase and terminal cuts
Begin s1=.221. The whole shell has O(n^(2/3+s1)) fine bins up to
rounding and comparable dyadic constants. Successful bins at this
level cost O(n^(2/3+s1+1/9+O(sigma)+eta)), strictly below n.
When d>21, t_21(s1)=-12999/500<0, R_21=288, so every such fine
bin instead has a terminal (ii) cut; there is nothing to iterate.
This also avoids any dependence of the finite schedules below on W0.

For d<=21 retain only the previous bad intervals and subdivide them
at the next prescribed power. If the previous rarity bound was rho,
the number of next active fine bins summed over all ORIGINAL coarse
bins and O(1) components per coarse bin is
 O(n^(2/3+s_next-rho+O_d(s0+sigma+tau))).                           (4)
Indeed each active previous bin contributes at most O(1+n^(s_next-s_prev))
children. One may use nested partitions with true lengths within
constant factors of L² n^-s, choosing the integer number of subdivisions
in each bin by rounding; all nonempty children then have comparable
widths. A final partial shell bin is extended within a fixed enlargement,
or included in an overlapping full coarse/fine bin at O(1) overlap.
Neither (3) nor (4) requires consecutive bad parent bins. Rarity at
subsequent steps is recomputed AGAINST the coarse graph and bounds
a superset of the still-active children; previous counts are never
multiplied as independent events. Thus it is enough that
                    s_next < 2/9 + rho                               (5)
to afford all successful new bins via (2); failed ones proceed, unless
(ii) applies, in which case the same cost finishes the entire level.
There is no mathematical requirement s_next<1/3: e.g. at s=.5
we still have U~n^(5/6), and (4) rather than the count of EVERY bin
is precisely what pays the new curves.

The accompanying pure-Fraction `verify_all_weight_rarity_staircase.py`
uses only 1<=w<=160, never an unachieved limiting quotient. For each
of the weights 9..21 it exhausts admissible profiles and replaces
Delta by a worst upper bound respectively
                  1,2,2,3,4,4,5,6,6,7,8,8,9.
It verifies (3)-(5) with explicit positive margin and finds a negative
full determinant with w<d at the final step; the exact s,w and margins
are printed in `all-weight-rarity-staircase-verification.txt`.
Example d=15: s=.221,.230,.248,.301,.500, quotient test weights
45,36,24,15, then terminal w=14 and t_14(.5)=-70. The smallest
margin in that schedule is 2/1875. All schedules have strictly positive
fixed margins. Choose s0,sigma,tau and curve eps small enough after
this finite check (and s0 obeying the original coarse-cover requirements),
then n sufficiently large. The finite union of paid stages and the
once-only original exceptional coarse curves gives the stated saving.

**Limitation.** This settles the isolated balanced, primitive,
critical-size carrier as quantified above. It does not prove that
near-counterexamples to the unrestricted eighth moment have such a
carrier, nor that all other density/stride/box geometries have these
critical determinant exponents.
