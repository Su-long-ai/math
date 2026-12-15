# Genuine larger-cutoff roots with high energy and synchronized reciprocal separation

2026-12-15 UTC · **Verified countermodel to a structural shortcut,
not a counterexample to the fixed target.**
The complete roots below intentionally do not satisfy the original
\((\log H)^{3/2}\) cutoff.

For any fixed \(K>4\) there are arbitrarily large heights \(H\)
and even squarefree stocks \(A\subset(H/2,H]\) with
\(P^+(x)\le(\log H)^K\), \(P^+(x)>(\log H)^{3/2}\),
and \(|A|=H^{1/3+o(1)}\), such that the following coexist:

* every genuine integer progression of \(J\) terms contains at
  most \(H^{o(1)}J^{1/3}\) stock points;
* \(E^+(A)>H^{3/4+c}\) for one fixed \(c>0\), including after
  removing the previously paid small-denominator real arcs;
* for each fixed power-narrowing of the reciprocal intervals,
  typical sufficiently long fixed tuples of distinct ordinary primes
  of size \(H^{1/3}\) **separate the same real stock in every
  simultaneous inverse box**, with arbitrary centers.

Moreover, for any fixed \(0<\eta<3/8\), one can choose a
sufficiently large fixed \(K\) so that **every** root additionally
contains a genuine original-cutoff divisor of size \(H^{\eta+o(1)}\).
These divisors need not be pairwise private in an equality.
All assertions are about literal integer roots, not independent
CRT stocks chosen separately at each ordinary prime.

## 1. Genuine alphabet and digit addresses

Set \(\alpha=1-1/K\). For the first assertion choose an
even squarefree alphabet \(B\) in a single dyadic shell, with
\(|B|=H^{\alpha+o(1)}\). To obtain it, take products of
\(\lfloor \log(Z/2)/\log Y\rfloor\) distinct odd top primes from
\((Y/2,Y]\), \(Y=(\log Z)^K/4\), and multiply by two.
Their log-heights are \((1+o(1))\log Z\); binomial counting
gives \(Z^{\alpha+o(1)}\) distinct products, and dyadic
pigeonholing supplies \(H=Z^{1+o(1)}\) with the same exponent.
The fixed factor \(1/4\) makes the stated \(H\)-cutoff valid.
All roots are outside the original cutoff. For the variant
with a true large original-cutoff divisor, instead choose
disjoint squarefree prime palettes: true small-cutoff factors
\(q=H^{\eta+o(1)}\) and bigger-cutoff factors
\(r=H^{1-\eta+o(1)}\). Top-bin product choices (using the
same fixed factor below each ambient cutoff) and dyadic
pigeonholing before and after multiplication give a squarefree
even alphabet \(B\) with
\[
       |B|=H^{a+o(1)},\qquad a=\eta/3+(1-\eta)\alpha>3/4 .
\]
The fixed factor two can be assigned to the small palette.
The bigger palette contributes at least one prime, so no
completed root is originally smooth. In the first construction
write \(a=\alpha\).

Use a large fixed integer digit base parameter \(b\ge2\).
Take \(r_0\) digit coordinates with \(b^{r_0}=H^{u+o(1)}\)
and \(u=4/3-a\). Choose integer \(t\) independently and uniformly
in an interval of length \(\asymp H\) that contains all
\(B-w\) with \(0\le w\le H/100\). Independently choose
\(d_1,\ldots,d_{r_0}\) from integer intervals each of length
\(\asymp H/r_0\), so all digit offsets
\(w(\mathbf e)=\sum d_i e_i\), \(0\le e_i<b\), lie in
\([0,H/100]\). Retain the values \(t+w(\mathbf e)\) in \(B\).
For each fixed choice of directions the expected number of
retained addresses over \(t\) is \(H^{1/3+o(1)}\).

A collision of two unequal addresses fixes one direction
given the others, at probability \(H^{-1+o(1)}\).
Testing the \((2b-1)^{r_0}\) possible nonzero difference
vectors shows that the weighted cost of bad injectivity
events is at most \(H^{u+v-1+o(1)}\) retained addresses in
expectation, where \(v=u\log_b(2b-1)\). Choose \(b\)
large enough that \(v<7/12\); since \(u<7/12\),
this weighted cost is \(o(H^{1/3-o(1)})\).
The total sumset of any retained stock is at most
\((2b-1)^{r_0}\), regardless of possible carries.

