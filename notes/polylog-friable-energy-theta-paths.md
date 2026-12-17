# Counting internal paths of the genuine shared-endpoint receiver

17 December 2026 UTC. **Partial unconditional path-sector bounds.
Not a proof of S01.** This note counts internal vertices of the
literal seven-edge paths from the
[rich-intercept receiver](polylog-friable-energy-intercept-cycles.md).
It keeps the real shared endpoints, the same nonzero physical
time step \(h=CDj\), all the true friable roots and their genuine
time translates, and the original rich intercept gate on the
edges being counted. For an upper only, some of those restrictions
can then be dropped. None of the estimates treats two independently
selected rich rows as a path.

Use the near-critical bin \(v=v_C+v_D\), \(v_i\le3\rho/2+o(1)\),
\(t\le v-2\rho+o(1)\), \(\rho\to1/12,\ \beta\to3/4\) from below.
The required aggregate count of actual original comparisons
is \(\mathcal E T^{-t-o(1)}\), with \(\mathcal E\ge T^\beta\).
Let \(U=T/C,\ V=T/D,\ b_*=\beta-2/3\).

## 1. A seven-color vector, its determinant vector, and what varies

Write a single path
\[
    x_0,z_1,x_1,z_2,x_2,z_3,x_3,z_0 .
\]
Its real signed edge color is always \(b=Cx-Dz\), with \(x\)
on the first shore and \(z\) on the second.
All eight starting cofactors and their actual translates by
\(-Dj\) or \(-Cj\), respectively, belong to the original stocks.
The seven distinct \(b_i\) are rich, nonzero, and units modulo
\(CD\). The physical endpoint intercept is
\(b_\star=b_1-b_2+\cdots-b_6+b_7=Cx_0-Dz_0\);
it need not be an actual receiver edge.
Consecutive edges differ alternately by a genuine \(C\)-multiple
of a first-shore difference, and a \(D\)-multiple of a
second-shore difference. These differences are **nonzero**
in a rainbow path. In particular a fixed ordered \(b_i\)-vector
identifies the two actual labels up to divisor-many choices:
\(C\mid(b_2-b_1)\), \(D\mid(b_3-b_2)\). No label cardinality
is paid again over a single preset global vector.

Two time layers of a fixed color vector are two genuine anchors
on the same actual endpoint line \(Cx_0-Dz_0=b_\star\):
knowing their difference fixes \(j\). A true endpoint cofactor
on that line lies in one AP of step \(D\); the second endpoint
and six interior vertices follow exactly along the path.
Thus the two anchors together cost at most
\(T^{2(1-v)/3+o(1)}\). This pays a preassigned global menu of
color vectors of size \(T^\kappa\) for \(\kappa<b_*+\rho\)
with fixed slack, since \(t\le v-2\rho\) and \(v\le3\rho\).
If only the **six consecutive differences** of the color vector
are prescribed but \(b_\star\) is in a fixed interval of width
\(B=T^w\), use the true mixed-cell estimate on the first
endpoint pair in that real translated strip (polynomial
resolution \(T/B\) below the two heights with fixed margins),
then the same true AP for the second anchor. This changes the
exponent to
\((2-2v+w)/3-\delta(1-w)/3+o(1)\) for some fixed \(\delta>0\).
The order of the two anchors must use real, not modular, differences.

