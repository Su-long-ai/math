# Carry-free true grids from two rich prime-square contact directions

**An actual-root structural extraction in the common-depth-two branch.**
It gives integer potentials on almost all edges of one true two-prime
intersection, and a dense-in-degree bounded-radius subgraph.
This is not a claim that the original cubic six-root score equalities
carry the second prime-square matching.

Work at \(M\asymp n^2\), \(P=n^a,Q=n^b\), \(b=1/2+\beta\),
\(\beta>0\). The
[deep-cell incidence inequality](depth-two-hexagon-mixed-cell-incidence.md#2-the-same-roots-must-be-rich-at-many-different-prime-squares)
for the common-depth-two large-\(q\) branch gives
\[
 \sum_{q\asymp Q}N_q(K)^2 N_q(k)
       \gg M^{-\eta} T/(nP Q^2),
 \quad N_q(K)=|\{x\in A: |A\cap [x]_{q^2}|>K\}|.
\]
Here \(T\ge n^{5+\delta}\); the separate true light/heavy cuts allow
\(K=n^\kappa\) with \(2\kappa<2+\delta-a-3b\), \(k\le K\).
Set \(\varepsilon=\delta-a-2\beta>0\), and take all small losses
with fixed margin. We use \(N_q(k)\le n\), *not* an assumption
that all three contacts in every surviving hexagon are already
in the heavier \(K\)-cells.

## 1. A power-dense pair, even from a short prime band

Dyadically keep \(R\) genuine \(q\)'s with \(N_q(K)\asymp N\)
and \(R N^2\ge n^{2+\varepsilon-o(1)}\). Thus
\(R N\ge n^{1+\varepsilon-o(1)}\) and \(R\ll Q\).
Partition their prime band into \(B\asymp n^\lambda\) intervals,
where \(0<\lambda<\varepsilon\) with slack. Some interval has
\(R'\ge R/B\) such primes and \(R'N\gg n\) by a power.
Cauchy over the real root incidence functions of this interval
now gives two distinct \(q,s\) with
\[
 |U_q(K)\cap U_s(K)|\gg N^2/n,
 \qquad |q-s|\ll Q/n^\lambda ,
 \quad U_q(K)=\{x:|A\cap[x]_{q^2}|>K\}.
\]
Indeed the sum over ordered intersections, including the diagonal,
is at least a constant times \((R'N)^2/n\); diagonal weight is
only \(O(R'N)\) and can be subtracted. This selects two **true**
primes from the same input, not auxiliary independent primes.

Take the bipartite graph whose left and right vertices are the
\(q^2\)- and \(s^2\)-cells in the actual intersection, with one
edge per actual root. It is simple because \(q^2s^2>M\).
There are \(O(N/K)\) nonempty vertices in each part, as the cells
are heavy in the respective original \(U_q(K),U_s(K)\).
Thus its number of edges is \(\gg N^2/n\), and its average degree is
\[
 \gg NK/n\ \ge n^{\kappa+(\varepsilon-b)/2-o(1)}.
\]
Because \(2\kappa\) can approach \(2+\delta-a-3b\) from below,
the exponent can approach \(\delta-a-3\beta\) from below.
This is a fixed power for suitably small \(a,\beta\).
It does not imply a positive fixed density in the full
rectangle of possible cell pairs.

## 2. Actual potentials after a small edge deletion

Here is a graph lemma on **any** \(q^2\times s^2\) intersection
in \([1,M]\) with \(q^2s^2>M\). Given \(0<\omega\le1\), take
\[
                 R_0=C\omega^{-1}\log(2n)
\]
large enough, and suppose \(q^2s^2>(2R_0+2)M\).
One can partition the cell vertices into actual connected
clusters of radius at most \(R_0\) and keep at least
\(1/(1+\omega)\) of the actual edges inside them.

To prove this choose a vertex of the remaining graph with an
incident edge, and use its nested BFS balls. At radius one the
ball has at least one internal edge. If at radius \(r\) the
edge boundary has more than \(\omega\) times the internal
edges, then the radius \(r+1\) ball has at least \(1+\omega\)
times as many internal edges: every boundary edge becomes
internal. At radius \(R_0\) this growth is impossible since the
whole graph has at most \(n\) edges. Remove a ball with small
boundary, keep its internal edges, and iterate on the remaining
graph. Sum the boundaries to charge at most \(\omega\) times
the kept weight over the partition. Only the simple unweighted count is needed here.

In each kept cluster choose an actual BFS tree. Assign vertex
potentials \(U_i,V_j\) with \(U_i+V_j=x_{ij}\) on each tree edge,
starting with \(U_{i_0}=0\) at a left vertex, or shifting a tree
assignment by a common constant and its negative if the center is
on the right. Each remaining actual edge closes a fundamental
cycle of length at most \(2R_0+2\). Its signed alternating sum
of actual roots is divisible by \(q^2s^2\), and its absolute
size is smaller, so it is **exactly zero**. Thus every edge,
not merely those in a forest or in some previously chosen
cycle, satisfies the same potential equation.

In a connected cluster two left potentials meeting the same
right vertex differ by a multiple of \(s^2\); two right potentials
meeting the same left vertex differ by a multiple of \(q^2\).
Propagating along the actual graph gives
\[
       x_{ij}=t+s^2 u_i+q^2 v_j,\qquad
       |u_i|\ll R_0 M/s^2,\quad |v_j|\ll R_0 M/q^2 .
\]
These are actual integer coordinates of the retained roots, with
widths coming from their tree paths. Vertices within one side
have distinct digits: identical potentials would produce the
same native row residue modulo the other pitch along their
incident edges. Properness on the occupied grid also follows
from the simple cell pair uniqueness. With
\(\omega=n^{-\zeta}\), \(0<\zeta<4\beta\), the product
condition holds in the present critical regime, so this retains
all but a power-small fraction of the true intersection roots.

Independently one can keep a **bounded radius** subgraph of
power degree when §1 gives average degree \(D\ge n^\xi\).
Delete low-degree vertices to obtain a core of minimum degree
at least \(D/2\). In its ball sequence some radius
\(r=O_\xi(1)\) has \(|B_{r+1}|\le\sqrt{D/2}|B_r|\), since
each growth step otherwise multiplies by a fixed power.
All edges from \(B_r\) stay inside \(B_{r+1}\), so that actual
induced ball has average degree \(\gg\sqrt D\) and
\(\gg D^{3/2}\) edges. Its fundamental cycles also have zero
ordinary sum. This keeps bounded potential heights as above
with \(R_0=O_\xi(1)\), but unlike the edge-near-total partition
it only asserts the subgraph size just given.

The nearby primes give the alternate exact presentation
\[
 x_{ij}=t+q^2(u_i+v_j)+(s^2-q^2)u_i,\qquad
       |s^2-q^2|\ll Q^2/n^\lambda.
\]
For each supplied \(u_i+v_j\) its residual coordinate is in
a height interval \(O(R_0 M/n^\lambda)\). This is a real
small-pitch identity (take \(\zeta<\lambda\) if using the
edge-near-total version), not a bound on the number of occupied
sum coordinates or a claim that these intervals are disjoint.

## 3. How an actual second squared matching would finish this sector

If an original actual six-root equality of this branch acquired
**any** second perfect matching between its three positive and
three negative roots modulo a distinct prime square \(s^2\asymp Q^2\),
its whole ordinary defect would be zero: it is already a multiple
of \(q^2\), and the product \(q^2s^2>3M\).
Those real six-tuples are absolutely \(O(M^\eta n^3)\):
choose the three positive actual roots, then the three negative
have prescribed ordinary and cubic sums, hence divisor-many choices
by the nonzero three-pair-sum product. All actual \(p,q,s\) labels
are divisor-attached to their true nonzero match gaps, and
there are only boundedly many matchings. This meets the required
six-root scale with strict margin. It also bounds any real
score-zero six-cycle of the \(q^2,s^2\) intersection graph.

On a true potential grid, the normalized cubic defect along a
longer **balanced** cycle, with alternating edge signs \(\sigma\),
has the exact mixed tensor form
\[
 \frac{\sum \sigma f(x_{ij})}{3q^2s^2}
   =2t \sum\sigma u_i v_j
       +s^2 \sum\sigma u_i^2v_j+q^2\sum\sigma u_i v_j^2 .
\]
All unmixed terms cancel at the actual cell vertices, including
the normalized linear term. This is a useful exact arithmetic
input, but just one scalar equation; closeness of \(q,s\) does
not specify these three mixed tensor labels. The weighted
deep-cell incidence does **not** put all six roots of an
original \(p,q^2\) hexagon in one such graph or force the \(s^2\)
matching. Merely belonging to an actual partial potential
grid, with no matched \(s^2\)-roles in that tuple, is weaker.
Thus the \(\asymp n^3\) upper here is conditional on actual
second matching, not an upper on the remaining deep sector.


[Exact regression](../experiments/deep_prime_square_grid_checks.py)
checks real residue-grid reconstruction from a BFS tree, the
nonzero ordinary-balanced cubic rectangle, and the mixed tensor
formula on a longer occupied cycle. It tests integer identities,
not the probabilistic lower or the weighted scalar moment.
