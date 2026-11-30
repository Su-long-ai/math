# Off-native phase transfer and an actual auxiliary-grid obstruction

This concerns true all-depth-one hexagons, following the
[weighted phase ceiling](large-q-weighted-phase-ceiling.md)
and the [native rational-arc cut](large-q-true-weighted-rational-arc-cut.md).
It gives a transfer of the **remaining** signed mass to most independently
translated large-prime grids, additional real rational masks, and a genuine
obstruction to a uniform estimate on each auxiliary grid separately.
The necessary many-grid estimate on the remaining high phases is open.

Let \(M\asymp n^2,\ P=n^a,\ Q=n^b,\ b=1/2+\beta\).
Use true, sufficiently light \(p,q,pq\) cells, a fixed cubic
on its one-sign monotone tail, and actual noncritical \(q\)-rows.
Let \({\cal H}\) be the marked exact count, assumed at least
\[
 {\cal H}_*=M^{-\eta} n^{4+\delta}/(P Q^2)
\]
with arbitrarily small \(\eta\) and fixed strict margins.
Work with ordered cyclic \(p\)-row products of three actual pair sums
\(G_j(\alpha)=\sum_v g_j(v)e(v\alpha)\), all weights nonnegative
and bounded by one per actual edge. The raw mass per bank is at most
\[
 W=M^{O(\eta)} n^2/(P^2Q),\qquad
 \sum_v |g_j(v)|^2\ll M^\eta W .
\]
Their scores are genuine nonzero integers and the second bound uses
the exact binary divisor bound. There are \(O(P^4Q)\) label/row
patterns. If needed, start with six disjoint actual role pools and
color the distinct derivative values into three disjoint role sets
independently for each \(q\). Averaging these finite partitions
retains a constant fraction of the positive exact count.
This gives factored real-phase products with all genuinely required
distinctness; any other tuple constraint used only to obtain a
positive exact lower may be dropped before this factorization.
No pointwise bound for a completely general tuple-dependent mask
is asserted. The resulting real-part sum \(\mathcal P\) has
constant coefficient \({\cal H}\) and total raw coefficient mass at most
\[
       C_0=M^{O(\eta)} n^6/(P^2Q^2).
       \tag{1}
\]

## 1. Native cut on genuinely independent translated grids

Let \(r\) range over primes in \([R,2R]\), with \(R\) a fixed
power of \(n\), independent of the labelled \(p,q\);
\(R\asymp n^2\) suffices below. Write
\(A_{r,\theta} F=r^{-1}\sum_{j\bmod r}F(\theta+j/r)\).
For any trigonometric polynomial \(F\) whose frequencies have
polynomial height, its sample minus exact mean is bounded,
uniformly in \(\theta\), by
\[
 \left| A_{r,\theta}F-\widehat F(0)\right|
 \le \sum_{\substack{t\ne0\\r\mid t}}|\widehat F(t)|.
 \tag{2}
\]
Every nonzero \(t\) of polynomial height has \(O(1)\) prime
divisors in this band. Averaging (2) over \(r\) costs only
\(M^\eta/R\) times the nonzero Fourier \(\ell^1\)-mass
(the logarithm in the prime-band cardinality is harmless).
Applied to \(\mathcal P\), the error is \(O(M^\eta C_0/R)\).
In particular the exact lower survives on every translate
of most \(r\)-grids. The bound with \(C_0\) also permits
\(R\gg n^{2-\delta}/P\) with a fixed power margin.

