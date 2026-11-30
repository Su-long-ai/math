# True voltage-balanced cycles of pinned cubic lengths

This concerns the pure-cube common-\(q^2\) six-root alternative,
on positive actual roots and with all regular derivative cuts.
It extracts true even cycles whose edges retain all actual roots
and whose alternating moments balance **separately on each
column**. It also gives a one-sided reconstruction of the cycles.
The available upper for these longer moment counts is not enough
to exclude the original near-threshold branch.

Put \(M\asymp n^2\), \(P=n^a\), \(Q=n^{1/2+\beta}\), and
\(\mathcal H\gg M^{-\eta}T/(nP Q^2)\) with
\(T\ge n^{5+\delta}\). Assume \(a+2\beta<\delta\),
\(2a<\delta\), and \(a+2b<2\) for \(b=1/2+\beta\),
with strict margins. Use \(D\) for a true score shift and \(k_0\)
for the half-length of the cycle.

## 1. Actual simple length graphs at a pinned nonzero score shift

Use the
[pinned stationary setup](pinned-stationary-length-and-ordinary-energy.md).
Fix two ordered true \(z\)-roots \(z_A,z_B\) and their true \(q\)
with \(q^2\mid z_A-z_B\ne0\). There are \(O(n^2)\) such marked
pairs: the label \(q\) attaches by the gap. The fixed shift
\[
    D=z_B^3-z_A^3\ne0,\qquad v_q(D)=v_q(z_B-z_A)\in\{2,3\}
\]
has the displayed valuation since these roots are units and
the physical height excludes a nonzero \(q^4\) gap.
Fix also the true \(p\) and the common actual \(u\)-row
\(i\bmod p\). The two \(v\)-rows are now determined by the
actual \(z\)'s. Each record gives a graph edge
\[
          (L_A,L_B)=((u_A-v_A)/q^2,\ (u_B-v_B)/q^2),
\]
between nonzero integers of size \(O(M/Q^2)\).
For fixed \(p,q,z_A,z_B,i\) there are at most
\[
                    V_* \ll 1+M/(P Q^2)
\]
vertices (on both sides combined), because each side's length
lies in one class modulo \(p\).

At fixed edge lengths \(h_A=q^2L_A,h_B=q^2L_B\), the exact
constraint on the real centers \(S_X=u_X+v_X\) is
\[
        3h_A S_A^2-3h_B S_B^2
                      =4D-h_A^3+h_B^3.
\]
Its right side is nonzero: otherwise \(q^6\mid D\).
The uniform binary norm estimate, including the nonzero split
case, gives at most \(M^\eta\) actual completions. Choose one
record for each simple edge, losing only this subpower factor.
All edge marks below refer to that actual chosen record,
not to arbitrary lifted congruence solutions.

There are at most \(O(n^2P^2)\) graph indices, so the total
allowed vertex budget is \(O(n^2P^2 V_*)\).
Write \(E_I\) for the chosen simple edge count of graph \(I\)
and \(d_I=E_I/V_*\). One can retain \(\gg M^{-\eta}\mathcal H\)
edges in graphs with
\[
             d_I\gg M^{-\eta}\mathcal H/(n^2P^2V_*)
                       \gg n^{\delta-2a-o(1)}
\]
by deleting sparse graphs. Each is degree-bounded without
discarding any edges: split each high-degree vertex among
clones of degree at most a fixed multiple of \(d_I\).
There are \(O(V_*)\) clones because the sum of degrees is
\(2E_I\); the resulting graph still has average degree
\(\gg d_I\). Each original edge is assigned to exactly one
pair of clones. At any clone there is at most one edge to
any specified **underlying** opposite length.

Write \(X=u_A^3-v_A^3\) and \(Y=u_B^3-v_B^3=X-D\)
for the genuine edge scores. Each fixed exact \(X\)
appears on at most \(M^\eta\) chosen edges in a graph:
both binary scores are nonzero and individually have
divisor-many actual lifts. For later use write
\(X_2=u_A^2-v_A^2,\ Y_2=u_B^2-v_B^2\).
The cubic and each square score is in one fixed residue
class modulo \(p q^2\), by the true root rows and the
fixed graph index.

## 2. Finite voltage lift and real balanced cycles

Subtract the appropriate fixed residue representative
from each of \(X,X_2,Y_2\), and divide by \(p q^2\).
The resulting voltages are integers of sizes
\(O(1+M^3/(P Q^2))\) and \(O(1+M^2/(P Q^2))\),
respectively. For a **fixed** \(k_0\), choose cyclic
moduli \(R_3,R_2,R_2\) each greater than \(2k_0\) times
the corresponding voltage bound. Their product
\[
 \mathsf R=R_3R_2^2
       \ll_{k_0}(1+M^3/(P Q^2))(1+M^2/(P Q^2))^2
\]
is polynomial in \(n\). If only cubic balance is wanted,
use \(R_3\) alone. All quantities and losses in this note
are for fixed \(k_0\).

Lift each clone \(v\) to \((v,\omega)\) for
\(\omega\in\mathbb Z/R_3\times(\mathbb Z/R_2)^2\).
For an actual edge with voltage \(\nu\), join
\((v_A,\omega)\) to \((v_B,\omega+\nu)\) for every \(\omega\).
The lifted graph has \(O(V_*\mathsf R)\) vertices,
retains average degree \(\gg d_I\), and has maximum degree
\(O(d_I)\). The lift introduces no vertex collision
within an edge and no multiplicity for any given matching.
For equality of **underlying** length vertices (including
their side), every lifted vertex has at most one conflicting
neighbor. For repeated exact cubic edge score the local
edge conflict parameter is still \(M^\eta\) by the
actual score fibre bound above.