**Determinant colors pay a bigger menu.** At edge \(i=(x,z)\)
the true two-time determinant is
\[
 \Delta_i=x(z-Cj)-(x-Dj)z=-j b_i .
\]
For fixed \((\Delta_1,\ldots,\Delta_7)\), nonzero \(j\)
is a signed divisor of \(\Delta_1\). Enumerate it at
subpower cost, recover all seven real colors, and recover the
labels divisor-many as before. Now the genuine time step is
already fixed. Only **one** endpoint anchor need be counted
on the genuine AP line; the six internal vertices and their
time shifts are determined. Per determinant vector the
global contribution is at most
\[
                    T^{(1-v)/3+o(1)}.                        \tag{1}
\]
For each actual marked endpoint progression the unit AP
bound [beyond the square-root barrier and below it](polylog-friable-energy-mixed-cell-ap.md#2-a-single-prescribed-address-beyond-the-square-root-barrier)
also gives a fixed small saving: apply it to \(x_0\in S(U)\)
in its \(D\)-unit class on a true height dyad, where \(D\)
lies in the fixed polynomial range below \(U^{1/2}\).
Roots below \(T^{.5}\) are negligible here by the elementary
AP count, and dyads above that threshold have fixed margins.
The ordinary estimate (1) already pays every preassigned
determinant vector menu of size
\(T^{\beta-1/3-\epsilon}\); the limiting threshold is
\(5/12\). A successful witness count charges only the
edges actually in that encoded path (at most seven).
It does not pay other branches of a larger theta
unless they are also encoded or otherwise priced.

If instead just the **six successive determinant increments**
are prescribed, any one nonzero increment gives the
divisor-many actual \(j\)'s. Their quotients by \(-j\)
give the two shores' actual spatial offsets and recover
\(C,D\) divisor-many, exactly as for the color increments.
Now \(b_\star\) may vary, but the second time layer is
fixed by the genuine \(h\). For each such profile it takes
only the first endpoint pair, at most \(T^{(2-v)/3+o(1)}\),
to determine all internal vertices. This pays a global menu
of size \(T^{b_*-\epsilon}\) even with no bound on
\(b_\star\). A base determinant window can further restrict
the first endpoint strip: if \(\Delta_1\) is in a prescribed
AP of step \(p\) over a \(J\)-interval, then \(b_\star\)
is in one real interval of width \(O(pJ/|j|)\) and, if
consistent, one residue modulo \(p/(p,j)\), because
\(\Delta_1=-j b_1\) and \(b_\star-b_1\) is fixed.
This is a genuine short-progression input, not a new free
label-dependent menu.

## 2. Cross-path endpoint cancellation with six true thin fibers

For two internally disjoint paths sharing both endpoints and
the same real \(h\), prescribe only the **difference of their
two ordered determinant vectors**, not either vector itself.
All components of this difference are nonzero when the
fourteen true colors are distinct. It first recovers \(j\)
up to divisors, and then the actual differences of the
two color vectors \(a_i=(\Delta_i^{(2)}-\Delta_i^{(1)})/(-j)\).
At the shared left endpoint \(a_1=-D(z_1^{(2)}-z_1^{(1)})\);
at the shared right endpoint
\(a_7=C(x_3^{(2)}-x_3^{(1)})\). Thus \(C,D\) are
again recovered up to divisor-many choices. Starting
with zero displacement of the left endpoint, the
seven \(a_i\)'s successively give the six actual
corresponding-interior displacements. The last one
has to be consistent with zero displacement of the right
endpoint. These are conditions on genuine integers, not
two independent replacements by modular addresses.

Let the first shore's three displacements be \(p_i\)
and the second shore's three \(q_i\), all nonzero by
the internal disjointness. Put
\[
 \mathcal P_H(g,\ell)=
 \#\{u:u,u-g,u+\ell,u+\ell-g\in S(H)\}.
\]
For this fixed difference vector the true path-pair
cost is bounded, up to subpower functions, by
\[
 N_X(h)N_Y(h)\ \prod_{i=1}^3
                \mathcal P_U(Dj,p_i)\mathcal P_V(Cj,q_i).     \tag{2}
\]
In counting, choose the two actual endpoint roots in
their actual time rows. For each internal vertex of the
first path, the other path and the other time layer
require precisely the displayed four real roots.
Ignore only the remaining rich-edge inequalities for
an upper. All vertices of the second path are then
determined. The bound can be maximized over the
divisor-many possible \(j,C,D\).

In particular suppose the six full-stock shifted fibers
\(r_{S(U)}(p_i),r_{S(V)}(q_i)\) have prescribed thin thresholds
\(T^{\mu_i}\), so each corresponding parallelogram
factor in (2) is at most that threshold. The genuine
nonzero gap bound on both endpoint rows gives cost
\(T^{(2-v)(1/3-\epsilon_0)+\sum_i\mu_i+o(1)}\).
A common preset menu of difference vectors of size
\(T^\kappa\) is paid whenever
\[
           \kappa+\sum_i\mu_i < b_*+(2-v)\epsilon_0           \tag{3}
\]
with strict slack. Even a single thin difference vector
can have all fourteen colors long, since only between-path
shifts enter (2). This is a same-endpoint two-path upper,
not an upper obtained from two independent instances of
the previous single-shape lemma. The actual path copies
do not have to satisfy (3), and their time translations
alone are not the requisite thin shifts.

## 3. Bidirectional internal CRT and true prime depletion

Here endpoints and the actual \(h\) are held fixed. For edge
\(i\), assume its true rich color \(b_i\) is required to
satisfy one specified congruence modulo \(Q_i\).
When one endpoint is already known, a candidate next
cofactor \(n\) on shore \(i\) solves a genuine linear
congruence with coefficient \(C\) or \(D\). It is either
incompatible or defines exactly one residue modulo
\(Q_i/(Q_i,\text{coefficient})\). Choose a meeting vertex
and eliminate from both fixed endpoints inward.
Every other internal vertex receives one edge congruence;
the meeting vertex receives **both** adjacent ones.
The latter uses the lcm of the true effective moduli, not
their product unless they really are coprime. If we also
require the actual smooth factors
\(d_i\mid n,\ e_i\mid(n-h_{\rm cof})\), or preserve that
vertex's prescribed shore modulus, include these genuine
constraints in the same lcm \(L_i\). Then the entire
fixed-endpoint internal count is at most
\[
                T^{o(1)}\prod_{i=1}^6
                   \min\{T^{\theta_i},(1+H_i/L_i)^{1/3}\}.   \tag{4}
\]
Here \(H_i=U\) or \(V\) and \(\theta_i=(1/3-\epsilon_0)\log_T H_i\)
is the actual nonzero time-row cap. Choose the best
permitted meeting vertex. When imposing \(d_i\), one can
divide the real root by it and see the same AP estimate
with height \(H_i/d_i\) and step \(L_i/d_i\).
Inconsistent classes contribute zero; there is no
separate residue probability for a shared endpoint.

There are actual applications where the modulus menu
cost in (4) is only subpower. Given a first exposed path
with colors \(B_i\), witness \(Q_i\mid(B_i,b_i)\);
or with two already exposed paths of distinct corresponding
colors witness \(Q_i\mid B_i^{(1)}-B_i^{(2)}\) and
\(b_i\equiv B_i^{(1)}\pmod {Q_i}\).
In each case the literal nonzero reference integer has
divisor-many such \(Q_i\), including ordinary ones.
The first variant's \(Q_i\) are \(CD\)-units automatically.
The second may not be, so use the coefficient reduction
above. Root factors supported on the fixed set of primes
of the exposed real roots also have a subpower menu.
If the two true time factors \(d_i,e_i\) are chosen off
the prime support of \(h_{\rm cof}\), their coprimality is
literal since \((d_i,e_i)\mid h_{\rm cof}\).
For example when six effective edge moduli are at least
\(T^{.76}\) and the seventh also obeys that lower bound,
at \(H_i\le T^{.875+o(1)}\) the six-root cost is
\(\le T^{.23+o(1)}\). If the two meeting moduli are
additionally coprime it becomes \(T^{.191667+o(1)}\).
These are actual overlap-conditioned **internal** counts;
an arbitrary theta is not known to have that many
same-endpoint alternatives or these large congruences.

Two useful paid prefix constraints need no congruence
probabilities. Let \(P\) contain the prime support of all
already exposed roots at both time levels, the labels,
and the genuine shift. For a fixed number of exposed
roots, its cardinality is \(O(\log T/\log\log T)\);
positive integers up to \(T^{O(1)}\) supported on it have
subpower cardinality by Rankin at \(1/\log\log T\).
If the new-part product on either time root is at most
\(T^\gamma\), an internal step has at most
\(T^{\gamma/3+o(1)}\) possible true candidates. Enlarge \(P\)
by all primes up to \((\log T)^{1+\delta_1}\) to require
genuinely larger fresh primes instead; for a root of
height \(T^u\) the bound is then
\[
        T^{\gamma/3+(u-\gamma)\delta_1/(1+\delta_1)+o(1)}.
\]
This is Rankin on the smaller prime part followed by the
real smooth complement count. For \(u\le .90+o(1)\),
\(\gamma=.09\), \(\delta_1=.01\), the exponent is below
\(.0381\), smaller than an actual kept free-step degree
\(T^{.041}\). The two time roots share no prime outside
the true displacement's support, so a fresh prime
really does distinguish one time level. For a whole
anchored internal path, if the **union** of new primes
on its twelve time roots has squarefree product
\(\le T^\Gamma\), choose this genuine smooth product at
cost \(T^{\Gamma/3+o(1)}\). Once chosen, all twelve
squarefree root masks among the known plus these primes
have only subpower many choices. This is an internal
count, not a claim that the union product is small.

These constraints give genuine losses against the
unconditioned step budget, e.g. by sampling a uniform
neighbor at each step of an already verified core.
They cannot be promoted to a compare-and-discard in
the **same-endpoint** moment just by conditioning that
random walk to reach the other endpoint. Even true
triangular fresh prime factors do not forbid the
multiplicative identity of a theta: the ratios
\(x/(x-Dj)\) and \(z/(z-Cj)\) telescope along each path
after taking alternating edge quotients. An internal
prime cancels in the telescope rather than giving a
new nontrivial relation on the individual time ratios.

## 4. A strict bound on factor conflicts in the same-endpoint moment

Here we do count two glued seven-step paths, not two
independent open paths. Take the **actual** fixed-\(h\)
cell graph, or an actual subgraph, with real symmetric
adjacency matrix \(A\), \(N\) vertices, maximum degree
\(\Delta\) and average degree \(d\). Put
\(W=\operatorname{tr}(A^{14})\).
A homomorphic fourteen-walk counts an ordered pair of
seven-step walks with the same actual endpoints,
reversing the second. We count all walks for the upper;
a repeated vertex or repeated color can later be declared
a conflict. Let a symmetric forbidden vertex relation
\(F\) have row degree \(\le S\).
For any two distinct positions at cyclic distance
\(2\le\ell\le12\), the number of closed walks with
this conflict is exactly
\[
 \sum_{u,w}F(u,w)(A^\ell)_{uw}(A^{14-\ell})_{uw}
       \ \ll\ S\Delta^{7/6} N^{1/6} W^{5/6}.               \tag{5}
\]
For even \(\ell\), use Cauchy for the two centered
even powers. For odd \(\ell\), split \(\ell\) into its
two nearest half-integers and use the reversed split
on \(14-\ell\); the two even diagonal moments at each
endpoint still have exponents adding to fourteen and
both at least two. Each diagonal product is at most
\(\Delta^{7/6}(A^{14}_{uu})^{5/6}\):
interpolate the even spectral moments between \(2\)
and \(14\) on the positive spectral measure at \(u\).
Schur on \(F\) applied to the square roots of these
diagonal products and Hölder prove (5).
Adjacent positions, if needed, give instead
\(S N^{1/14}W^{13/14}\) by taking the trace with
\(A\circ F\) and bounding its operator norm by \(S\).

For a literal arithmetic application put, on each shore,
\(P(u)=\operatorname{rad}(u(u-h_{\rm cof}))\).
Declare two distinct vertices conflicting if their genuine
two-time prime support gcd is at least
\(H_{\max}/T^\varepsilon\), with \(H_{\max}=\max(U,V)\).
For fixed \(u\), every witnessed \(q\) is a divisor of
\(P(u)\). Allocate its squarefree prime factors to
\(w\) or \(w-h_{\rm cof}\) on the actual shore of the
other vertex \(w\); there are subpower choices, and
each consistent allocation fixes one real residue
modulo \(q\). Hence \(S\ll T^{\varepsilon/3+o(1)}\)
by the actual AP cap. This counts a genuine overlap
between any two chosen vertices of the walk, including
vertices on different internal paths. It is not an
assumption of independence of two exposures.

There is also a true edge-color counterpart. For two
edges with real colors \(b_e,b_f\), define the conflict
\((|b_e|,|b_f|)\ge H_{\max}/T^\varepsilon\).
Fix \(e\) and one endpoint of \(f\). The real \(b_e\)
is a nonzero \(CD\)-unit; its actual witnessed divisors
are divisor-many and one such \(q\) fixes the other
cofactor in one residue modulo \(q\). Thus at most the
same \(S=T^{\varepsilon/3+o(1)}\) of the neighbors at
any fixed endpoint are conflicting.
[Janzer's Lemma 2.1](https://arxiv.org/pdf/2006.01062#page=5)
bounds the number of such closed walks by
\(O(S^{1/2}\Delta^{1/2}N^{1/14}W^{13/14})\).
This invocation is the conflicting-walk **count**,
not the rainbow existence theorem. Equality of colors
is also an eligible conflict with local cost one
because the integer edge coloring is proper.

These counts are effective in an actual almost regular
cell with \(d\gg N^{1/7}T^\zeta,\ \Delta\ll d\).
Since \(W\ge d^{14}\), the nonadjacent vertex ratio
in (5) is \(\ll T^{\varepsilon/3-7\zeta/6+o(1)}\);
the color ratio is \(\ll T^{(\varepsilon/3-\zeta)/2+o(1)}\).
All positions are a fixed finite list. Repeated vertices
and exact equal colors can be included as local-cost-one
conflicts. The **almost regular** qualification matters:
one must not read these fractions as bounds in an
unregularized arbitrary sparse root graph.

For a direct upper consequence on the original positive
comparison set, suppose a subgraph in a fixed actual cell
has no conflict-free pair of seven-step paths with the
same endpoints. If it had
\(\gg T^\zeta N^{1+1/7}\) edges, the
[Jiang–Seiver regularization, as stated in Janzer Lemma 3.3](https://arxiv.org/pdf/2006.01062#page=9)
would give an actual subgraph with almost constant degrees
and \(d\gg T^\zeta N'^{1/7}\), where \(N'\) is that
subgraph's order. Choose \(\varepsilon/3<\zeta\):
the strict count above contradicts the forbidden pair.
The same argument works for a fixed number of internally
disjoint paths, by choosing an endpoint pair with the
power-small fraction of bad ordered pairs and sampling
a fixed number of walks there. In either case summing
the resulting \(T^\zeta N^{1+1/7}\) cap over the real
time, residue, and time-conflict cells still pays with a
fixed margin, using the positive room proved in
[the preceding note](polylog-friable-energy-intercept-cycles.md#2-a-strict-upper-for-receiver-pieces-without-genuine-rainbow-cycles).
The implication is a uniform upper for the portion
without a clean witness, as well as actual counts in
regularized cells. It does not bound the remaining
low-interference paths themselves.

## What is still missing

The endpoint ties give real divisibility recovery, an
actual endpoint-line reduction, and powers in specified
internal profile, thin-shift, and factor-overlap sectors.
They do not force a small determinant profile menu,
thin relative shifts, or a large-prime overlap in a
general long low-interference path. The full upper on
the remaining path-bearing positive mass is still open.
The [finite replay](../experiments/polylog_friable_theta_paths.mjs)
checks the three profile recoveries, bidirectional CRT
and the finite path-conflict count. It is not an
asymptotic test.