For an actual native denominator \(m=pq^k\) take the union
\(\Omega\) of arcs of radius \(\lambda\) at \(c/m\).
Its center can be translated arbitrarily, even depending on
\(p,q,r\). Use a nonnegative periodic Fejér majorant of
each arc that has Fourier support \(|u|\ll1/\lambda\) and
coefficient bound \(O(\lambda)\), with polynomial \(1/\lambda\).
Sum over the whole grid to majorize the union without any
disjointness requirement. This majorant \(J_m\) has
coefficients bounded by \(O(\lambda m)\) on
\(u\equiv0\bmod m,\ |u|\ll1/\lambda\), zero elsewhere.
In particular \(\|\widehat J_m\|_1=O(1+\lambda m)\).
Now
\[
 A_{r,\theta}(\mathbf 1_\Omega |G_j|^2)
 \ \le\ A_{r,\theta}(J_m |G_j|^2).
\]
Expand the latter as genuine frequencies \(u+v-v'\).
The exact zero condition \(u+v-v'=0\) gives the same
main upper as the continuous native cut: \(|v-v'|\ll1/\lambda\)
and \(v'\equiv v\bmod m\), so the unit derivative in the actual
\(q\)-row and the independent \(p\)-row confine the second endpoint
to one \(m\)-class in a real interval of length
\(R_\lambda=\min(M,\lambda^{-1/3})\), up to fixed constants.
Thus the zero part is at most
\[
   O\!\left(\lambda m\, W\, (M^\eta n/P)
                       (1+R_\lambda/m)\right).
\]
The nonzero alias contributions are bounded in absolute value
independently of all shifts, and their **average over \(r\)**
is \(O(M^\eta W^2(1+\lambda m)/R)\): sum over \(u,v,v'\)
first and apply the nonzero-divisor estimate to \(u+v-v'\).
The support and magnitude bounds for the majorant are
uniform even if its translation depends on \(r\).

Multiply these estimates by \(W\) for the cubic absolute
bank bound and use \(abc\le(a^3+b^3+c^3)/3\) with full
bank caps. Summing row patterns and real \(p,q\) labels
shows that the mean over \(r\) of the uniform-in-shift
sampled absolute contribution of this forbidden region is
\[
 O\left(
     M^\eta n^5\left[\lambda Q^{k-1}
                +\lambda R_\lambda/(PQ)\right]
       +M^\eta C_0(1+\lambda P Q^k)/R
   \right).
 \tag{3}
\]
A bounded number of masks adds the corresponding right sides.
The same proof applies to subpower many ones with fixed
power margins. This is not a uniform bound for every
auxiliary prime. It keeps the **full real arc widths**
allowed by the old continuous estimate, rather than
restricting to exact intersections of rational points.
For example for \(k=2,3,4\) and the widths of that estimate
with fixed margins, \(\lambda P Q^k\ll1\) and (3) is
power-small compared with \({\cal H}_*\) when \(R\asymp n^2\).

There is also an unconditional low-amplitude removal on
these grids. In a row product with one \(|G_j|\le\Lambda\),
its absolute contribution is at most \(\Lambda |G_iG_\ell|\),
bounded by \(\tfrac12\Lambda(|G_i|^2+|G_\ell|^2)\).
Apply (2) to these quadratic bank norms before summing all
patterns. The average (uniform in shift) is at most
\[
             O(M^\eta \Lambda n^2 P^2(1+W/R)).
 \tag{4}
\]
Take \(\Lambda=n^{2+\delta-\xi}/(P^3Q^2)\) with fixed
\(\xi>0\) and sufficiently small \(\eta\).
Equations (2)--(4), Markov, and the signed exact lower imply
that for all but a power-small fraction of the auxiliary primes,
**every real translate** of the \(r\)-grid has surviving signed
mass \(\gg{\cal H}_*\) from the row terms outside these native
packets with all three real bank amplitudes at least \(\Lambda\).
Any one chosen point (e.g. the zero numerator) costs at most
\(C_0/r=o({\cal H}_*)\) and can be omitted. This is a
finite high-phase reduction, not a bound on those amplitudes.

## 2. Arbitrary denominator bands on the real torus

One can also remove broad families of **non-native** grids
by a different real estimate. At a dyadic denominator band
\(\ell\asymp L\) take any set of distinct denominators, with
arcs of radius \(\lambda\), allowing an arbitrary translate
for each \(\ell\) and each \(p,q\); the stated bound is for
the absolute contribution on their entire union. Complete
grids can majorize reduced grids or any subset of their arcs.
For one bank, expand the sum of the Fejér majorants
against \(|G|^2\). Equal true scores give the term
\[
     O(M^\eta \lambda L^2 W).
\]
A nonzero score difference \(v-v'\) contributes only
when \(\ell\mid v-v'\), and its total coefficient
over the band is \(O(M^\eta\lambda L)\).
The compact real Fourier support still gives
\(|v-v'|\ll1/\lambda\). Given \(v\) and the first actual
endpoint \(x'\), the second endpoint is in one \(p q\)-class
from its original real matches, in a real interval of length
\(O_f(R_\lambda)\) by cubic inversion. Thus the off-diagonal
term is at most
\[
 O\!\left(M^\eta\lambda L\,W(n/P)
                               (1+R_\lambda/(PQ))\right).
\]
This uses no arithmetic assumption on \(\ell\) or its
intersection with \(pq\). It is not the native Hensel step.
As before multiply by \(W\), take absolute products and sum
the true labels and rows, to get
\[
 O\!\left(M^\eta\left[
     n^4\lambda L^2/Q+
     n^5\lambda L/(PQ)(1+R_\lambda/(PQ))
                     \right]\right).                  \tag{5}
\]
For example take Dirichlet widths \(\lambda\asymp L_0/(L M^3)\)
for all \(\ell\le L_0\) in dyadic bands. The relative error
of the first term in (5) is at most
\(M^\eta P Q n^{-\delta}L_0^2/M^3\), up to logs.
The second term has relative bound
\[
  O\!\left(M^\eta\left[
    n^{1-\delta}Q L_0/M^3+
    n^{1-\delta} L_0/(P M^2)\right]\right),
\]
using \(R_\lambda\le\lambda^{-1/3}\).
Thus all these potentially translated and overlapping
arcs, including unrelated native grids, are **absolutely**
negligible for \(L_0\le n^{(6-a-b+\delta)/2-\xi}\)
in the small-\(a,\beta,\delta\) critical range.
The same \(R\asymp n^2\) finite transfer is *not* claimed
for these arbitrary wide denominator families: the crude
Fourier \(\ell^1\)-mass of their mask is \(O(L)\), not \(O(1)\).

A stronger **signed** real result is available on the actual
reduced rational arcs with one common translation per
\(p,q\) (including standard unshifted arcs).
Take reduced centers of denominator \(\ell\le L_0\) and
radii \(c L_0/(\ell M^3)\).
These arcs are pairwise disjoint when
\(L_0\le n^{3-\rho}\), fixed \(\rho>0\), by the usual
distance \(1/(\ell\ell')\) between distinct reduced fractions.
Therefore the union indicator is exactly the sum of the
sharp arc indicators: unlike an arbitrary positive majorant,
this is valid for testing a **signed** row product.
Its mean \(\mu\ll L_0^2/M^3\). On a nonzero frequency \(t\),
the Ramanujan sum at denominator \(\ell\) is bounded by
\((\ell,t)\); on each dyadic denominator block
\(\sum_{\ell\asymp L}(\ell,t)\ll L\tau(|t|)\).
Hence every nonzero mask coefficient is
\(O(M^\eta L_0/M^3)\), uniformly in its common translate.
This is the same grid coefficient principle as in the
[earlier eighth-moment transfer](target-scale-rational-grid-transfer.md),
now tested on the actual signed marked products. Their
signed integral on this precise union is
\[
        \mu{\cal H}+O(M^\eta C_0 L_0/M^3)
                  =o({\cal H}_* )+\mu{\cal H},
\]
and their signed mass on the **actual complement** is
\((1-o(1)){\cal H}\). This does not call those arcs all
possible peaks or establish any pointwise minor-arc decay.

## 3. One genuine auxiliary-grid obstruction, with many true labels

For pure cubes, let \(r>3\) be a large prime with \(r\equiv2\bmod3\),
\(n=\lfloor\sqrt r\rfloor\), and \(M=r\). The map \(x\mapsto x^3\bmod r\)
permutes \([1,r]\) as residue representatives. Partition the
scores \(0,\ldots,r-1\) into consecutive full bins \(I\) of
length \(n\), omitting the last incomplete bin. Define the
actual \(n\)-element sets
\[
            A_I=\{x\in[1,r]:x^3\bmod r\in I\}.
\]
For any fixed nonzero true ordinary gap \(h\), there are
only \(O(n)\) pairs across **all** these bins with \(x-y=h\)
and both endpoints in a single bin: the congruence
\((y+h)^3-y^3\bmod r\) belongs to an interval of at most
\(2n\) residues, and for each residue the quadratic in \(y\)
has at most two roots (since \(0<|h|<r\)).
It follows by summing actual \(h\)'s that the average
over the \(\asymp n\) bins of nonzero \(d\)-multiple edges
is \(O(n^2/d)\), for every \(d\le r\).
The analogous average on actual \(q\)-edges with
\(|h|\le r/(\log n)^C\) is \(O(n^2/[q(\log n)^C])\).

Let \(p\asymp P,\ q\asymp Q\) be in the two genuine bands,
with \(a>0,\ b<1,\ a+b<1\). Write \(L_1=\log(2n)\).
Markov over the bins followed by averaging over the
label pairs gives a single bin \(I\) good for \(1-o(1)\)
of all labelled pairs. At any good pair the second cell
moments for \(d=p,q,pq\) are \(O(L_1 n^2/d)\) (including
the diagonal); the nonzero \(q^2\)-contact bank has size
\(O(L_1 n^2/q^2)\); the short ordinary \(q\)-edge count is
\(O(n^2/[q L_1^{C-1}])\).
Discard cells above \(O(L_1^2 n/d)\), costing \(O(n/L_1)\)
actual roots for each of \(d=p,q,pq\), by the second moments.
One can also discard \(x<r/L_1^C\) at cost \(O(n/L_1)\)
by choosing the same good bin using the direct average
number of these roots. These actual deletions are allowed
to depend on \(p,q\); the original \(A_I\) is the same
for all label pairs. They can be implemented with
nonnegative weights on genuine endpoints.

On the retained set (\(n'=n(1-o(1))\)) form the real
\(p\times q\) nonnegative cell population matrix \(U\).
Before removing bad contacts, the raw cyclic pair product
is \(\operatorname{tr}((UU^t)^3)\ge(n'/\sqrt{p q})^6\):
test the largest singular value against the unit constant
vectors. For a fixed \(p\)-row pair the full bank cap
is \(O(L_1^4 n^2/(p^2q))\). A specified nonzero bank of
bad \(q\)-edges of total mass \(Z\) thus costs at most
\(O(p\,(L_1^4 n^2/(p^2q))^2 Z)\) in the raw cycles.
Use \(Z=O(n+L_1 n^2/q^2)\) for the coincident or depth-two
contacts, and \(Z=O(n^2/[q L_1^{C-1}])\) for short contacts.
These are negligible compared with \(n^6/(p^3q^3)\)
for sufficiently large fixed \(C\). Critical derivative rows
or pairwise derivative collisions cost at most \(O(q^2)\)
ordered row triples instead of \(q^3\) (the derivative is
quadratic). Each fixed \(p,q\) cell bank is bounded by
\(O(L_1^4 n^2/(p^2q^2))\); hence these derivative exceptions
are also negligible. Now distinct derivatives imply distinct
\(q\)-rows, and the depth-one contacts have distinct endpoints
within each; all six roots are distinct. Repeated \(p\)-rows,
if removed, cost \(O(L_1^{12} n^6/(p^4q^3))\), likewise
negligible. So the genuine depth-one, derivative-separated
raw cycle count is \(\gg n^6/(p^3q^3)\), with actual ordinary
gaps exceeding \(M/L_1^C\).

At every frequency \(\alpha=j/r\) with
\(1\le j\le c_0 r/n\) and small fixed \(c_0>0\), **all**
six-root phases just selected have real part bounded below
by a positive constant: the signed score modulo \(r\) has
a representative of magnitude at most \(3n\), since all
scores are in the same short bin. Thus the signed real
row sum is large there, not merely its value at the zero
mode. If a factored bank example is wanted, the earlier
role and derivative partitions retain a fixed fraction
of the raw positive count (one can choose the partitions
for that count in this example).

For each fixed \(p,q\), a native grid \(m=pq^k\) with
\((m,r)=1\) and any translate has at most \(1+O(\lambda mr)\)
intersections with the full \(r\)-sample: the \(rm\) CRT
differences \(j/r-c/m\) run over one exact \(1/(rm)\) grid.
The controlled native widths in (3) satisfy
\(\lambda m\ll n^{-1+\delta}/Q\) up to fixed margins.
For \(\delta<1/2\) and fixed \(k=2,3,4\), these masks remove
\(o(n)\) of the coherent auxiliary sample points.
Consequently the **positive part**, and therefore the
absolute size, of the sampled genuine row sum outside the
native packets is at least
\[
        \gg \frac{n^5}{P^2Q^2\,(\log n)^{O(1)}}
\]
after the actual \(p,q\) label sums. This exceeds the forced
scale by a power for \(a+\delta<1\). No claim is made about
its full signed sample after cancellation, or its exact
scalar zero coefficient. The obstruction is at one auxiliary
prime chosen together with the input, not a counterexample to
a many-\(r\) mean. Also the points \(j/r\) lie inside any
classical arc system of §2 reaching \(L_0\ge r\):
this example specifically defeats a **uniform off-native**
finite-grid estimate, not one already excluding classical
rational modes of that size.
