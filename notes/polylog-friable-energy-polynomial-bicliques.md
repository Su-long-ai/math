# Aggregating the true row squares forces polynomial rainbow rectangles

17 December 2026 UTC. **Unconditional pruning and a much shorter
necessary structure under a failure of S01. This does not prove S01.**
The second row moment should be summed over the actual label bin
before applying an extremal graph bound. A nonzero true gap
pays for the other label by divisors. Interpolating this improved
second moment with the earlier first moment forces genuine
rainbow \(K_{2,s}\) with **polynomially many** neighbors,
in both orientations at almost every comparison. The
[former seven-path reduction](polylog-friable-energy-intercept-cycles.md)
needed no such aggregate interpolation.

Use the same squarefree true cofactor stocks, actual labels
\((C,D)\in\mathcal I\), time \(h=CDj\ne0\), and rich physical
intercepts \(b=Cx-Dz\). As before
\(\mathcal E\ge T^\beta\), \(E_H\le\mathcal E(H/T)^\beta\),
\(v=v_C+v_D\), \(v_i\le3\rho/2+o(1)\),
\(|\mathcal I|=T^{t+o(1)}\) and \(t\le v-2\rho+o(1)\).
The retained aggregate lower is \(\mathcal E T^{-t-o(1)}\).
We take \(\rho,\beta\) close to \(1/12,3/4\) from below
with their former strict conditions. Every edge of the
actual fixed-time graph represents four smooth time-level
roots and a genuinely rich background color. No new edges
are added to those graphs.

## 1. A joint second row moment with no second-label tax

