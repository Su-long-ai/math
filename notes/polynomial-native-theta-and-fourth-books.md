# Polynomially many exact native theta branches and genuine fourth books

The [properly conflict-coloured completion graphs](same-native-owner-rainbow-completion-cycles.md)
give more than one bounded rainbow cycle. They contain
polynomial-branch theta graphs with a genuine common exact
native path score. More importantly for the eighth moment,
one can obtain the full same-native fourth lower scale
inside **books** of actual fourth tuples, not just the
lower number of tuples coming from a packing of theta graphs.
Neither structure has yet supplied a sufficient upper.

Keep the source and actual state notation of the linked
note:
\[
 M\asymp n^2,\quad r\asymp Q=n^{1/2+\beta},\quad
 \mu\ll M^\eta n/Q,\quad H\gg M^{-\eta}n^{3+\varepsilon}.
\]
An actual state is \((p,r;x,u)\), at exact nonzero owner
score \(D=f(x)-f(u)\). Its bipartite graph has actual
mates \(y\in[x]_{r^2}\) and \(c\in[u]_{r^2}\), each
part of size at most \(\mu\).
An edge \((y,c)\) has a fixed chosen **genuine**
native completion \((v,d)\), with exact nonzero score
\[
                 V=f(v)-f(d)=f(y)-f(c)-D .                  \tag{1}
\]
All chord types below have nonzero genuine gaps.
Throughout, the six fixed real role colours are disjoint.
Use the adjacent-repeat deletion and divisor multiplicity
from the linked note. Its absolute error
\(O(M^\eta n^2\mu^2)\) is \(o(H)\).
The resulting simple graph edges have total
\(\gg M^{-\eta}H\), and the same-role labels \(v,d,V\)
are each proper at every graph vertex. The original
weights in \([0,1]\) are only used to infer this
unweighted distinct-edge lower after deletion;
no arbitrary signed weight is treated as a positive count.

One may split every state graph into its literal \(y\)-slab
and \(c\)-slab subgraphs, at physical width
\(O(Mn^{-\nu})\) for some fixed \(\nu\ge0\).
Optionally also include the actual own \(p\)-rows of
\(y\) and \(c\). There are \(O(n^\Gamma)\) subgraphs
per state, where \(\Gamma=2\nu\), or \(\Gamma=2\nu+2a\)
with the own rows included at \(P=n^a\).
Without this split use \(\Gamma=0\); without a positive
\(\nu\) no shortness saving is asserted. Both vertex
sets of every subgraph still satisfy the same light cap.
All parameters below have fixed power margins.

## 1. Quantitative dependence on the theta multiplicity

