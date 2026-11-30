# A crossed product above n forces both axes truly open

The [four-contact inverse](independent-cross-prime-four-contact-inverse.md)
can use a crossed product \(qs>n\) even though each of its
two crossed primes is of order near \(\sqrt n\). The correct
replacement for an unavailable \(n/(qs)\) light cap is
positive deletion of actual score-cell collisions (and, optionally,
squared-root-cell collisions). This
forces **both** crossed primes to be open, not just a
classification into four possibilities. It also yields
a power-size fully labelled family of vertex-disjoint
actual blocks at a single exact score.

Work with any fixed integral cubic \(f\), with \(A\subset[1,M]\),
\(M^\sigma\le n\le M\) for fixed \(\sigma>0\) (including
\(n\asymp\sqrt M\)), and
\(T_8=\int|\sum_{x\in A}e(\alpha f(x))|^8\ge n^{5+\delta}\).
Discard the bounded head so that \(f\) is injective, its score
has one nonzero sign, and the depressed affine coordinates
have one nonzero sign. Eighth-norm Minkowski leaves \(T_8\)
unchanged up to a \(1+o(1)\) factor. Let \(P=n^a,Q=n^b,S=n^c\).
The following strict inequalities suffice:
\[
\begin{gathered}
 0<a,\qquad b+c>1,\qquad a+b<1,\qquad a+c<1,\\
 2a<1+\delta,\qquad a+b+c<1+\delta,\qquad
 b,c<\tfrac12+\tfrac{\delta}{2}.
\end{gathered}                                                   \tag{1}
\]
One can take \(a>0\) arbitrarily small and
\(b,c>1/2\) arbitrarily close to \(1/2\), so long as
all margins stay fixed. Choose the three actual primes
\(p,q,s\) in full-order dyadic prime families with respective scales
\(P,Q,S\), taking distinct primes. Write
\[
                    \gamma=1+\delta-a-b-c>0.
\]
Then the true mixed mass is
\[
             \gg_\delta T_8/(P(\log n)^{O(1)})                \tag{2}
\]
with both \(q\nmid d\) and \(s\nmid d\), the full public
predicate, and actual unequal nonzero resultants. More
precisely the first (inner) block \((x,y';y,x')\) has
\[
 d=f(x)+f(y')-f(y)-f(x')\ne0,\qquad p\mid x-y,\ y'-x',
 \qquad q\mid x-x',\qquad s\mid y'-y.                         \tag{3}
\]
The nonzero crossed \(q\)-, \(s\)-lengths are marked
independently. The *other* crossed length is a unit at
each respective prime. No claim of valuation one on the
marked crossed length is needed. No permutation condition on
\(f\) modulo any of the three primes is imposed.

There is a single actual fully locked tuple \((p,q,s,d)\)
for which \(\gg M^{-\eta} n^\gamma\) such **inner** blocks
are mutually vertex-disjoint, with distinct actual
resultants, for every fixed \(\eta>0\). The pairwise
coupled public predicates for two blocks in this extracted
family are not asserted; (2) was a comparison with the
original outer coefficient. All actual roots in the family
have different squared \(qs\)-cells and different score \(qs\)-cells.
Thus, for any fixed small exponent loss \(\xi>0\), one may obtain
\(n^{\delta-\xi}\) actual disjoint blocks by taking
\(a,b+c-1\) sufficiently small in advance.

## 1. Replacement for the light \(qs\)-cap