Fix the height bin on the first shore. At each genuine cell
before any further residue or time-conflict partition, put
\(N_X(C,D,h)=|X_h|\) and \(N_Y(C,D,h)=|Y_h|\).
Zeros may be inserted wherever convenient.
The [first budget](polylog-friable-energy-intercept-cycles.md#1-a-two-axis-core-with-actual-anchors-and-prescribed-moduli)
over the genuine labels and nonzero times is
\[
 \sum_{\mathcal I,h} N_X
    \ll T^{t+A_X+o(1)},\qquad
 A_X=\{2(1-v_C)-(1+\delta)v_D\}/3,                           \tag{1}
\]
with the symmetric formula for \(Y\) and fixed small
\(\delta>0\). For the second ambient moment fix only \(C\)
and substitute the physical cofactor displacement \(g=h/C=Dj\).
For fixed \(C,D\) the map from \(h\) to \(g\) is injective;
given the genuine nonzero \(g\), the only possible opposite
labels \(D\) divide \(g\). After a positive enlargement on
the first shore only, this gives
\[
 \begin{split}
 \sum_{\mathcal I,h}N_X^2
 &\ll T^{o(1)}\sum_{C\ {\rm in\ its\ bin}}E_{T/C}\\
 &\ll \mathcal E\,T^{-(\beta-1/3)v_C+o(1)}.                 \tag{2}
 \end{split}
\]
There is no expansion by \(T^t\) in (2). The first
inequality concerns actual nonzero cofactor displacements,
so no divisor estimate at zero is used. The second sums
only the genuine smooth native labels on the first
shore, of which there are at most \(T^{v_C/3+o(1)}\).
It is valid regardless of the prescribed set of actual
label pairs. The same argument applies to \(Y\).

Put \(N=N_X+N_Y\) in a fixed time-label graph.
By Cauchy in (1) and (2),
\[
 \sum_{\mathcal I,h}N_X^{3/2}
 \ll \mathcal E^{1/2}
             T^{(t+A_X-(\beta-1/3)v_C)/2+o(1)},             \tag{3}
\]
and the symmetric statement also bounds the other
part of \(\sum N^{3/2}\). Relative to
\(\mathcal E T^{-t}\), the exponent in (3) is at most
\[
   \tfrac12\{3t+A_X-(\beta-1/3)v_C-\beta\}
   \le
   \tfrac12\{2/3-\beta+(2-3\beta/2-\delta/2)\rho\}
   +o(1).                                                   \tag{4}
\]
Indeed after \(t\le v_C+v_D-2\rho+o(1)\) the brace has
positive coefficients \(8/3-\beta\) and
\((8-\delta)/3\) in the two label exponents. Its maximum
is at both exponents \(3\rho/2\). The limit for (4) is
\(-1/192-\delta/48\); it suffices to use any fixed
\(\kappa<1/192\) after choosing the near-critical slack
small enough. Thus
\[
              \sum_{\mathcal I,h}N^{3/2}
           \ll \mathcal E T^{-t-\kappa+o(1)}.                \tag{5}
\]
This aggregate saving is distinct from bounding each
individual graph using only its largest possible row.

If we partition each genuine graph into preassigned actual
residues on either shore modulo \(M_X,M_Y\le T^\omega\),
the sum of the \(3/2\) powers of the resulting orders grows
by at most \(O(T^\omega)\). For example the contribution
from the first-shore sizes is at most
\(M_Y\sum_{a\bmod M_X}N_X(a)^{3/2}\le M_Y N_X^{3/2}\).
The analogous bound holds on the other shore. In addition
three-color each original shore so that no two starts in
a class differ by the literal time step on that shore;
the time-conflict graph has maximum degree two. The
resulting constant number of shore-color pairs costs
only a constant factor in (5). Across shores physical
roots cannot equal by the actual opposite-label unit
conditions. Thus all physical roots of the final
rectangles are distinct across both true time levels.

## 2. Many genuine common neighbors in a stable core

The elementary ordered degree estimate suffices; no
rainbow extremal theorem is needed at this length.
For a bipartite graph on \(n_X+n_Y=N\) vertices with
no \(K_{2,m}\) whose two endpoints lie on the first
shore, the sum over the second shore of the number
of pairs of neighbors is at most
\((m-1)\binom{n_X}{2}\). Cauchy gives
\[
       e\ll n_Y+\sqrt m\,n_X\sqrt{n_Y}
          \ll \sqrt m\,N^{3/2}.                             \tag{6}
\]
The reverse orientation is identical. This counts actual
neighbors in one fixed time-label-residue cell.

For any two fixed distinct first-shore vertices, a common
neighbor has two distinct genuine colors. Its color pair
can conflict with that of at most two other common
neighbors: the coloring is proper on each row and only
cross-row equality can repeat a color. The conflict graph
therefore has maximum degree two. From any \(3s\) common
neighbors one can greedily retain at least \(s\) without
a conflict, **even including any one prescribed neighbor**.
The first greedy choice is that neighbor and at most
three are lost per choice. Thus an uncolored \(K_{2,3s}\)
contains a true rainbow \(K_{2,s}\) through any of
its original edges.

Take \(s=\lceil T^\eta\rceil\) with
\[
                      \eta/2+\omega<\kappa                 \tag{7}
\]
with fixed slack. In particular without the extra
residue cost any fixed \(\eta<1/96\) is allowed by
taking \(\kappa\) close enough to \(1/192\).
Iteratively delete an edge that lies in no genuine
rainbow \(K_{2,s}\) in one of the two orientations in
the **current** graph; mark the orientation which
justified its deletion. The set of deleted edges of
one given mark cannot contain a \(K_{2,3s}\) in its
corresponding orientation. Otherwise the first deleted
edge of that actual configuration would already have
been in a true rainbow \(K_{2,s}\) with that orientation
at its deletion, a contradiction. This also proves the
claim for an arbitrary interleaving of the two deletion
types. By (5)–(7) the total removed is a fixed power
below the required positive aggregate. In the remaining
stable core **every edge is in a true rainbow
\(K_{2,s}\) of both orientations, wholly in that core**.
One can alternatively greedily pack edge-disjoint
rainbow configurations of either chosen orientation,
with a comparably paid remainder.

For example let the two fixed first-shore vertices
be \(x_0,x_1\) and let \(z_i\) be the actual common
neighbors. There are \(s\) pairs of rich colors
\[
       (b_i,b_i+\lambda),\qquad
       b_i=Cx_0-Dz_i,\quad \lambda=C(x_1-x_0)\ne0 .
\]
All \(2s\) colors are different, the time is exactly
the same on all of them, and every \(z_i-Cj\) remains
in the true second stock. Any two columns give a true
nonzero intercept parallelogram. The four integer
colors have cross determinant
\(CD(x_1-x_0)(z_j-z_i)\) in the natural rectangular
order, up to orientation sign. No identity between two
independently selected rich colors was substituted.

Moreover for any fixed column \(z_i\) the physical
difference \(D(z_k-z_i)\) to the other columns is
divisible by the genuinely prescribed \(D M_Y\).
A preset fixed number of short physical windows of
width \(T^\sigma\) for that difference admit only
\(T^{(\sigma-v_D-\log_T M_Y)_+/3+o(1)}\) possible
genuine neighbors per window. Hence they can be
avoided, retaining \(s-o(s)\) choices, when the
displayed exponent is below \(\eta\) with fixed
slack. Centers can use the already fixed actual
column and the two fixed left roots. The same argument
works with the two shores exchanged. This is a
true long additional direction at fixed shared roots
and fixed original time, not just a long row somewhere
else in the graph.

## 3. A polynomial ensemble of true background witnesses

First perform the
[single-end collision pruning](polylog-friable-energy-private-dual-moments.md#1-spread-of-actual-individual-factors-not-just-pairs)
in the original positive pre-Cauchy word law, for the
fixed scales below, then use the graph argument on the
remaining actual rich colors. On a rainbow biclique
choose one real high background witness independently
for each of the \(2s\) distinct colors. There is a
simultaneous choice with these two restrictions:

* The two different witnesses of any pair have no
  endpoint gcd \(\ge T^{.48+\epsilon}\) in any of the four
  cross choices. Indeed the full one-end factor-incidence
  bound at scale \(a=.48\) gives conditional overlap
  probability at most \(T^{-\gamma+o(1)}\), for any
  fixed \(\gamma<13/480\) with slack. Prime-prefix
  truncation of a larger common gcd gives a factor
  at that scale up to a polylogarithmic overshoot.
  Since \(2\eta<1/48<13/480\), the union bound over
  the real witness pairs has power-small cost. This is
  compatible with the original high-root restriction;
  in particular different witnesses do not share
  a physical endpoint.
* Each background endpoint can be made farther than
  \(T^\sigma\) from every endpoint of other witnesses
  and from every physical two-time root of the biclique,
  whenever \(\sigma/3+2\eta<b_*-\epsilon\) with fixed slack.
  After any one previously specified root is fixed,
  the independent genuine row supplies at least
  \(T^{b_*-\epsilon}\) possible endpoints, all distinct
  within that row. Its actual short-interval smooth
  count is at most \(T^{\sigma/3+o(1)}\). The number
  of tests is \(O(s^2)\), so the same union bound
  applies simultaneously. This does not require
  a bound on the separation of the two roots of
  the *same* background witness.

Thus many of the original comparisons live in polynomial
families of exact, rich, double-time rectangles with
low-overlap background witnesses, rather than just in a
fixed number of seven-edge paths. The proof is a strict
upper on the part without that structure. An upper
on the remaining genuine abundant rectangles, using
their simultaneous arithmetic constraints rather than
only graph density, is still required for S01.

[Exact finite replay](../experiments/polylog_friable_polynomial_bicliques.mjs)
checks the aggregate nonzero divisor transposition, the
degree and codegree bounds, the two-orientation deletion
rule, the true color matching and the separate diagonal
debit. It does not test the asymptotic S01 claim.
