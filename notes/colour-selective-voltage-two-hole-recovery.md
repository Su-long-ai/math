# Remove the final two-hole length choice by a colour-selective voltage

On the genuine pure-cube pinned length graphs, one can replace the
\(A\)-square voltage by a **colour-selective \(B\)-square voltage**.
The modulus product is unchanged. There are simple true cycles
alternating two colours on their \(A\) vertices, with full
quantitative projected-cycle lower bounds after averaging independent
local matchings. For such cycles the two omitted nonadjacent
\(A\)-turns of opposite colours can be recovered with only
\(M^\eta\) choices; neither a free center nor a free length remains.
This is a different marked cycle family, not an upper bound for
every earlier three-voltage cycle or a full residual estimate.

Use the scale and notation of the
[actual pinned graph](pinned-length-graph-true-voltage-cycles.md).
For each fixed actual index \(I=(p,q,z_A,z_B,i)\), the two
vertex sides are signed true \(q^2\)-lengths, with the common
\(p\)-row \(i\) and pinned true \(z\)'s. Its fixed shift is
\(D=z_B^3-z_A^3\ne0\), with \(v_q(D)\in\{2,3\}\).
As in that note, a given edge-length pair has divisor-thin
actual lifts by the nonzero binary norm. Select a single
actual record per simple edge with arbitrarily small power
loss. Write \(E_I\) for the retained edges,
\(V_*=O(1+M/(P Q^2))\) for a vertex bound and \(d=E_I/V_*\).
The heavy graphs jointly carry \(\gg M^{-\eta}\mathcal H\)
edges and satisfy \(d\ge n^{\delta-2a-o(1)}\) in the critical
range. All roots in the chosen records remain actual.

## 1. Mixing the two A colours without a projected loss

As in the pinned graph argument, split high-degree vertices
into clones, assigning each edge to one clone at each end.
The result has at most \(C V_*\) vertices, maximum degree
\(C d\), and exactly the same edges. Iteratively discard
vertices of degree below \(c d\) for sufficiently small
fixed \(c>0\); this removes fewer than half the edges and
gives minimum degree \(c d\). Original simplicity ensures
any given vertex has at most one incidence with any specified
underlying opposite length.

Dye the **underlying \(A\) lengths** independently red or
blue, so all clones of a length have the same dye.
At every surviving \(B\) clone the neighbours have distinct
underlying lengths. Chernoff and the polynomial vertex bound
therefore allow one fixed dye with \(\asymp d\) neighbours
of each colour at each \(B\) clone.