Here is an explicit improvement of the last step of
[Janzer, Theorem 3.7](https://arxiv.org/pdf/2006.01062).
For fixed \(k\ge2\), a graph on \(N\) vertices with \(e\) edges
and symmetric vertex/edge conflict relations of local
bound \(s\) has a conflict-free \(\theta_{k,t}\) whenever
\[
                       e\gg_k s t^2 N^{1+1/k},              \tag{2}
\]
with the fixed-\(k\) lower cutoff on \(N\) inherent in
his regularization lemma. Here \(\theta_{k,t}\) is \(t\)
length-\(k\) paths with the same endpoints and otherwise
vertex-disjoint, with no conflict between any two of
their distinct vertices or any two of their edges.

Indeed write \(C=e/N^{1+1/k}\). Janzer's Lemma 3.3
regularizes the graph with guaranteed density multiplier
\(2C/5\) and almost-regularity constant depending only
on \(k\). The lemma is stated uniformly for \(C\ge1\),
with the size threshold depending on its fixed exponent.
Equations (5) and (6), from his Lemmas 2.1 and 2.2,
then bound the bad portion of closed \(2k\)-walks by
\(\delta_0\ll_k\sqrt{s/C}\).
A bad walk is one with a repeated vertex, a vertex
conflict, or an edge conflict. Fix the two opposite
endpoints by averaging. The ordered pairs of length-\(k\)
walks between those endpoints are exactly the closed
walks in this fibre, by reversing the second path.
Their bad ordered-pair portion is at most \(\delta_0\).

On the finite set \(\mathcal P\) of these walks put
an edge between distinct walks if the pair is bad.
Every diagonal ordered pair is also bad since \(k\ge2\).
If \(m=|\mathcal P|\), the average conflict degree plus
one is at most \(\delta_0 m\).
The elementary independent-set lower
\(m/(\mathrm{avdeg}+1)\) follows, for example, by
choosing each vertex before all its neighbours in a
random permutation and using Cauchy. Hence there are
\(\gg_k\sqrt{C/s}\) pairwise compatible paths.
An independent set of at least two makes each path
itself simple and conflict-free. This replaces Janzer's
random union bound, which would use \(C\gg_k s t^4\).
Neither \(t\) nor \(s\) is hidden in the regularity
constant when using (2).

For the actual graphs, as in the earlier rainbow
note, conflict two edges if they share \(v,d\), or
the exact score \(V\); each conflict removes at most
three edges at any vertex. A fixed mate pair \(y,c\)
is forbidden as a vertex conflict when
\(f(y)-f(c)=D\). This has local bound one by
injectivity. Distinct positions of the same kind
are also guaranteed by vertex simplicity. Thus
\(s=3\) suffices; one can include opposite scores
as a fourth local edge conflict at no exponent cost.

There are at most \(M^\eta n^2 Q n^\Gamma\) actual
subgraphs, since \(p\) attaches from the nonzero
owner gap \(x-u\). Choose fixed **even** \(k\ge2\)
and \(t=\lfloor n^\chi\rfloor\), \(\chi>0\), with
\[
                   2\chi+\Gamma+(1/2-\beta)/k
                                     <\varepsilon .         \tag{3}
\]
Greedily pack edge-disjoint theta graphs in the
literal subgraphs, taking any graph with enough edges
for (2) and deleting only its \(kt\) selected edges.
The ending unused budget is at most
\[
      M^\eta n^2Q n^\Gamma t^2\mu^{1+1/k}
            \ll M^\eta n^{3+\Gamma+2\chi}
                        (n/Q)^{1/k}=o(H).
\]
A fixed small graph is also below that upper for
large \(n\). Hence the packing has
\(\gg M^{-\eta}H/(kt)\) actual theta graphs.
For instance for fixed sufficiently large \(k\),
and with \(\nu=0\) and no own row tag, any
\(\chi<\varepsilon/2\) may be approached with
strict margins.

## 2. Exact common branch score and linked true fourths

Orient each length-\(k\) path from its common actual
\(y\)-endpoint \(w_0\) to its other common actual
\(y\)-endpoint \(w_k\); if the endpoints are instead
both in the \(c\)-part, interchange \(y,c\) and
\(x,u\) and replace \(V,D\) by \(-V,-D\).
For a path's vertices \(w_i\),
write \(V_i\) for its long edge score in the orientation
of (1). The alternating prefix sums from that part are
\[
 \begin{split}
 \sum_{i=1}^{2j}(-1)^{i-1}V_i
        &=f(w_0)-f(w_{2j}),\\
 \sum_{i=1}^{2j+1}(-1)^{i-1}V_i
        &=f(w_0)-f(w_{2j+1})-D .
 \end{split}
\]
Thus every branch has the **same true nonzero native
binary score** \(\Lambda=f(w_0)-f(w_k)\).
All internal even prefixes are different true scores
of the indicated form, and all odd prefixes are
nonzero by the vertex rule. The even-prefix companion
gaps are genuinely multiples of \(r^2\);
if short slabs were retained, their physical lengths
are \(O(Mn^{-\nu})\).
Differences between odd prefixes on distinct
branches at the same step are likewise true
short native mate gaps in the other part.
All long edges in all selected paths are genuinely
disjoint in their \(v,d\) roles and have distinct
actual scores.

Any two branches make an ordered rainbow \(C_{2k}\),
hence an exact long output of \(4k\) distinct roots.
As before, adjacent score differences recover one
ordered pair of real \(y\)-mates and one pair of
\(c\)-mates at divisor cost, then \(D\) and all other
mates from (1), and finally \(x,u\) by the exact
binary score. There is no power loss from \(t\):
an ordered cycle whose edges are specified can belong
to at most one member of the fixed edge-disjoint
packing of its state and slab. Thus there are
\(\gg M^{-\eta}H t\) distinct ordered long outputs.

For any two distinct branches \(A,B\), let
\(\Delta_i=f(w_i^A)-f(w_i^B)\); \(\Delta_0=\Delta_k=0\).
Taking the difference of the actual edge identities
gives
\[
   (-1)^{i-1}(V_i^A-V_i^B)=\Delta_{i-1}-\Delta_i .
\]
For \(2\le i\le k-1\) this is itself a true native-square
fourth tuple on eight distinct roots: two long
completion chords and two genuine mate chords.
The adjacent fourth links share their same mate
chord with the correct orientations, so the resulting
chain is exact, not four unrelated approximate
score intervals. At the two ends the identity is
six-root. For any even \(k\), one can also take
the first edge of branch \(A\), with \(c\)-vertex
\(c_A\), and the last edge of branch \(B\), with
\(c\)-vertex \(c_B\), to get
\[
        V_{\rm first}^A-V_{\rm last}^B
                   +f(c_A)-f(c_B)-\Lambda=0 .
\]
This is another true fourth tuple with two short
native gap roles, since \(c_A,c_B\) are in the
same mate slab and likewise \(w_0,w_k\).
A local ordered output reconstructs its two actual
source records at divisor cost: it supplies their
mates, their long chords, and hence \(D\), the owners
from their true score, and the prime labels by
actual gaps. Each specified source edge belongs to
at most one packed theta. Thus even for these local
outputs one obtains \(\gg M^{-\eta}H t\) genuine
tuples after de-duplication. This lower alone is
too small at the small excess.

## 3. At the full actual fourth lower: two-star books

There is a stronger way to capture the actual fourth
mass with a common short native selector, not requiring
that it belong to theta paths. Continue with the same
proper graphs, and choose \(t_0=\lfloor n^\tau\rfloor\)
where \(\tau+\Gamma<\varepsilon\). Delete all edges
whose \(y\)-vertex degree is less than \(t_0\), and
any entire subgraph with fewer than \(\mu t_0\)
remaining edges. This costs
\(O(M^\eta n^2 Q n^\Gamma\mu t_0)=o(H)\).
Here the first deletion acts only on the \(y\)-vertices,
so it never lowers the degree of a different
retained \(y\)-vertex. These bounds use true graph
edges after multiple-completion collapse, not only
the ambient row capacity.

At a graph with \(e\) surviving edges, ordered pairs
with the same \(y\) cost at most \(\mu e\).
For any first edge and any other \(y'\), at most
a fixed number of incident edges conflict with it
in \(c,v,d\) or the exact signed score; this uses
true proper colours plus bipartite simplicity.
Thus all other forbidden pairs cost \(O(\mu e)\)
as well. Applied over all subgraphs, Cauchy gives
\[
      \sum_{\rm graphs}e^2
               \gg M^{-\eta}\frac{H^2}{n^2Q n^\Gamma},
      \qquad
      \sum_{\rm graphs}O(\mu e)
               =o\!\left(M^{-\eta}\frac{H^2}{n^2Q n^\Gamma}\right)
\]
with appropriate strict-loss margins.
Every remaining ordered pair produces a genuine
eight-distinct output
\[
     V_A-V_B+f(c_A)-f(c_B)=\Lambda,\qquad
                    \Lambda=f(y)-f(y') .
                                                                  \tag{4}
\]
The exact \(D\), owners, prime labels and two source
edges recover from those eight actual output roots,
as in §2. The actual output count, after de-duplication,
is therefore at least
\[
                    \gg M^{-\eta}\frac{H^2}{n^2 Q n^\Gamma}.
                                                                  \tag{5}
\]

Crucially, every such pair belongs to a real book:
extend its two actual edges to two stars of size
\(t\gg t_0\) at the same \(y,y'\), preserving all
chosen labels \(c,v,d\) pairwise distinct across
their combined leaves, and also avoiding exact
score repetitions. A greedy choice works because
each chosen other leaf bans at most one edge per
specified label at any fixed retained star.
The two original edges are kept throughout.
Take \(t\le t_0/10\), for example.
Thus (4) holds for a **complete \(t\)-by-\(t\)**
product, with the same exact actual native score
\(\Lambda\), and the same actual owners and \(D\).
Its two short native roles are \(y-y'\) and
\(c_A-c_B\) when slabs were retained. A star leaf is
the genuine triple \((c,v,d)\) at the fixed real score
\(f(c)+f(v)-f(d)=f(y)-D\), not a candidate merely
congruent modulo \(r^2\).

Within one book the true long differences in (4)
actually give at least \(M^{-\eta}t^2\) distinct values:
they are a fixed translate of the \(t^2\) true nonzero
binary \(c\)-differences, each at most divisor-size
in multiplicity. With the slab split these values
lie in an actual interval of width \(O_f(M^3 n^{-\nu})\)
about \(\Lambda\), for \(f\) fixed. Similarly the
individual long star phase of \(t\) leaves is exactly
a fixed scalar modulation of the conjugate of its
actual \(c\)-endpoint phase, by (1). It inherits the
binary-divisor fourth \(O(M^\eta t^2)\). When the
native derivative is a unit and \(r^4\gg M\),
the actual fixed \(r^2\) cell also has sixth
\(O(M^\eta t^3)\): its exact cubic equality
modulo \(r^4\) first forces its ordinary sum,
after which the signed triple factorization is
divisor-thin. Thus no near-maximal fourth of
an individual long star is inferred. The potential
gain is a genuinely coupled bound across books with
different translated real intervals.

One can extend the same witnesses to many \(y\)
stars in their actual slab if desired: the retained
subgraph has at least \(t_0\) positive \(y\)-degrees
since \(e\ge\mu t_0\) and degrees are at most \(\mu\).
Choose any \(\ell\) such stars including the two
original ones, then choose \(t\) leaves in each
provided \(O(\ell t)<t_0\).
This gives a real complete graph of endpoint
selectors \(f(y_i)-f(y_j)\), each with its own
genuine \(t\)-by-\(t\) book, but does not say all
these endpoint scores are the same.

The book membership (5) strengthens the former
same-native Cauchy lower at essentially its true
scale. It does not count all fourth tuples at that
scale or give an upper for the two simultaneous
translated ternary fibres. In particular the long
theta outputs alone have only \(\gg Ht\) certified
mass, not the larger (5). A next arithmetic task
is to bound the genuine two-star products with
their common short endpoint score (4), without
a short supplied menu for the two absolute
ternary levels.
