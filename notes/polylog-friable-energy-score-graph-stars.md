# Proper score graph stars and a two-low relative dichotomy

2026-12-16 UTC. **Separate residual and bare potentials.**
This does not prove the smooth-energy target.

Fix the original \(y\le(\log X)^{3/2}\). For a real proper
primitive word and a nonzero sum or signed difference score
\(s\), write \(s_B\) for its full old-smooth part.
The native residual weight is \(s_B^a\): if \(G\) is the
product of the two actual internal gcds, then
\(s_B^a=G^a(s_B/G)^a\). Define \(F_R(H)\) as the sum
over proper primitive words of the maximum such weight
of their actual orientations, at physical height \(\le H\).
Use the unrestricted fixed-cutoff envelope
\(K_R=\sup_H F_R(H)/H^\beta\). It is finite for fixed \(y\)
if \(\beta>a\); all meaningful macroscopic comparisons
use \(T\ge X^\delta\) and \(K_R\ge1\).
At most a polylogarithmic number of homogeneous output-height
dyads is needed for the finite stars below. This is not a
bare self-recursion.

## 1. Graph on actual normalized scores

In one fixed sign chart, consider only low-low normalized
rows (at most three actual primitive pair witnesses per score
in the relevant normalized caps). Order such witnesses and
partition into their finitely many ranks, so a graph vertex
within the chosen chart is a specific pair and a given score
has at most one vertex on each book.
For an actual edge, normalized scores are \(u=g A,v=g B\)
with \(g=(u,v)\), \(A,B\) coprime smooth.
Dyad \(A,B\), both shape ratios
\(\lambda=M_{\rm book}/s_{\rm book}\) and actual physical
source height \(H\asymp T\). Write \(r_A=\log_T A,r_B=\log_T B\)
up to dyadic slack and \(\rho=r_A+r_B\).
Within fixed \(g\) and dyads the homogeneous source weights
are comparable since \(s_B=g_B A B\).

We may maintain honest degree dyads \(D_L,D_R\) in the
same subgraph while losing only log powers of weight.
For each fixed \(g\), choose a left degree dyad carrying a
logarithmic fraction, then a right degree dyad in that
subgraph. Its remaining vertex counts are at most respectively
\(O(E'\log T/D_L)\) and \(O(E'/D_R)\).
Peel left degree \(<D_L/(C\log T)\) or right degree
\(<D_R/C\) simultaneously, with \(C\) large fixed; the
total losses are bounded by these thresholds times the
respective vertex counts. Re-pool \(g\)'s over the two
retained degree dyads. Inverse multiplicities below refer
to these genuine bounded degrees, not to a fictitious
uniform law on possible score labels.

## 2. Proper star with an actual common smooth prefix