At each \(B\) clone independently take a uniformly random
matching of \(\lfloor c' d\rfloor\) red and blue incidences,
where \(c'>0\) is small and fixed. An admissible red–blue
pair at one clone is matched with probability \(\asymp 1/d\):
if there are \(r,b\) neighbours of the two colours, and
the matching size is \(s\), the probability is \(s/(rb)\).
Replace a matched original two-step path
\(A_{\rm red}\to B\to A_{\rm blue}\) by an effective edge,
retaining both genuine original edges and its actual middle
\(B\) length. A single original edge is used in at most one
such matched two-step path.

The expected simple effective support has \(\gg E_I\) edges.
For each pair of \(A\) clones there are \(O(d)\) common
\(B\) clones, each independent and of probability \(O(1/d)\).
If their sum of probabilities is \(\mu\ll1\), the probability
of at least one match is \(1-\prod(1-p_j)\ge1-e^{-\mu}\gg\mu\).
Sum over pairs; the total of the means is the total matching
size, which is \(\gg E_I\) by degree comparability.
Delete paths whose two actual cubic scores \(X\) agree.
At the fixed nonzero shift \(D\), an exact \(X\) has
\(M^\eta\) edge records by its two nonzero binary scores
\(X\) and \(X-D\). There are at most \(O(dM^\eta)\) bad
candidate pairs per \(B\) clone, so their expected deletion
is \(O(V_* M^\eta)=o(E_I)\).

At a fixed \(A\) clone, the number of its effective
neighbours projecting onto any one prescribed original
\(A\) length is \(O(\log n)\) with high probability,
simultaneously over all choices. Indeed there are at most
\(O(d)\) incident \(B\) clones, each has at most one
eligible neighbour of that underlying length by base
simplicity, and their matching tests are independent with
probability \(O(1/d)\). Chernoff and a polynomial union
bound apply. The effective graph has at most \(O(E_I)\)
edges on every outcome. It follows that with a fixed
positive probability the simple effective support has
\(\gg E_I\) edges and all these local caps hold. To make
the effective graph simple, keep one matched path per
pair of \(A\) clones. Its degree is at most \(C d\),
and its average degree is \(\gg d\) on the good outcomes.

## 2. A selective lift with the same three-modulus cost

Let \(X=u_A^3-v_A^3\), \(Y=u_B^3-v_B^3=X-D\), and
\(Y_2=u_B^2-v_B^2\) on each genuine original edge.
All \(X\)'s, and separately all \(Y_2\)'s, have fixed
residue representatives \(X_0,Y_{20}\bmod p q^2\) in
the pinned graph. Define its integer voltage vector
\[
 \nu(e)=\left(\frac{X-X_0}{p q^2},
              \frac{Y_2-Y_{20}}{p q^2},
              {\bf 1}_{A(e)\ {\rm red}}\,
                        \frac{Y_2-Y_{20}}{p q^2}\right).
\]
On an oriented effective red-to-blue edge use the voltage
\(\nu(e_{\rm red})-\nu(e_{\rm blue})\).
Take \(m\ge10\) even and fixed, sufficiently large in terms
of the positive degree exponent, and lift the effective
graph over the product group of sizes
\[
 \mathsf R=R_3R_2^2,\qquad
 R_3\asymp_m 1+M^3/(P Q^2),\qquad
 R_2\asymp_m 1+M^2/(P Q^2).
\]
Choose constants so each modulus exceeds \(m\) times
the actual effective voltage size. The lift joins one
copy to exactly one copy across any effective edge, as
usual, and it has \(O(V_*\mathsf R)\) vertices.

Use the vertex and edge conflict bounds of
[Janzer, Lemmas 2.1–2.2](https://arxiv.org/pdf/2006.01062).
The vertex conflict of equal underlying \(A\) length
has local cap \(O(\log n)\). The edge conflict of equal
underlying middle \(B\) length has local cap one:
at an \(A\) clone there is only one base edge to that
underlying \(B\) length, used in at most one matching.
The edge conflict that two effective edges have any
original \(X\) score in common has local cap \(M^\eta\)
by the actual score fibre; same-score edges within a
single path were already deleted. These caps pass to
the lift, since a base effective edge gives just one
incident lifted edge at any one lift vertex. The lift
has degree maximum \(O(d)\) and trace lower
\(\operatorname{hom}(C_m)\gg_m d^m\). Thus the bad
proportion is
\[
 O_m\!\left((V_*\mathsf R)^{1/m}
                       (M^\eta/d)^{1/2}\right)=o(1)
\]
with \(m\) sufficiently large and divisor losses small.
Good effective cycles have distinct underlying \(A\)
lengths, distinct underlying middle \(B\) lengths,
and all \(2m\) actual original-edge scores distinct.

The usual translation multiplicity in the voltage group
is exactly \(\mathsf R\) per projected effective cycle.
Thus on each good matching outcome there are
\(\gg_m d^m/\mathsf R\) projected effective \(m\)-cycles.
**One must also undo the matching selection** to get the
original-scale count. Fix any ordered expanded original
cycle that this procedure could produce. Since its \(m\)
middle \(B\) lengths are distinct, all its prescribed
two-step pairings occur independently, each with probability
\(O(1/d)\). Its probability of being produced is at
most \((C/d)^m\), even before simple-support deduplication.
All clone assignments associated with its actual edges
are fixed. Averaging the projected count over the random
matchings and using the fixed positive probability of
the good outcomes gives at least
\[
                         \gg_m d^{2m}/\mathsf R
\]
distinct ordered original expanded cycles at the fixed
graph index. Thus the effective graph does **not** lose
a power \(d^m\) in the true original count.

The expanded cycle has \(m\) actual \(A\) turns and \(m\)
actual \(B\) turns, with the \(A\) colours alternating
around it. By the sizes of the moduli its three alternating
voltage balances hold in the integers. Offsets cancel
within each \(A\) turn, including the selective offset
because the two edges of that turn have the same colour.
The actual constraints are therefore: the common cubic
balance (the exact \(D\) cancels), the full \(B\)-square
balance, and the \(B\)-square balance contributed by just
the red \(A\) turns. Equivalently the two \(A\)-colour
classes have separate \(B\)-square balances. No \(A\)-square
balance is needed or asserted in this new family.

Across the retained graph indices, the same Hölder count
as for ordinary original cycles gives the explicit lower
\[
 \gg M^{-\eta}
 \frac{\mathcal H^{2m}}
       {(n^2P^2)^{2m-1} V_*^{2m}\mathsf R}
 \gg M^{-\eta}
 \frac{T^{2m}}
       {n^{6m-2} P^{4m-2} M^{2m}\mathsf R}.                \tag{1}
\]
The \(m\)-threshold for the effective lift is higher than
for the direct original lift, but \(m\) is allowed to be
any sufficiently large fixed even integer.

## 3. Two opposite-colour holes with no free height choice

Supply \(m-2\) genuine ordered \(A\)-turns, omitting one
red and one nonadjacent blue turn. The unspecified positions,
starting colour and any donor choice below cost only a
constant for fixed \(m\). From a full adjacent supplied
pair, recover a complete \(B\)-turn by its nonzero exact
score difference, hence \(D\), the pinned actual \(z\)-pair,
and \(p,q,i\). At each missed boundary \(B\) vertex its
known opposite actual score has divisor-many genuine chord
lifts and thus pins its length, as in
[the original two-hole argument](two-missing-turns-from-both-column-moments.md).
There are four unknown boundary \(B\) centers remaining.

By the two separate colour-square balances, each of the
two omitted \(A\) turns has its **individual** exact
square linear equation in its two unknown \(B\) centers.
For one hole write this as \(a s_1+b s_2=C\), with
\(a,b\ne0\) the actual signed \(B\) length weights.
Distinct underlying \(B\) lengths give \(a+b\ne0\).
The exact quadratic identity is
\[
 a s_1^2+b s_2^2=\frac{C^2}{a+b}
                     +\frac{ab}{a+b}(s_1-s_2)^2.
\]
Hence the common cubic balance of the two holes, after
subtracting known contributions and the \(h^3\) terms,
is a known binary norm in the two center differences,
with both coefficients nonzero. If its right side is
nonzero, the uniform binary norm bound applies,
including if the form is indefinite or split. The two
individual linear equations then pin all four centers.

The zero-norm issue can be bypassed using the freedom to
choose holes, not by counting points on an unbounded
homogeneous line as divisor-thin. For each original
\(A\)-turn \(j\), define \(t_j=ab(s_1-s_2)^2/(a+b)\)
from its two genuine adjacent \(B\) chords as above.
For any chosen hole pair the binary-norm right side is
exactly \(t_j+t_l\). If some nonadjacent red–blue pair
has nonzero sum, choose it. Otherwise the bipartite
graph on red/blue positions allowing all nonadjacent
pairs is connected: with \(m/2\ge5\) on each side its
degree is \(m/2-2>m/4\), so any two vertices of one
side have a common neighbour. The equalities
\(t_j+t_l=0\) then force all red \(t\)'s to be one
constant \(t\) and all blue \(t\)'s equal to \(-t\).
State this branch and specify a supplied red donor
not adjacent to either hole. One exists, because
only the red hole and at most two other red positions
are forbidden. Both its neighbouring \(B\) turns
are fully recovered, so it supplies the exact \(t\).
Each missing hole now has its individual value
of \((s_1-s_2)^2\) and linear mean, hence at most
two lifts, even when \(t=0\).

Finally each missing genuine \(A\) score follows
from its now-known \(B\) score and the exact \(D\).
The actual opposite binary scores are nonzero,
so the usual divisor bound completes the two
\(A\) turns and all labels. This costs only \(M^\eta\)
in either branch, with no free height choice.
Thus for \(J_q\) the actual ordinary turn population
from the length graph, the count of this family
of genuine cycles is bounded by
\[
                         \ll M^\eta\sum_q J_q^{m-2}.       \tag{2}
\]
The improvement uses an actual **changed lift** and
its colour-alternating family. It is not a deduction
from the earlier three moment balances alone. The
elementary bounds available on \(J_q\) still do not
make (2) smaller than (1) in the general small-excess
range.