For fixed \(q,s\), let \(D_{q,s}\) consist of those
\(x\in A\) with a distinct actual mate \(y\in A\) such that
\(f(x)\equiv f(y)\bmod qs\) or \(x^2\equiv y^2\bmod qs\).
It is important to take this bad set on the original input,
not on an adaptive selection later. For each fixed positive
\(x\ne y\), both \(f(x)-f(y)\) and \(x^2-y^2\) are nonzero
integers of polynomial height. Each has \(O_{f,b,c}(1)\)
prime divisors in either of the marked polynomial-size bands.
Consequently a fixed root belongs to at most
\(O_{f,b,c}(n)\) such bad sets. Expanding the positive exact
eighth norm and charging just one prescribed slot gives
\[
           \sum_{q,s}\|F_{D_{q,s}}\|_8^8
                      \ll_{f,b,c} n T_8.                       \tag{4}
\]
The number of label pairs is \(\gg QS/(\log n)^2\).
Since \(QS\gg n\) with a fixed power gap, for all but a
power-small fraction the omitted eighth norm is
power-small compared to \(T_8\).

Intersect this deletion with the common retained sets
of the [four-contact inverse](independent-cross-prime-four-contact-inverse.md).
One can include the ordinary light caps at \(p,q,s,pq,ps\),
and unit roots. These are precisely the single and
pair-product caps used in its raw count and repeated-slot
pruning. In particular its only raw first-block choices
are \(x\), its \(p\)-mate \(y\), its \(q\)-mate \(x'\), then
\(y'\) in a prescribed \(ps\)-cell. Thus the raw total
over all labels is still \(\ll M^\eta n^4/P\).
The \(qs\)-cap (and the one with scale \(PQS\)) is
not needed: on these retained sets both \(x\mapsto f(x)\bmod qs\)
and \(x\mapsto x^2\bmod qs\) are simply injective. The former,
not the latter, is what allows an arbitrary fixed cubic.
The deletion costs from \(p\) and
the pair caps are combined with (4) using the eighth-norm
triangle inequality and the independent p-label count.
All strict quantitative error inequalities of the base
positive splitting and its public pruning are exactly
among (1), with \(b+c<1\) removed. This proves (2) for
actual retained four-distinct inner and outer blocks.

## 2. Why neither crossed prime can divide the level

If \(q\mid d\), its actual crossed contact \(q\mid x-x'\)
and the exact scalar identity imply \(f(y')\equiv f(y)\bmod q\).
The other actual contact in (3) gives \(y'\equiv y\bmod s\),
hence also \(f(y')\equiv f(y)\bmod s\). This contradicts
score \(qs\)-injectivity for the two distinct roots.
The same argument reverses \(q,s\) and the two crossed edges.
This does not need depth information or an estimate on
the distribution of exact levels. In particular the cases
of exactly one closed axis and of both closed axes are
**absent** in this retained inverse, despite their genuine
existence at smaller crossed product.

## 3. Exact residue transport forces low one-root degree

At a fixed common \(p,q,s,d\), any actual root supplied
in one of the four roles determines its mate on the
same crossed edge up to at most one choice in the retained
set. For example, with \(x\) prescribed the other top
endpoint must satisfy
\[
 f(x')\equiv f(x)\pmod q,\qquad
 f(x')\equiv f(x)-d\pmod s.
\]
The first is a consequence of the true length contact at
\(q\), and the second follows from the actual bottom
\(s\)-contact. CRT pins a unique **score** class modulo
\(qs\). If the class has any actual representative, it has
at most one by the retained score injectivity. For \(x'\)
use \(+d\); for \(y\) or \(y'\) interchange \(q,s\).
With that second actual root known, the remaining signed
binary cubic-score difference is a fixed nonzero integer.
It has \(M^{o(1)}\) lifts by the actual gap divisor and a
quadratic equation; if zero there are no four-distinct
lifts. Thus a prescribed actual root has only \(M^{o(1)}\)
completions at any fixed exact label and level, allowing
all four role choices. This stronger bound holds without
assuming the total ordinary defect is small.

For comparison at the mean level, any list of \(J\)
actual roots selected after the first true block and labels
costs \(O(M^\eta J n^4/P)\) in the fully labelled square
sum. The same inequality holds for \(J\) prescribed
squared or score \(qs\)-cells, because each contains at most
one retained actual root. The first-block budget here is the
raw count; the argument does not use role-coloring.

Cauchy with the full label \((p,q,s,d)\) gives
\[
 \sum_{p,q,s,d\ne0} K_{p,q,s}(d)^2
            \gg_\delta T_8/(P^2QS(\log n)^{O(1)}),              \tag{5}
\]
because \(p\) divides the actual nonzero level, so the outer
square norm costs only \(O_\delta(QS)\) times \(T_8\),
as in the base inverse. Dividing (5) by the raw sum
forces some full label of size \(\gg M^{-\eta} n^\gamma\).
Then greedily keep one block and remove all blocks meeting
its four actual roots, or with its same genuine resultant.
The first loss per step is \(M^{o(1)}\) by the transport
argument. The second is \(M^{o(1)}\) by the existing
[fixed-resultant bound](fixed-resultant-shapes.md) at the
same exact level. This proves the claimed power-size
family. It also upgrades the earlier
[fully labelled overlap argument](full-label-vertex-disjoint-four-contact-mean.md):
there is no need to bound a shared-root six-root
moment at these parameters.

The independent outer \(m\)-stride extension is still
available with its strict error margins: its squared lower
loses \(L^2\), \(L=n^\kappa\), once \(m\) is also locked,
while the raw sum changes by at most a divisor factor
because \(m\mid d\ne0\). Hence the conclusion with exponent
\(\gamma-2\kappa>0\) remains. There is no new actual
\(m\)-contact on the inner lengths in this variant.

For a small arithmetic check without field permutations,
use \(f(x)=x^3+x\) and \((p,q,s)=(5,7,11)\). The block
\((x,y',y,x')=(1,28,6,8)\) has true marked gaps \(-5,20\)
at \(p\), \(-7\) at \(q\), and \(22\) at \(s\).
Its score is \(21240\), a unit at both \(q,s\); its
four score residues modulo \(77\) are \(2,35,68,58\).
The image sizes of \(f\) at \(7,11\) are \(5,7\), so
neither map is a permutation. This just checks the local
reasoning, not the asymptotic lower.

## 4. The actual crossed score lift must also spread

For each genuine block, write its top crossed score
\(c=f(x)-f(x')\). The whole ordinary defect
\(H=(x-x')+(y'-y)\) is coprime to \(qs\) because each
crossed prime divides only its own marked gap.
At a fixed \((p,q,s,d)\), all top scores are in
**one** CRT class,
\[
                    c\equiv0\bmod q,\qquad c\equiv d\bmod s.
\]
Each prescribed true value of \(c\) has only
\(O_\eta(M^\eta)\) completions: complete both nonzero
actual crossed scores \(c,d-c\) by the binary divisor
count, then check the other restrictions. Therefore
the same budget \(O(M^\eta Jn^4/P)\) as in §3
removes any list of \(J\) actual crossed scores of a
second block specified after the first, including an
adaptive interval of normalized crossed lifts
\(c/(qs)\) containing at most \(J\) allowed values.
In a rich fibre greedy removal gives
\(n^{\gamma-\beta-o(1)}\) mutually root-disjoint,
distinct-resultant blocks whose actual top scores
are pairwise separated by more than \(qs\,n^\beta\)
for any fixed \(0<\beta<\gamma\). This is spread of
integer scores after complementary residue transport,
not merely separation of CRT cells.

[Finite checks](../experiments/forced_both_open_score_cells_checks.py)
include a fixed cubic whose score map does not
permute one or both of the actual crossed fields;
the same genuine combined score transport still works.

**Limit.** This is a stronger inverse, not a global
upper. In particular a power-size vertex-disjoint family
with a common exact scalar can still have high ordinary
and square carries. The deterministic transport pins
mates only *after* the common nonzero scalar and both
marked axes are supplied; it is not an assertion of
an unweighted \(M^\eta n^5\) bound.