Fix a left book \(X\) of score \(g A\).
Its distinct right neighbors \(Y,Y'\) have scores
\(g b,g c\), \(b,c\asymp B\), both smooth.
Let \(d=(b,c)\). The two new books
\((c/d)Y,(b/d)Y'\) have the genuine common score \(g bc/d\)
and exactly coprime internal gcds \(c/d,b/d\).
They are a proper word: if they share a root, that root
is divisible by the product of the two scales; the common
score forces the partner of each book to be so divisible,
contradicting primitiveness of the book with the smaller
scale. The distinct scores ensure both scales are not 1.

In the selected shape dyad, the new/old height ratio is
\(O(B/(A d))\). The native residual smooth score ratio
is exactly \(c/(A d)\). With \(k=\beta-a\), the new
homogeneous weight is therefore at least a constant times
\((A d/B)^k\) times the source edge's weight.
Both original right books and their true scores are
recoverable from the output. The old \(g\) is a divisor
of their score gcd, and the old \(X\) is an **actual common
neighbor in the same source subgraph**, at most
\(T^{o(1)}D_R\) choices. This is the important inverse
multiplicity, not the ambient count of smooth \(A\)'s.

When \(D_L\) is polynomial, pick one canonical smooth divisor
of each \(b\) in the band \([L,yL]\) with
\(L=D_L^3/T^\eta\) for a sufficiently small fixed margin
\(\eta>0\). These divisors exist since the actual degree
is bounded by the actual number of smooth scores in
the dyad, and \(L<B\). There are at most
\(T^{o(1)}L^{1/3}\) choices, so positive
pairs-of-pairs give \(\gg D_L^2/L^{1/3+o(1)}\)
comparisons with actual \(d\ge L\), with the self witness
subtracted. Pooling through the genuine inverse gives
the outgoing relative gain exponent
\[
 k(r_A-r_B)+3k d_L-d_R-O(\eta),\qquad d_i=\log_T D_i.
\]
The reverse genuine star gives
\(k(r_B-r_A)+3k d_R-d_L-O(\eta)\).
If **both** degrees are polynomial, one exponent is
strictly positive: the sum is
\((3k-1)(d_L+d_R)-O(\eta)\), and the chosen
\((a,\beta)=(.334,.748)\) have \(k=.414>1/3\).
A direction with degree one must not be supplied
as a formal gain.

## 3. Both-low residual bounds and the remaining gap

For subpower genuine degrees the native low-score diagonal
satisfies, at normalized height \(M\),
\[
 \sum_{\text{low }X} M_X^{-\beta}(s(X)_B)^a
    \ll M^{\mu+o(1)},\qquad \mu=2/3+a/2-\beta>0 .
\]
Indeed in a smooth-score dyad \(S\), there are at most
\(\min(M^{2/3},M S^{-2/3})T^{o(1)}\) actual low books:
the first count is all smooth root pairs; the second
uses at most three witnesses per genuine integer score
and sums actual smooth divisor choices of height \(S\).
The worst smooth score size is \(S\asymp M^{1/2}\).
Factor the two one-book powers, using the native exact
residual kernel \(G^{-k/2}\) and the true max height
shape factor at most 1. Real subpower degrees and the two
normalized caps \(T/B,T/A\) now give weighted normalized
cost \(T^{\mu-(k+\mu)\rho/2+o(1)}\), strictly small at
\(\rho\ge.36\) at the specified parameters.

If the left degree is polynomial and the other subpower,
only the outgoing comparison is guaranteed. If it fails
to save, \(r_B\ge r_A-O(\eta)\) and
\(d_L\le(r_B-r_A)/3+O(\eta)\). Count the actual left
books at height \(T/B\) with smooth score part \(A S\),
where \(S=g_B=T^{\sigma+o(1)}\). The shorter count is
\(\min((T/B)^{2/3},(T/B)(AS)^{-2/3})T^{o(1)}\).
Multiply by the actual supported degree and the
residual tilt \((A B S)^a\), pooling \(g\)'s by the
divisor bound per actual score. Optimizing \(\sigma\)
gives exponent at most
\[
 2/3+a/2+(a/2-1/3)\rho-(a/2)r_A+O(\eta),
\]
with a lower bound when the crossing dyad is absent.
This pays residual source for \(\rho\ge.52\) with a
fixed margin; interchange sides in the opposite case.

For a **bare repeat-only input** \(G^a\), the two-degree
stars above charge to the larger \(F_R\) envelope.
The both-small and the dead-direction remaining cases
instead have bare absolute cost at most
\(T^{2/3+(a-1/3)\rho+O(\eta)+o(1)}\).
Thus **all both-low bare input** pays relative to
the global residual envelope, without supplying a
degree-one vertex a fake runner. Combining this with
the previous [one-low bare estimate](polylog-friable-energy-score-singletons.md#1-one-low-row-one-high-row-a-direct-proper-box-charge)
still does not bound that larger residual envelope
by the bare one. In the native residual potential,
intermediate low-primary one-sided/matching stocks
can still have a polynomial smooth factor in their
real unit score. No global theorem is proved.

[Development exact regression](https://github.com/Su-long-ai/math/actions/runs/49734946069/job/153209679466)
checks true scaled primitive stars in both signs,
shared actual score prefixes, and the rational cut margins.
