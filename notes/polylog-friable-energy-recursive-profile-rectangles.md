# Recursive true profile rectangles with disjoint top prefixes

19 December 2026 UTC. **A necessary structure of a large
retained marked family, not a bound on its weight or a
proof of S01.** These are rectangles on the representations
of one real profile. The initial rich-prefix degree alone
does not give large simple-graph degree between the two
kinds of address: one pair of addresses can carry many
parallel words. The extra input here is actual positive
mass in the original marked norm, measured before any
new old-label menu is introduced.

Use the notation and hypotheses of the
[marked six-pair trim](polylog-friable-energy-marked-six-pair-gcds.md)
and the [top-prefix core](polylog-friable-energy-marked-bank-private-prefix-core.md),
at \(\lambda=.748\). In particular the marked word is
\((x,x+h,z,z+h)\) with \(hk\ne0\), \(k=x-z\),
\(S=x+z+h\), and the same actual missing \(q\mid h\).
All roots here are squarefree, each has a true prefix
\(D\in[U,yU]\), \(U=\exp(L^{.998})\), using only the
actual top bank \(p>L^{1.32}\), and the six original
pair gcds have been trimmed as in the former note.

Let \(\mathcal C\) be the integrated count of any such
positive retained family. Assume that for fixed \(c_0>0\)
and \(0<\theta<.98\),
\[
   \mathcal E^+\ge \exp(c_0 L),\qquad
   \mathcal C\ge\epsilon\mathcal E^+,\qquad
   \exp(-L^\theta)\le\epsilon\le1.                            \tag{1}
\]
The frozen missing menu has \(\log|\mathcal Q|=o(L)\).
These are hypotheses on the original relative mass,
not supplied by the construction. Each word counts
once at each actual \(H,q\) for which it is retained.
All Cauchy and graph counts below are with these actual
positive counts.

## 1. The two cells and the genuine forbidden pairs

In either crossed profile \(t=S\) or \(t=k\), fix an
actual \((H,q,t,c)\). A representation is determined
by its first root \(u\equiv c\bmod q\); its second
root is \(S-u\) in the sum profile and \(u-k\) in
the difference profile. Make a bipartite graph on two
copies of the \(r\) actual representations. Its \(m\)
edges are the actual words of the given family in
this cell, with their two ordered representations.
This graph is simple even when the graph on profile
addresses would have parallel words. Its full square sum
over cells is \(E_q(H)\), and \(\sum_{t,c}r\le N(H)^2\).

Let \(G=\exp(L^{.98})\). Forbid an ordered
representation pair if its recombined physical word
is a paired diagonal or has some actual pair gcd
\(\ge G\). The difference profile omits \(k=0\),
which cannot occur in the given strict family.
Paired diagonals account for at most \(2r\) ordered
pairs (identical or swapped) in any other cell.
All other recombinations are true marked words at the
same \(q,H\), whether or not retained in the family.

We use the six-pair bound with its true fixed
height-tail perturbation \(\delta_0=.16\).
The literal divisor weight budget \(A_0\) is
unchanged, with Euler exponent .689. On the reciprocal
height side, above the split prime the prime sum
has exponent \(.689+(3/2)(.16)=.929\); below it the
bound is \((1+.16-.748/4)/(1+.748/2)<.709\).
The local geometric ratios are still bounded below
one since \(.16<.748/4\); the true shortened stock
and residue change do not depend on the perturbation.
The square-root tail cost is therefore
\(\exp(-.08 L^{.98}+o(L^{.98}))\).
Thus the total forbidden count \(B_{\rm bad}\)
in either of the two profiles satisfies
\[
 B_{\rm bad}\ll \mathcal E^+\exp(-.075 L^{.98})+
       |\mathcal Q|\int_1^V N(H)^2H^{-\lambda}\frac{dH}{H}.
                                                               \tag{2}
\]
The second term is additive \(\exp(o(L))\) by fixed
Rankin and the menu size. No divisor bound is used at
a zero address.

Set \(\delta=\epsilon/16,\ \gamma=\delta/8\) and
\(\eta=\exp(-.06 L^{.98})\).
Discard words in cells of either profile with
\(m<\delta r^2\), or more than \(\eta r^2\) forbidden
pairs, or \(r<\exp(.05 L^{.98})\).
In each orientation these three tests discard at
most \(\delta\mathcal E^++o(\mathcal C)\):
use \(\eta^{-1} B_{\rm bad}\) for the second,
and \(\exp(.05L^{.98})\sum r\) in the actual cells
for the third.
The strict exponent gap in (2) dominates (1).
The good-cell properties and forbidden lists are
then kept fixed.

## 2. Rectangles rooted at each surviving word

Inside one of the good cells, any subset of at
least \(\gamma r^2\) edges has at least
\(\gamma^4 r^4\) homomorphic ordered rectangles
by twice Cauchy. Forbidden same-side pairs cost
at most \(2\eta r^4\), also excluding repeated
representation vertices. For four edges with
first roots \((u_i,v_j)\), \(i,j\in\{1,2\}\),
the actual addresses are
\[
 h_{ij}=v_j-u_i,\qquad
 \begin{cases}
 k_{ij}=u_i+v_j-S &\text{at fixed }S,\\
 S_{ij}=u_i+v_j-k &\text{at fixed }k.
 \end{cases}                                                \tag{3}
\]
Each list is a literal additive parallelogram.
Adjacent entries are distinct once the representation
vertices are. Any of the two opposite coincidences
in either list determines the fourth representation
from three, costing at most \(4r^3\) in total.
The desired parallelogram identity itself is not a
coincidence. It follows that at least
\(\gamma^4 r^4/2\) of the rectangles are good,
with all four edges genuine, all four complementary
addresses distinct, and all eight roots distinct
with pair gcd \(<G\). For pairs of roots in different
representations on the same side use the forbidden
list; across sides and within an individual rep
use the original actual core edges. Every root
contains its true top prefix \(>G\), so literally
equal roots would violate the gcd cut.

