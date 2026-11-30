# A theta between a real endpoint and a full crossed colour, at one exact level

**Necessary structure with exact integer reconstruction; no generic
mean bound.** Unlike the [two-endpoint rainbow transfer](quantitative-disjoint-cycle-transfer.md),
the two parts here are *one actual root role* and *one full colour
\(c=(q,s)\)*. Therefore every internal root step genuinely changes colour
at a common actual root, while every internal colour step reuses the two
true marked primes at two different actual roots. We do not identify a
colour with an individual prime.

Use the [paired both-open heavy fibre](paired-both-open-four-exclusive-primes.md#a-hierarchy-many-disjoint-colours-each-itself-a-rich-exact-fibre).
Write \(M^\sigma\le n\le M\) and take its original polynomial-density
parameters \(P=n^\alpha,Q=n^{b_1},S=n^{b_2}\), with
\(\epsilon_0=b_1+b_2-1>0\) arbitrarily small compared to the putative excess
\(\delta>0\) in \(T_8\ge n^{5+\delta}\). At a single exact \(p,d\ne0\)
there are \(K\ge n^{1+\delta-\alpha-\xi}\) actual blocks of rich full colours,
up to an arbitrarily small power loss, by its heavy-fibre pruning. We use
this large original fibre, not the much smaller disjoint sampled subfamily.
One block has \(U=f(x)-f(x'),\ V=f(y')-f(y),\ U+V=d\), both nonzero;
\(q\mid x-x'\), \(s\mid y'-y\), so \(U=0\bmod q,\ U=d\bmod s\).
As elsewhere take the monotone, common-sign tail; use the fixed integral
depression and its scaled level when needed for binary sum counts.

## 1. A graph in which three auxiliary actual roles are all locally proper

First randomly partition the *original actual root set* into four role
classes and fix one partition retaining at least \(4^{-4}K\) blocks in
the indicated order. In particular the chosen top role \(x\) can never
equal any auxiliary root of any other retained edge. Construct a bipartite
graph of observed pairs \((x,c)\), keeping one actual block
\(B_e=(x,x'_e,y_e,y'_e)\) per pair. The full-colour
[real-root transport](forced-both-open-supercritical-crossed-product.md)
gives only \(O_\eta(M^\eta)\) choices per \((x,c)\), and likewise with any
other single root role prescribed. There are at most
\(N\ll n+QS\ll n^{1+\epsilon_0}\) graph vertices.

Thin once more so that each of \(x'_e,y_e,y'_e\) is a proper edge label
on incident edges, and inside each colour any two retained \(U\)'s
differ in absolute value by at least \(qs\,n^\beta\) (small fixed \(\beta>0\)).
At a fixed graph root \(x\) and a fixed value of one auxiliary role
there are only \(M^{o(1)}\) incident edges: the two distinct known
actual roots leave an exact opposite-sign *nonzero* binary difference
(if zero it repeats a root), or a same-sign binary sum, with divisor-many
completions. For a depressed odd cubic the latter factors by the ordinary
sum, which is nonzero in common-sign coordinates; the prescribed
normalized polynomial sum itself is nonzero on the chosen sign tail.
A fixed ordinary pair sum leaves a nonconstant quadratic. The nonzero
difference is treated by its ordinary difference in the same manner.
The two true labels divide the real nonzero ordinary gaps, so have only
divisor-many choices. At a fixed graph colour and a fixed auxiliary
label use full-colour transport again. For the extra spacing, in one
colour all possible scores occupy one \(qs\)-cell; at fixed \(U,d\)
both binary scores are known nonzero and have \(M^{o(1)}\) completions.
Consequently each edge has only \(O_\eta(n^\beta M^\eta)\) forbidden
incident edges in total. Greedy independence retains a simple graph with
\[
 E\gg_\eta M^{-\eta} n^{1+\delta-\alpha-\xi-\beta}.
\]
In all subsequent claims choose a fixed odd \(k\ge3\) and the parameter
losses such that
\[
 1+\delta-\alpha-\xi-\beta-\text{loss}>
                  (1+\epsilon_0)(1+1/k).                            \tag{1}
\]
This is possible by choosing the indicated losses first sufficiently
small and \(k\) sufficiently large. Thus \(D_0=E/N\) exceeds \(N^{1/k}\)
by a fixed power of \(n\).

## 2. Power-many actual internally disjoint paths, with a prime sunflower

Use the vertex-splitting proof of the
[quantitative transfer](quantitative-disjoint-cycle-transfer.md#a-density-preserving-count-of-disjoint-cycles):
delete vertices of degree below \(D_0/2\) (at most \(E/2\) edges lost),
then partition each surviving incident list on each side into groups of
size comparable to \(D_0\), producing \(O(N)\) clone vertices, maximum
degree \(O(D_0)\), and average degree \(\gg D_0\). Edges lift bijectively.
Two clones conflict if they represent the same original vertex (including
equality); at a fixed clone there is at most one neighbour above any
specified original. Edges conflict if one of their three auxiliary
roots agrees; this has local conflict multiplicity at most three.

By [Janzer, Lemmas 2.1 and 2.2 and the path sampling proof of Theorem 3.7](https://arxiv.org/pdf/2006.01062),
the proportion of bad homomorphic \(2k\)-cycles in the clone graph is
\[
 \ll_k \sqrt{D_0}\,N^{1/(2k)}\operatorname{hom}(C_{2k})^{-1/(2k)}
 \ll_k (N^{1/k}/D_0)^{1/2}\ll n^{-\lambda}
\]
for some \(\lambda>0\). Here bad means any repeated original vertex or
conflicting auxiliary labels; the adjacency spectral-radius bound gives
\(\operatorname{hom}(C_{2k})\gg_k D_0^{2k}\). Condition on an opposite
pair of clone vertices for which the fraction of bad concatenations is
at most this bound, weighting pairs by the square of their number of
length-\(k\) walks. Sample \(t=\lfloor n^{\lambda/3}\rfloor\) independent
uniform walks between this fixed pair. Each inter-walk concatenation
has that same conditional bad probability; a union bound over the pairs
gives a choice with none bad. Thus there are \(t\) length-\(k\) paths
with pairwise disjoint interiors even after projecting to original
vertices, and every auxiliary actual root on their union is distinct.
The common endpoints on projection are one genuine \(x_*\) and one
genuine full colour \(c_*=(q_*,s_*)\), because \(k\) is odd.

Let \(S_\gamma\) be the set of individual primes used by all the colours
of path \(\gamma\). It has size at most \(k+1\). Among paths with the
same set at most \((k+1)^2\) occur: each has an internal colour, no such
ordered pair of primes repeats across paths, and there are boundedly many
pairs from that fixed set. Pass to distinct sets of a common cardinality
\(m\le k+1\). The finite sunflower lemma (more than \(m!(r-1)^m\)
distinct \(m\)-sets suffice) gives \(\gg_k t^{1/(k+1)}\) paths with
common prime core and mutually disjoint petals. For completeness the
lemma follows by induction on \(m\): either \(r\) sets are disjoint or
a maximal disjoint subfamily has a union of size at most \(m(r-1)\)
hitting all sets; choose one element appearing in more than
\((m-1)!(r-1)^{m-1}\) of them, remove it and apply induction.
The terminal primes belong to the core. At most \((k+1)^2\) paths
use any other **internal full colour** wholly contained in the core
(disjointness of internal colour vertices). Discard these paths.
On the remaining polynomial-size family each internal colour has at
least one genuine prime private to its path. This does *not* make all
\(q\)'s or all \(s\)'s different, or force distinct primes between
different colours on the same path.

## 3. Exact score propagation and the real CRT height budget

Write a path \(x_0=x_*,c_1,x_1,\ldots,c_m,x_m,c_*\), where
\(m=(k-1)/2\). At \(c_j\) let the two edges have top mates
\(u_j=x'_{(x_{j-1},c_j)}\), \(v_j=x'_{(x_j,c_j)}\) and top scores
\(U_j^-,U_j^+\), respectively. Then, **over the integers**,
\[
 U_j^--U_j^+=q_js_j t_j,\quad |t_j|\ge n^\beta,\qquad
 f(x_{j-1})-f(x_j)=q_js_jt_j+f(u_j)-f(v_j).
\]
At any shared root \(x\) between consecutive different colours its
two true blocks satisfy the exact six-root relation
\(f(x'_{\rm prev})-f(x'_{\rm next})=V_{\rm prev}-V_{\rm next}\).
Thus these are genuine alternations of exact-level and reused-modulus
constraints, not a list of virtual roots. In particular if \(u_*\) is
the final top mate and \(U_*\) its true score, every path satisfies
\[
 f(x_*)=f(u_*)+U_*+\sum_{j=1}^m(q_js_jt_j+f(u_j)-f(v_j)),
 \qquad U_*=0\bmod q_*,\quad U_*=d\bmod s_* .
\]
A closed walk made of two such paths has the corresponding common
left side and common terminal \(qs\)-cell, not generally identical
individual lifts.

There is an actual **height reconstruction with partial root exposure**.
For each path look only at its first top mate \(u_\gamma\) and first
colour \((q_\gamma,s_\gamma)\). Two different integers are encoded:
\[
 x_*=u_\gamma\bmod q_\gamma,\qquad
 B_*=f(x_*)-d=f(u_\gamma)\bmod s_\gamma. 
\]
If the distinct available \(q\)'s have product exceeding the
original height range, a bounded number of these first observations
already determines \(x_*\) exactly. If the \(s\)'s have product
exceeding the known range of \(B_*\), they determine \(B_*\) exactly.
For fixed \(f\) these ranges are \(O(M)\) and \(O_f(M^3)\);
for an affine record with drifting polynomial-height coefficients
use \(O(M)\) and \(M^C\) for the fixed normalization exponent \(C\).
Indeed each prime in its dyadic band is \(\gg n^{b_i}\), so fixed
\(r_q>1/(\sigma b_1)\) distinct \(q\)'s, or
\(r_s>C/(\sigma b_2)\) distinct \(s\)'s (use \(C=3\) for fixed \(f\)),
respectively suffice for large \(n\). All first full colours are
distinct, so at least one of these alternatives holds on the
power-size family. If both hold,
both \(x_*\) **and \(d\)** are recovered without first being given
the level. If \(d\) was supplied, either alternative recovers \(x_*\)
on the monotone tail: knowing \(B_*\) gives \(f(x_*)\) exactly,
without requiring the cubic to be a permutation modulo the primes.
Once \(B_*\) is known, the bottom score on **every** first edge is
\(f(u_\gamma)-B_*\ne0\), so both missing bottom roots there have only
divisor-many choices per edge. One may also recover each first colour
up to divisor-many possibilities from the other complete actual block
incident to that first colour along its path: its two nonzero ordinary
gaps supply the two primes, without using the unknown \(x_*\).

This is conditional on the named top mates and labels (or the neighbouring
complete blocks used to enumerate them), not a free saving for all paths.
For example, on any fixed number of selected paths, with level and
remaining actual data already exposed and enough distinct first primes,
one can omit the common anchor and all the first-edge bottom pairs and
complete them in \(M^{o(1)}\) ways. The first mates are still spent;
the unobserved internal colours and unrelated auxiliary values have
not been counted at the target scale. No contradiction, or generic
upper for the total number of these labelled configurations, follows
from the reconstruction alone.