## 2. All genuine progressions and the gcd trimming

Every progression \(P_J\) of \(J\le H\) genuine physical addresses
has
\[
                       |B\cap P_J|\le H^{a-1/3+o(1)}J^{1/3}.
                                                               \tag{1}
\]
For the first alphabet apply the true smooth AP cap \(J^\alpha H^{o(1)}\).
That cap follows by removing the common gcd of the starting
value and step, then assigning a smooth positive divisor
between \(J/Y\) and \(J\) of each remaining large root (the
divisor is coprime to the reduced step). For fixed divisor
there are \(O(Y)\) possible reduced partners in the shorter
progression. Roots below \(J\) cost the same ordinary
smooth-count exponent. The needed Rankin bound at
\(\alpha=1-1/K\) is uniform over these positive heights.

For the mixed alphabet, split the actual progression gcd as
\(g=g_sg_b\) on the two disjoint palettes (if it has another
factor the intersection is empty). After dividing, the
two factor heights are \(Q'\asymp H^{\eta+o(1)}/g_s\) and
\(R'\asymp H^{1-\eta+o(1)}/g_b\).
For each actual remaining small-palette factor \(q'\),
the larger-palette partner ranges over a progression of
length \(O(1+J/Q')\), since \(q'\) is a unit at the divided
progression step. Thus the count is at most
\[
       H^{o(1)}(Q')^{1/3}
                    \min((1+J/Q')^\alpha,(R')^\alpha).
\]
For \(J\ge Q'\), dividing by \(J^{1/3}\) peaks at
\(J\asymp Q'R'\) and gives at most
\((R')^{\alpha-1/3}H^{o(1)}\le H^{a-1/3+o(1)}\).
For \(J<Q'\) use the trivial \(H^{\eta/3+o(1)}\) bound,
also sufficient for the large \(K\) chosen. This proves (1).

For any \(k\) affinely independent digit addresses, a
nonzero minor of their augmented vectors \((1,\mathbf e)\)
selects \(k\) variables among \(t,d_i\).
Fix the other variables. Each ordered output tuple is attained
with probability at most \((H^{-1+o(1)})^k\), since it
determines at most one value vector for the pivot variables.
The expected number of independent \(k\)-tuples of retained
addresses in \(P_J\) is therefore at most
\((H^{u-1+o(1)}|B\cap P_J|)^k\le(J^{1/3}H^{o(1)})^k\).
An affine subspace of dimension \(\ell\) has at most \(b^\ell\)
digit addresses, by projection onto pivot coordinates.
If \(M_1\ge H^\epsilon J^{1/3}\) retained addresses hit a
progression, there are at least \((M_1/2)^k\) independent ordered
tuples for large \(H\). Take \(k>12/\epsilon\) and union over
the \(O(H^3)\) physical progressions, intersecting longer
ones with the ambient interval first. This fails with
probability at most \(H^{-5}\). The rare failures cost a
negligible fraction of retained addresses in expectation.
Taking successively smaller fixed \(\epsilon\) along a
sequence supplies the \(H^{o(1)}\) cap.

For distinct digit addresses choose the two pivots \(t,d_i\)
with a differing coordinate. Each fixed output pair has
probability at most \(H^{-2+o(1)}\). In the first alphabet,
the count of \(B\)-pairs whose gcd exceeds \(H^\rho\)
is at most \(H^{2a-\alpha\rho+o(1)}\). Indeed sum over
actual smooth \(g>H^\rho\) dividing both, with at most
\(\Psi(H/g)^2\) pairs and a Rankin tail.
In the mixed alphabet the same count is at most
\[
              H^{2a+\eta(\alpha-1/3)-\alpha\rho+o(1)}.
\]
For this estimate split \(g=g_sg_b\); the bound on each
pair count is \(H^{2a+o(1)}g_s^{-2/3}g_b^{-2\alpha}\).
Sum the large-palette \(g_b\ge H^\rho/g_s\) by Rankin
and \(g_s\le H^{\eta+o(1)}\) by its genuine small-palette
count. Set \(\rho>1/(3\alpha)\) in the first case, or
\(\rho>(1/3+\eta(\alpha-1/3))/\alpha\) in the mixed case.
One can use \(\rho<.6\) in both (taking the mixed \(K\)
sufficiently large). The expected number of bad retained
edges is \(o(H^{1/3-o(1)})\).
Combining the three expected costs with the expected count
gives a selection with good injectivity and AP occupancy,
from which one endpoint per bad gcd edge can be deleted,
leaving \(|A|=H^{1/3+o(1)}\).
Finally exact Cauchy–Schwarz gives
\(E^+(A)\ge |A|^4/|A+A|\ge H^{4/3-v-o(1)}\),
strictly above \(H^{3/4+c}\) for some fixed \(c>0\).

## 3. Genuine energy outside real arcs and reciprocal separation

The real energy lower is not simply a zero-frequency artifact.
For \(Q\le H^{5/12-\epsilon}\), sum nonnegative smooth bumps
on the real arcs of width \(O(1/H)\) about reduced \(a/q\),
\(q\le Q\). The constant Fourier coefficient is
\(O(Q^2/H)\); the coefficients at nonzero integer
\(|h|\le4H\) are \(O(Q\tau(|h|)/H)\) by
\(\sum_{q\le Q}|c_q(h)|\le Q\tau(|h|)\).
Thus their total fourth moment is at most
\(O(E Q^2/H)+H^{3/4-\epsilon+o(1)}=o(E)\), using the
nonnegative four-root coefficient count with total \(|A|^4\).
This is the actual real \(\theta\), not a CRT proxy.

The [ordinary-prime reciprocal dispersion proof](polylog-friable-energy-inverse-prime-dispersion.md)
for squarefree denominators uses \(P^+(D)=H^{o(1)}\) in
the divisor and factorization steps, and otherwise just the
polynomial size bounds. Thus it applies as written to
\(1/x-1/z\) on this stock as well; its primitive denominator
is squarefree and at least \(H/2\).
For each fixed narrowing \(R/p^2\le H^{-\lambda}\),
\(\lambda>0\), the hit fraction for a distinct pair in the
ordinary-prime bank has a fixed positive power saving.
Averaging distinct prime tuples, and summing over the same
actual \(|A|^2\) pairs, gives simultaneous-box injectivity
for almost every sufficiently long fixed tuple.

One can also allow a predeclared subpower-sized menu of
nonzero multipliers of height \(H^{5/3-\epsilon_0}\), for any
fixed \(\epsilon_0>0\), with different choices at the two
endpoints and at each modulus, from that menu.
Trim the roots whose gcd with any menu entry exceeds
\(H^\xi\); the final true AP cap and the divisor bound make
this cost at most \(H^{1/3-\xi/3+o(1)}\) for fixed small \(\xi\).
For \(u,z_0\) in the menu and distinct roots \(x,z\), the
reduced squarefree denominator of \(u/x-z_0/z\) is at least
\[
              \frac{xz}{(x,z)^2 (x,u)(z,z_0)}
                      \ge H^{2-2\rho-2\xi+o(1)}.
\]
Indeed each prime exclusive to an endpoint and not canceled
by that endpoint's multiplier survives. This also forbids
an unequal-root exact proportionality. With \(\rho<.6\)
and small \(\xi\) the denominator is larger than
\(H^{2/3+.01}\), so the squarefree splitting estimates
apply on this degree range. In the conversion to the
ordinary input \(n\) the archimedean center correction is
\(C/(D n^2)=O(H^{-\epsilon_0})\). Enlarge the short interval
by this size and use the same fixed power saving. Summing
over menu choices costs only \(H^{o(1)}\).
These removals do not change any claimed count exponent.

**Scope.** High real fourth moment, the genuine raw AP cap,
a large genuine original-cutoff divisor in every root, and
even a rigorous many-prime inverse separation can all hold
without the desired signed-energy conclusion. The missing
argument must use the **full** original bounded prime support
(or an independent mechanism); the synthetic cutoffs here are
explicitly larger, and we do not assert true four-root
private-mark supply at any polynomial scale.
