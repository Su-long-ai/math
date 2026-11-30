# Clone-path dictionaries and cheap voltage compression of real cycles

On the [genuine pinned cubic length graphs](pinned-length-graph-true-voltage-cycles.md),
one can force long cycles and recover many omitted \(A\) turns
by short **modular** hashes of their actual two-step paths.
The hash modulus is proportional to the **real graph degree**,
not to the height or even the ambient number of length choices.
The grades needed at the omitted positions are known from their
recovered boundary clones; there is no grade-enumeration factor.
This is a different cycle family from the physical
[cubic and square balances](colour-selective-voltage-two-hole-recovery.md).
Each edge retains its exact actual score shift and all root
marks, but its cycle is not asserted to balance any physical
moments. The resulting exponent comparison is still conditional.

## 1. True pinned graphs and fixed dictionaries

Use \(M\asymp n^2,\ P=n^a,\ Q=n^{1/2+\beta}\), and the
genuine common-depth-two pure-cube count
\(\mathcal H\gg M^{-\eta}T/(nP Q^2)\), \(T\ge n^{5+\delta}\).
Take \(2a<\delta,\ a+2\beta<\delta\) and
\(a+2(1/2+\beta)<2\), with fixed margins.
The graph index is the true
\(I=(p,q,z_A,z_B,i)\), where \(i\) is the common \(u\)-row
of the two chords modulo \(p\). As in the pinned proof,
\(D=z_B^3-z_A^3\) is nonzero of \(q\)-depth \(2\) or \(3\).
For a fixed nonzero pair of actual lengths \((h_A,h_B)\)
both divisible by \(q^2\), the two centers have the genuine
binary norm
\[
           3h_A S_A^2-3h_B S_B^2=4D-h_A^3+h_B^3\ne0 .
\]
Thus each edge has only \(M^\eta\) actual records, and selecting
one actual record per edge costs only a subpower factor.

The possible lengths in each graph lie in its two prescribed
classes modulo \(p q^2\), one for each side. Put
\(V_*\asymp 1+M/(P Q^2)\) as a uniform upper on the number
of vertices, \(E_I\) for the chosen edge count, and
\(d_I=E_I/V_*\). There are
\(O(n^2P^2)\) indices: \(q\) is attached from the real
nonzero \(z\)-gap, and there are \(O(P^2)\) choices of
\((p,i)\). Heavy indices with \(d_I\ge n^{d_0}\), for
any fixed \(0<d_0<\delta-2a\) and suitably small losses,
retain \(\gg M^{-\eta}\mathcal H\) edges. Fix the canonical
actual edge records once. At each such index split vertices
into clones of degree \(O(d_I)\) and then trim vertices
of degree below a small constant times \(d_I\).
There are \(O(V_*)\) clones and \(\gg E_I\) surviving
edges, with minimum and maximum degree comparable
to \(d_I\). Fix this cloning and trimming once, including
the assignment of every chosen actual edge to its clones.

In the rest of the construction write \(d=d_I\).
Dye **underlying \(B\) lengths** independently red or blue.
Every \(A\) clone has distinct underlying \(B\) neighbours
by simplicity of the original length graph, so Chernoff
allows one fixed dye with \(\asymp d\) neighbours of
each colour at every \(A\) clone. Thus a two-step path
\(B_{\rm red}\to A\to B_{\rm blue}\) is an eligible
effective edge, with a genuine \(A\)-turn at its middle.
For any fixed pair of **\(B\) clones**, its actual dictionary
of two-step paths includes all such paths in the fixed
trimmed clone graph; it has at most \(C d\) entries.
This dictionary is fixed before matchings. It is not
indexed merely by underlying lengths: different clones
may have the same underlying length.

## 2. Independent edge hashes and real effective paths