For completeness use [Janzer, Lemmas 2.1–2.2](https://arxiv.org/pdf/2006.01062).
They bound the proportion of bad homomorphic \(2k_0\)-cycles
by \(O_{k_0}(\sqrt{s\Delta}\,N^{1/(2k_0)}
\operatorname{hom}(C_{2k_0})^{-1/(2k_0)})\), where
\(s\) is the local conflict cap, \(N\) the vertex count
and \(\Delta\) the maximum degree. The trace lower is
\(\operatorname{hom}(C_{2k_0})\gg d_I^{2k_0}\).
For fixed \(k_0\) sufficiently large versus
\(1/(\delta-2a)\) and small divisor losses, the sum of
both bad fractions is \(o(1)\):
\(N\le n^{12+o(1)}\) in the three-voltage case,
so \(N^{1/(2k_0)}\sqrt{M^\eta/d_I}=o(1)\).
Consequently there are \(\gg d_I^{2k_0}\) good ordered
lifted cycles, each projecting to a simple alternating
cycle of the genuine lengths with pairwise distinct exact
cubic scores. Repetition of a single root across different
chords is not excluded.

For any such projected ordered cycle, its clone assignment
is unique because every original edge was assigned to
one clone pair. Its voltage translations number exactly
\(\mathsf R\) (when it lifts). Thus the count of good
projected cycles is at least
\(\gg d_I^{2k_0}/\mathsf R\), not \(\gg d_I^{2k_0}\).
Across all retained graph indices, Hölder gives the
explicit aggregate lower
\[
 \gg M^{-\eta}
 \frac{\mathcal H^{2k_0}}
       {(n^2P^2)^{2k_0-1} V_*^{2k_0}\mathsf R}
 \gg M^{-\eta}
 \frac{T^{2k_0}}
       {n^{6k_0-2}P^{4k_0-2}M^{2k_0}\mathsf R}.          \tag{1}
\]
This lower includes genuine labels and does not assert
that (1) alone reaches a useful \(n^3\) collision budget.

Along a lifted closed cycle the alternating sum of each
voltage is zero modulo its modulus. By their sizes this
is an **exact** integer equality. Alternation also cancels
the fixed offsets and the constant difference \(X-Y=D\).
Thus the actual lists of edge scores on **each** column
have separately equal alternating cubic sums, and separately
equal alternating square sums. The alternating ordinary sum
is automatically zero on each column because a length
vertex occurs once with each sign on its two incident
edges. These are moment equalities of the actual chord
collections produced by the cycle, not assumed moments
of the initial six-root family.

## 3. One-sided reconstruction and the resulting moment bottleneck

A turn at an \(A\)-length vertex is two actual \(A\)-chords
of the same nonzero length \(h\), with true starting roots
\(v_+,v_-\). The two chord scores are distinct. If all
\(k_0\) such ordered \(A\)-turns are supplied in cyclic
order, then all \(2k_0\) true \(A\)-scores \(X_e\) are known.
At each omitted \(B\)-turn the same two adjoining **score
differences** are known, since \(Y_e=X_e-D\). Their
nonzero difference factors as
\[
      Y_+-Y_-=3h_B(v_{B,+}-v_{B,-})
                           (v_{B,+}+v_{B,-}+h_B).
\]
This pins the true \(B\)-length and both real chords
up to divisor-many choices, with no supplied \(D\).
One edge recovers \(D=X-Y\); the pinned \(z\)-pair
then has divisor-many exact binary lifts. Append \(p\)
by an actual own gap, \(q\) by a true nonzero square
gap and \(i\) by the actual root row. For fixed \(k_0\)
this entire reconstruction costs only \(M^\eta\).
In particular the counting bound below has no free
band factor from a missing original prime label.

There are two exact invariants of an actual \(A\)-turn,
written without its harmless constants:
\[
 U=h(v_+-v_-),\qquad
 V=h(v_+-v_-)(v_++v_-+h)=U S,\quad S=v_++v_-+h.
\]
Twice \(U\) and three times \(V\) are the true square
and cubic score differences, respectively. In a
balanced cycle
\[
                   \sum_{\rm turns}U=0,\qquad
                   \sum_{\rm turns}V=0 .
\]
A true turn label \((U,V)\) is divisor-thin; in fact
the nonzero \(V\) alone factors and suffices. Both
\(U,V\) are divisible by \(q^2\), and by \(p\) in the
common-\(p,i\) cycle. For two actual turns the planar
determinant is \(U_1U_2(S_2-S_1)\); the second balance
therefore supplies a genuine moment of the true
centroids, not an independent copy of the first.

Let \(J_q=\sum_{h\ne0:q^2\mid h}r(h)(r(h)-1)\), the
actual number of distinct ordered ordinary turns.
Let \(F_q\) be their bivariate phase with frequencies
\((U,V)\). Its coefficients are \(\ll M^\eta\)
by exact factorization, so \(\|F_q\|_2^2
\ll M^\eta J_q\) and \(\|F_q\|_\infty\le J_q\).
The one-sided record code thus yields the upper
\[
             \ll M^\eta\sum_q J_q^{k_0-1}
\]
for the projected balanced cycles (use orthogonality and
\(L^2,L^\infty\) interpolation). With only cubic voltage
one gets the same upper by the one-variable phase.
For small \(\delta\), this elementary moment comparison
with (1) does not close the sixth scale. In particular
bounded single-turn fibres do not provide a strong
enough bound for these higher joint turn moments.