There is a stable version. Repeatedly remove a word
if, in either profile, its actual edge is in at most
\(T_r=\gamma^4r^2/4\) good ordered rectangles all of
whose edges currently survive. Charge the removal to
one of the two offending descriptor-cells. For a
given such cell, suppose at least \(\gamma r^2\)
words were charged to it. The subgraph on these
recorded edges alone has at least \(\gamma^4r^4/2\)
good rectangles by the preceding paragraph. Charge
each to its earliest removed edge. At that moment
all its edges were still present, and the charge
is to exactly the offending descriptor of that
edge. The total is at most \(r^2T_r\), a
contradiction. Thus each orientation's iterative
loss is at most \(\gamma\mathcal E^+\).
Together with the first discards this retains at
least \(0.8\mathcal C\) for large \(L\).
All its remaining words have more than \(T_r\) rooted
good rectangles **in the same terminal family** in
each actual profile. A fixed deterministic order in
the finite graphs makes the choices measurable in
the actual height. This argument is for word counts
at fixed \(H,q\) and the common height measure, not for
arbitrary nonconstant edge weights.

## 3. Alternate while keeping real top prefixes disjoint

Start at any word of the terminal family, attach a
rooted rectangle in either orientation, and continue
by taking a new edge as the next word and using
the other orientation. We can require that each
free representation introduces two new literal
roots whose top gcd with every previous root is
less than \(G\). Here top gcd means the part of the
gcd supported on the actual top bank; there is no
claim about the full cross-rectangle gcd.

To see the cost, fix any actual previous root \(a\).
If a root of a free representation has top gcd
\(\ge G\) with \(a\), the intersection has a genuine
squarefree prefix \(g\in[G,yG]\), all on the top
bank and dividing \(a\). There are at most
\[
                   \exp((.02/1.32+o(1)) L^{.98})
                                                               \tag{4}
\]
possible such \(g\)'s. Indeed \(a\le V\) has at
most \(L/(1.32\log L)\) top primes, and any such
prefix uses at most \((1/1.32+o(1))L^{.98}/\log L\)
of them; sum the binomial bounds for these actual
subset sizes. For one \(g\) and either slot, two
distinct representations both divisible by \(g\)
in that slot form a forbidden pair in the actual
cell. Hence at most \(\sqrt\eta\,r+O(1)\)
representations admit that \(g\). Combining (4)
with \(r\ge\exp(.05 L^{.98})\) and the value of
\(\eta\), the forbidden fraction is at most
\(\exp(-.014 L^{.98})\) for large \(L\), uniformly in
\(a\). Only the two free representations are
tested; the central word is fixed. A bad free
representation destroys \(O(r)\) ordered rooted
rectangles. The union over previously used roots
is negligible relative to \(T_r\) for as many
as \(L^{.017}\) attachment steps, by \(\theta<.98\).

One can at the same time avoid previously seen
complementary address values and previously seen
\(h\)'s for the three new words: by (3), each
fixed unwanted value costs \(O(r)\) choices of
the two free representations. Their polynomial
menu is negligible at this \(r\) scale. Thus for
each integer \(1\le M\le L^{.017}\) the process
gives \(1+3M\) distinct true words and \(4+4M\)
distinct true roots, all at the same original
\(q,H\) and in the same terminal family.
For \(M=2\) the two oriented wings at one common
word give seven genuine words and twelve roots.
All pairwise top gcds are less than \(G\) in the
entire construction (inside each rectangle even the
full pair gcds are less than \(G\)). In each actual
top prefix \(D\), strip the primes shared with any
other root in the construction. The loss in log is
at most
\((4M+3)L^{.98}=o(L^{.998})\). The resulting
top prefixes are genuinely mutually coprime and
still of log at least \((1-o(1))L^{.998}\).
This is exact prime support, not merely different
labels. If choosing successive new edges for the
chain, it can have genuine new opposite addresses
at each step; no closed cycle between the two kinds
of addresses has been forced.

## 4. Size of a possible ratio interface

As a separate fixed-height check, good cells whose
actual total edge mass is \(R_g\) yield at least a
constant times \(R_g^4/(N(H)^4 E_q(H))\) ordered good
rectangles before rooted pruning.
Indeed sum \(m^4/r^4\) and use
\(\sum r^{4/3}\le(\sum r)^{2/3}(\sum r^2)^{1/3}\).
This lower estimate has exponent only \(11/12\)
in a near-extremal slice with \(R_g\) and \(E_q(H)\)
of order \(H^{3/4}\).
At fixed sum put \(P(u)=u(S-u)\); the four genuine
ordered side ratios \(\rho_{ij}=P(u_i)/P(v_j)\)
satisfy \(\rho_{11}\rho_{22}=\rho_{12}\rho_{21}\).
This collision lower does not itself contradict the
known [fixed-order ratio bounds](polylog-friable-energy-crossing-ratio-two-gap-owner.md);
any application must also meet their actual orientation
and stock hypotheses. None of the genuine alternating
extensions above gives a small menu of the unconditioned
physical address pairs or an upper bound on \(\mathcal C\).