Fix a small \(\rho>0\), and choose a prime
\(\ell_I\asymp n^\rho d\) (Bertrand's postulate),
larger than \(2\). Independently hash each **fixed
original clone-graph edge** \(e\) by a uniform
\(\psi(e)\in\mathbb F_{\ell_I}\). The key is that actual
edge together with its deterministic assigned clones,
not a length alone. For a two-step path \(P:B_l\to
A\to B_r\), set
\[
                     u(P)=\psi(A B_r)-\psi(A B_l).
\]
Reversal negates the tag. For any fixed ordered distinct
\(B\) clone endpoints, two different dictionary paths
differ by at least one independently hashed edge.
Thus any two of their tags coincide with probability
exactly \(1/\ell_I\). A given potential path is
ambiguous in its true dictionary with probability
\(O(d/\ell_I)=O(n^{-\rho})\).
There are \(O(V_* d^2)=O(E_I d)\) potential coloured
paths in total. Freeze one assignment of hashes for
which at most \(O(E_I d\,n^{-\rho})\) of them are
ambiguous. The final extraction never uses an
ambiguous path.

Independently at each \(A\) clone, choose a uniform
matching of a small fixed constant times \(d\) red
and blue incidences. Keep each matched two-step as
a possible effective edge on its \(B\) endpoints.
For each local red–blue pair its inclusion probability
is \(\asymp1/d\), because a uniform matching of
size \(s_0\) between classes of sizes \(r,b\asymp d\)
includes the pair with probability \(s_0/(rb)\).
The expected number of ambiguous matched paths
is \(O(E_I n^{-\rho})\); delete them.
Also delete a path if its two **exact original**
\(A\) cubic scores \(X\) agree. At fixed shift \(D\),
the number of edges with an exact \(X\) is \(M^\eta\)
from the two actual binary scores \(X,X-D\ne0\).
Thus this deletion has expectation \(O(V_*M^\eta)=o(E_I)\).

After keeping one eligible path per unordered \(B\)-clone
pair, the expected simple support is \(\gg E_I\):
each pair has \(O(d)\) possible middle clones, their
independent matching probabilities have sum \(O(1)\),
and probability of at least one match is a fixed fraction
of that sum. Sum over pairs, then account for the two
small deletions. The graph always has \(O(E_I)\) effective
edges and maximum degree \(O(d)\), since each original
edge is used at most once in the matchings. The local
cap for effective neighbours of any one prescribed
underlying \(B\) length is \(O(\log n)\) simultaneously
with high probability: for each starting \(B\) clone
there are \(O(d)\) middle clones, each has at most one
base neighbour of the prescribed underlying length,
and the independent match probability is \(O(1/d)\).
The polynomial union bound is again harmless.

## 3. Known endpoint grades and lift range

Fix \(0<\kappa<1\) and let \(K_I\asymp d^\kappa\).
Grade each unordered pair of distinct \(B\) clones
independently in \(\{1,\dots,K_I\}\).
For a fixed simple effective support, incident grades
at each vertex correspond to distinct pairs. By
Chernoff its local grade multiplicity is
\(O(d/K_I+\log n)\) simultaneously with probability
\(1-o(1)\). The fixed degree exponent and \(\kappa<1\)
allow this to be written \(O(d/K_I)\).
By Fubini there is a **fixed** whole grade dictionary
such that the random matchings have a good outcome
with probability bounded below: the simple support
has \(\gg E_I\) edges, the underlying \(B\)-length cap
above holds, and so does the grade cap. Fix that grade
dictionary independently of the subsequently averaged
matching outcome. Its value for an effective edge is
denoted \(g(P)\). This choice is important for decoding:
a grade depends on the two already known boundary
\(B\) clones, not on the missing \(A\) middle.
In particular no enumeration of \(K_I\) grades is needed.

Take \(m\) a sufficiently large fixed even integer
and \(2\le s\le\lfloor(m-1)/2\rfloor\).
Lift each good effective support over
\(\mathbb F_{\ell_I}^{\,s}\), with the oriented
red-to-blue edge voltage
\[
          \bigl(u(P),g(P)u(P),\dots,g(P)^{s-1}u(P)\bigr).
\]
The group size is exactly \(\ell_I^s\), and the lift has
\(O(V_*\ell_I^s)\) vertices. Only modular balances will
be needed; there is **no** physical no-alias range.
The choice of \(\ell_I\) is dictated by the actual
path-fibre cardinality, not by the heights of the
vertices or scores.

Use [Janzer, Lemmas 2.1–2.2](https://arxiv.org/pdf/2006.01062)
on this undirected lift. The vertex conflict of equal
underlying \(B\) length has cap \(O(\log n)\). The
edge conflict of equal middle underlying \(A\) length
has cap one, by base simplicity and the disjoint local
matchings. A shared true original \(X\) among the two
scores of each path has cap \(M^\eta\) as above.
An equal grade has cap \(O(d/K_I)\); all bounds pass
to the lift because one base incidence gives exactly
one lifted incidence at a fixed lift vertex. Lift maximum
degree is \(O(d)\), and its homomorphic \(m\)-cycle count
is \(\gg_m d^m\) by the trace lower. As long as the
divisor exponent is small versus \(d_0(1-\kappa)\),
the resulting bad fraction is bounded by
\[
 O_m\!\left((V_*\ell_I^s)^{1/m}K_I^{-1/2}\right)
  \ll n^{(1+\rho s)/m}\,d^{\,s/m-\kappa/2}.                \tag{1}
\]
Here \(V_*\ll n\); one can retain its exact power instead.
Thus the needed parameter condition is
\[
                 \frac{1}{m}+\rho\,\frac{s}{m}
                    < d_0\left(\frac{\kappa}{2}
                                      -\frac{s}{m}\right).
                                                               \tag{2}
\]
For any fixed ratio \(s/m<1/2\) with a margin, take
\(\kappa<1\) sufficiently near one, \(\rho>0\) small,
and \(m\) sufficiently large and fixed to meet (2).
One cannot simply set \(s/m=1/2\) in this argument.

The good projected cycles have distinct underlying
\(A\) and \(B\) lengths, distinct grades, and all distinct
actual original-edge scores. The projected count on a
good matching is at least \(\gg_m d^m/\ell_I^s\)
after division by the exact \(\ell_I^s\) translations.
Now average over matchings with all hashes and grades
fixed. A fixed ordered expanded original cycle uses
distinct underlying middle \(A\) vertices, so the
probability its \(m\) prescribed local pairings all
occur is at most \((C/d)^m\) by independence.
Removing duplicate effective edges can only lower
that probability. Each original edge already has
a unique clone assignment and fixed actual record.
Since good matchings have constant probability, the
de-duplicated true original cycle count at index \(I\)
is therefore
\[
                  \gg_m d^{2m}/\ell_I^s
                    \gg_m n^{-\rho s}d^{2m-s}.           \tag{3}
\]
These expanded cycles have \(m\) original \(A\) turns
and \(m\) original \(B\) turns and retain the actual
common scalar shift \(D\). Their alternating sums of
the listed path-voltage coordinates vanish **modulo**
\(\ell_I\); they do not claim vanishing physical moment
sums or equality as integers before hashing.

## 4. Decoding \(s\) real holes and the q-resolved bounds

Supply \(m-s\) actual ordered \(A\)-turns and let the
omitted \(A\) positions be nonadjacent. Because
\(s\le\lfloor(m-1)/2\rfloor\), two supplied positions
are consecutive. Their shared \(B\)-turn is recovered
up to divisor multiplicity from the **nonzero exact**
difference of the two supplied \(A\) cubic scores,
using the fixed-length product. It gives the genuine
\(D\), then the actual \(z\)-pair and \(p,q,i\) by the
binary score and actual ordinary gaps. These recover
the true graph index, and thus its fixed clone
assignments, hashes, grade dictionary and modulus.

Every supplied \(A\)-chord now supplies its exact
nonzero \(B\) score \(X-D\). Choose its actual \(B\)
chord in divisor-many ways. Its actual selected base
edge identifies the **specific** \(B\) clone, since
the chosen actual edge data and clone assignment
were fixed. Reject candidates not in that fixed graph.
Both boundary \(B\) clones of every missing \(A\)
turn are therefore known from the neighbouring
supplied positions. The two endpoints are distinct on
the good cycles. Equal underlying lengths would
not create two keys of one length: the dictionary is
for a pair of clone identities, and good cycles
are distinct even in underlying length.

For each of the \(s\) omitted positions its grade
is now known from its ordered boundary clone pair,
and the known-positions' voltages can be subtracted.
The \(s\) equations over \(\mathbb F_{\ell_I}\) form
a Vandermonde system for the \(s\) missing oriented
values \(u(P)\). The grades are distinct integers
less than the prime \(\ell_I\), hence the system is
nonsingular. Each recovered tag selects at most one
eligible path from the corresponding full true
dictionary by the ambiguity deletion. This returns
both actual edges of every missing turn, with no
height loss and no menu of grades to guess.
The supplied order and the pattern of holes cost
only a constant for fixed \(m\).

Let \(J_q=\sum_{h\ne0:q^2\mid h}r(h)(r(h)-1)\) be the
actual same-length turn population, with \(r(h)\) the
ordered ordinary-gap multiplicity in the same input.
Thus the true cycle upper is
\[
                         \ll M^\eta\sum_q J_q^{m-s}.      \tag{4}
\]
There is no free prime-band or grade factor in (4).
Keep \(q\)-resolution if useful: put
\(W_q=\sum_{h\ne0:q^2\mid h}r(h)\), the actual
number of ordered possible pinned \(z\)-pairs.
At that \(q\) there are \(O(P^2 W_q)\) graph indices,
and \(\sum_q W_q\ll n^2\). With \(u=2m-s\),
\(v=m-s\), and \(E_q=\sum_{I:q}E_I\) over retained
indices, (3), convexity and (4) give
\[
 n^{-\rho s}\frac{E_q^{u}}
    {(P^2 W_q)^{u-1}V_*^{u}}
       \ll M^\eta J_q^{v}.
                                                               \tag{5}
\]
The no-index case contributes zero. Globally the
same comparison says
\[
 n^{-\rho s}
 \frac{\mathcal H^{u}}
      {(n^2P^2)^{u-1}V_*^{u}}
          \ll M^\eta\sum_q J_q^{v}.                      \tag{6}
\]
At critical height the left side has exponent
\(2+2a+u(\delta-2a)-\rho s-o(1)\). For example if
\(J_q\le n^\gamma\) on every retained \(q\), (6)
contradicts the forced lower when
\[
  2+2a+u(\delta-2a)-\rho s> \tfrac12+\beta+v\gamma
\]
with strict margins. For large fixed \(m\) and
\(s/m\) approaching \(1/2\) from below subject to
(2), the conditional threshold on \(\gamma\)
approaches \(3(\delta-2a)\) as \(\rho\) tends to zero.
There is no general such upper on \(J_q\) for
small \(\delta\); that is a remaining arithmetic input,
not something injected by the modular code.

## 5. Shorter parameters by averaging hashes after ordinary cycle extraction

The preceding lift is one valid deterministic implementation.
There is a better probability order: hash averaging **after**
unlifted cycle extraction removes (2) and the \(n^{-\rho s}\)
loss. One may take any \(2\le s\le\lfloor(m-1)/2\rfloor\),
for fixed even \(m\) sufficiently large versus \(1/d_0\),
and use \(\ell_I\asymp_m d_I\), with a sufficiently
large constant in the prime size. The full per-index
original-cycle lower becomes \(\gg_m d_I^{2m-s}\).

More precisely begin with the fixed graph of §1 and a
fixed balanced dye of the underlying \(B\) vertices.
Form the random matchings of §2, but **do not** choose
any hash or grade yet. Delete the matched paths with
two identical actual \(X\) scores by the same
\(O(V_*M^\eta)\) expected budget, and keep one
remaining path per pair of \(B\) clones. The simple
effective support has \(\gg E_I\) edges, effective maximum
degree \(O(d)\), and underlying-\(B\) neighbour cap
\(O(\log n)\), with a fixed positive probability,
for the same reasons as in §2. Apply Janzer now to the
**unlifted** effective graph, using only conflicts of
underlying \(B\) vertices, underlying middle \(A\)
lengths, and shared actual \(X\) scores. Its vertex
count is \(O(V_*)\), not \(O(V_*\ell_I^s)\).
For fixed sufficiently large even \(m\), all such bad
fractions are \(o(1)\), and the number of ordered
genuine simple effective cycles is \(\gg_m d^m\) on
the good matching outcomes.

For any such fixed cycle, assign independent uniform
grades in \(\mathbb F_{\ell_I}\) to unordered pairs of
distinct \(B\) clones, and independent uniform hashes
in the same field to the fixed base edges. The cycle
uses \(m\) different effective endpoint pairs, so its
grades are pairwise distinct with probability
\(1-O_m(1/\ell_I)\). Given any distinct grades, the
\(m\) oriented path tags \(u(P_j)\) are independent
uniform field elements: the simple expanded original
cycle uses disjoint **base edges** in its different
paths. The \(s\) grade-moment equations have rank
\(s\), so the probability of their simultaneous
vanishing is exactly \(\ell_I^{-s}\).

The ambiguity test remains cheap **conditional on
these equations**. For a fixed cycle path between
consecutive \(B\) clones, any different two-step path
between those clones must contain a base edge not in
the simple expanded cycle. Indeed the path through
the chosen \(A\) middle is unique, and the other
cycle \(A\) neighbours of the two endpoint \(B\)'s are
different for \(m\ge4\). Thus another middle cannot
have both of its required edges in the expanded cycle.
The external edge hash is independent uniform even
after conditioning on all the cycle equations. It has
coefficient \(1\) or \(-1\) in the difference of tags,
so a collision still has probability \(1/\ell_I\).
There are at most \(O_m(d)\) such alternative paths
over all cycle positions. Choose the constant in
\(\ell_I\asymp_m d\) large enough that the union bound
is at most \(1/2\). For the fixed cycle the joint
probability of distinct grades, the \(s\) modular
balances, and full-dictionary nonambiguity is
therefore \(\gg_m \ell_I^{-s}\).

Average over matchings, grades and hashes, and then
freeze **one pair of full dictionaries per actual index**
whose expected matched good cycle count is at least the
joint average. The fixed dictionaries are known in
decoding from the recovered index. As before, a
fixed expanded original cycle can survive the matchings
with probability at most \((C/d)^m\), because all
its middle \(A\) vertices are distinct. Undoing this
last matching selection gives the claimed
\(\gg_m d^{2m}/\ell_I^s\gg_m d^{2m-s}\) genuine original
cycles. This argument uses no lifted spectral bound,
no physical alias range, and no uniform ambiguity claim
on paths not used by the chosen cycle family.
The decoder still uses the **full** true dictionaries:
at a chosen turn the tag distinguishes its path from
all alternatives, not just from other selected cycles.

In particular (5) and (6) hold in this implementation
without the factor \(n^{-\rho s}\), and with no condition
(2) or grade cap. In the conditional exponent comparison
one simply deletes \(-\rho s\). The combinatorial
condition \(s\le\lfloor(m-1)/2\rfloor\) remains: the
holes must be nonadjacent and a consecutive pair of
supplied turns is required to recover the true shift.

For a further actual row refinement, every supplied
\(A\) turn at index \(I\) lies in the one given pair of
\(p\)-rows \(i\) (for its \(u\)'s) and \(j=z_A\bmod p\)
(for its \(v\)'s). Let \(J_{p,q,i,j}\) be this real turn
population, and let \(W_{p,q,j}\) count possible
nonzero \(q^2\)-stride pinned pairs \((z_A,z_B)\) with
\(z_A\equiv j\bmod p\). The exact same reconstruction
at fixed \((p,q,i,j)\) gives the upper
\(M^\eta J_{p,q,i,j}^{v}\); with
\(E_{p,q,i,j}=\sum_I E_I\) over those true indices, the
lower is \(E_{p,q,i,j}^{u}/(W_{p,q,j}^{u-1}V_*^u)\).
This is an actual grouped inequality, without a free
\(P^2\) factor in that group. In total,
\(\sum_{p,q,i,j}J_{p,q,i,j}\ll M^\eta\sum_q J_q\):
each turn has a nonzero actual \(v_+-v_-\) since the
two same-length chords are distinct, so its allowed
\(p\)'s attach from that difference. The \(q\)-label
attaches from its nonzero \(h\). These refinements
do not by themselves give a generic small upper
on the clustered row populations.
