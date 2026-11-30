# A target-scale inverse for true prime-stride cubic chords

Let \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|\asymp\sqrt M\),
\(F(\alpha)=\sum_{x\in A} e(\alpha P(x))\), and
\(T=\int_{\mathbb T}|F|^8\), for a fixed integral cubic \(P\).
Work on its injective tail; finitely many positive exceptional
roots can be removed at absolute cost \(O_{P,\eta}(M^\eta n^5)\),
by fixing the exceptional slot, choosing five other roots,
and using the divisor bound for the remaining positive pair
with prescribed sum of cubic values. The latter is the
depressed-cubic sum factorization, with the finitely many
special pair sums handled separately. One can equivalently
state the following for pure cubes without this initial cut.

This sharpens the existing
[near-maximal prime-stride inverse](independent-prime-stride-inverse.md):
the assumption here is a fixed power excess over \(n^5\), not
a moment near \(n^6\). The extraction at \(p\) near \(\sqrt n\)
keeps the same \(A\) and actual integer levels. It uses a
positive collision count to remove heavy root residues without
assuming a pointwise large-amplitude set survives those removals.

## 1. What is forced by a target-scale excess

Fix \(0<\delta<1/4\), put \(P_0=n^{1/2+\delta/8}\),
and suppose \(T\ge n^{5+\delta}\).
In the narrow range \(p\asymp P_0\) there are \(\gg P_0/\log n\)
good primes. For pure cubes one may restrict to
\(p\equiv2\bmod3\). For each good prime keep only root residue
classes modulo \(p\) of size at most
\(B_0=\lceil n^{1+\epsilon}/P_0\rceil\), where one can take
\(\epsilon=\delta/100\). For pure cubes also discard residue zero.

There are at least \(n^{1+\delta/2}\) **distinct exact nonzero
integer levels** \(d\), each with \(|d|>n^{1+\delta/2}\),
admitting two distinct such primes \(p,q\) and at least
\(\lfloor n^{\delta/2}\rfloor\) mutually endpoint-disjoint
actual representations on each side
\[
 d=(P(x_1)-P(y_1))+(P(x_2)-P(y_2)).
\]
These representations are distinct across both sides as well,
each uses four distinct roots, all of its roots lie in the
retained light residues for its own prime, and both of its
true nonzero lengths are divisible by its own prime.
For pure cubes, **at least one side** can in addition have
neither of its two lengths, nor either of its two actual
scores, divisible by the other prime, for every representation
chosen on that side. The primes can vary with \(d\). No
assertion of two-sided privacy is made.

### Weighting the root deletion by the actual eighth moment

Write \(A_p\) for the retained roots and \(B_p=A\setminus A_p\).
Let \(W_p\) and \(W_{pq}\) count true ordered nonzero ordinary
differences divisible by \(p\) or \(pq\), respectively, before
any deletion. Each length has only \(O(1)\) prime factors in
this range. Thus
\[
 \sum_pW_p\ll n^2,\quad \sum_{p\ne q}W_{pq}\ll n^2,\quad
 \#\{p:x\in B_p\}\ll 1+n/B_0\quad(x\in A).
 \tag{1}
\]
The last inequality sums, over primes, the number of other
actual roots congruent to \(x\); a heavy class consumes at least
\(B_0\) such roots, and in the pure-cube case a positive root
belongs to only \(O(1)\) deleted zero classes.

The eighth norm of \(F_{B_p}\) exactly counts the true
eight-root collisions with every slot in \(B_p\).
For every original collision, check just one slot in (1).
Summing counts, not amplitudes, gives
\[
 \sum_p\int |F_{B_p}|^8\ll (1+n/B_0)T.                 \tag{2}
\]
Since \(1+n/B_0=o(P_0/\log n)\), all but a vanishing fraction
of primes satisfy \(\int|F_{B_p}|^8\le 2^{-16}T\). Also discard
\(o(P_0/\log n)\) primes with \(W_p>n^{2+\epsilon}/P_0\).
Among the remaining ordered prime pairs, discard identical
primes and those with \(W_{pq}>n^{2+\epsilon}/P_0^2\). These
lose a vanishing fraction by (1), since \(\epsilon>0\).

### Genuine mixed energy at the same true level

The divisor bound for a nonzero cubic difference gives
\(D=\sup_{v\ne0}\#\{(x,y)\in A^2:P(x)-P(y)=v\}\ll M^\eta\).
Use a sufficiently small \(\eta\) that \(D\ll n^\epsilon\).
Put \(r_p(v)\) for the nonzero chord coefficients using
\(A_p\) and lengths divisible by \(p\), and
\(U_p=\sum_v r_p(v)e(\alpha v)\), a real function by symmetry.
There is an actual positive bank
\[
 U_p+|A_p|
    =\sum_{c\bmod p}|F_{A_p\cap(c+p\mathbb Z)}|^2
    \ \ge\ |F_{A_p}|^2/p.                             \tag{3}
\]
On \(|F_{B_p}|\le |F|/2\), the right side is at least
\(|F|^2/(4p)\). For any retained pair \(p,q\), at most
\(2\cdot 2^8\cdot2^{-16}T\) eighth-moment mass violates one
of these two comparisons. Also \(\int|F|^4\ll(D+1)n^2\),
so \(|F|^2<16P_0n\) up to a sufficiently large fixed factor
contributes \(O((D+1)P_0^2 n^4)=o(T)\). On the common good
sector, \(U_p,U_q\gg |F|^2/P_0\). Writing \(R_p=r_p*r_p\)
and using the exact single integer parameter gives
\[
 \sum_d R_p(d)R_q(d)=\int U_p^2U_q^2
                    \gg T/P_0^4.                    \tag{4}
\]
All variables here are actual endpoints. The Fourier
identity does not replace equality by a congruence.
The aggregate over retained pairs is \(\gg
T/(P_0^2(\log n)^2)\).

### Pruning and disjointness

Every \(R_p(d)\) is at most \(DW_p\); all its support has
\(p\mid d\), and \(\sum_d R_p(d)\le W_p^2\).
For \(d\ne0\) there are only \(O(1)\) eligible primes.
The aggregate of \(|d|\le X=n^{1+\delta/2}\), including zero,
is at most
\[
 O\!\left(D^2 n^4(1+X/P_0^2)\right),
\]
by the support \(pq\mid d\), the pointwise \(DW_p\)
bounds and (1). This is \(o(T/(P_0^2(\log n)^2))\).

A repeated endpoint inside a \(p\)-side block groups its
remaining roots into the same light class, giving at most
\(O(B_0 W_p)\) such blocks in total over all levels. For
nonzero levels the aggregate mixed contribution of repeats
on either side is at most
\[
 O(D B_0\max_q W_q \sum_p W_p)
           \ll n^{5+3\epsilon}/P_0^2 .
\]
Here the bounded choices of the other prime hold for the
actual level. Both sides can thus be cleaned of repeats.
Remove terms where either cleaned count falls below
\(L_0=n^{1+3\delta/4}/P_0\); their aggregate is
\(O(L_0\sum_p W_p^2)\ll n^{5+3\delta/4+\epsilon}/P_0^2\).
These costs are all smaller by a fixed power.

For pure cubes with the stipulated prime class, \(q\mid
P(x)-P(y)\) iff \(q\mid x-y\). If one \(p\)-chord is also
\(q\)-divisible at a level \(d\) divisible by \(q\), both
are, hence both lengths are \(pq\)-divisible. Write
\(R_{pq}\) for the pair-score count of all such \(pq\)-stride
chords, even without lightness. The mixed mass where both
picked blocks are fully shared is bounded by
\[
 \sum_{p\ne q}\sum_d R_{pq}(d)^2
  \ll D\sum_{p\ne q}W_{pq}^3
  \ll n^{6+3\epsilon}/P_0^4
  =o\!\left(T/(P_0^2(\log n)^2)\right).
\]
If on **both** sides fewer than half of the cleaned blocks
are private, their full product is at most four times
\(R_{pq}(d)^2\); discard these terms altogether. Each
remaining pair and level now has at least half its cleaned
count private on one side. No inference of privacy on both
sides uses this estimate.

The surviving upper per nonzero \(d\) is
\(O(D^2(\max_p W_p)^2)\ll n^{4+4\epsilon}/P_0^2\),
since only boundedly many prime pairs divide it. Thus
the number of distinct levels is
\(\gg n^{1+\delta-4\epsilon}/(\log n)^2\).
At a fixed level each specified root lies in at most
\(O(DB_0)\) blocks on a given side: choose its role and
other chord endpoint in the same light residue class,
then complete the other nonzero score by the divisor bound.
Starting from at least \(L_0/2\) blocks on each side, greedy
selection on both sides together yields a constant times
\(L_0/(DB_0)\gg n^{3\delta/4-2\epsilon}\) mutually
endpoint-disjoint actual blocks on each side. For large
\(n\) these inequalities imply the claimed lower counts.

## 2. A norm reduction and the concrete missing upper

There is also a short unconditional numerical reduction.
Before root deletion, let \(U_p\) range over all true
nonzero \(p\)-stride chords from \(A\) and let
\(E_p=\int |U_p|^4\), \(B=\int |F|^4\). For any \(m\) primes
in \([P_0,2P_0]\) at a polynomial scale, (3) and Minkowski give
\[
 \left(\sqrt T/(2P_0)-n\sqrt B\right)_+
       \le \big(\int |F|^4 U_p^2\big)^{1/2}.
\]
If \(R\) is the unrestricted coefficient sequence of
\(|F|^4\), the integral here is
\(\sum_{p\mid d} R(d)R_p(d)\). By Cauchy its square is
at most \(E_p\sum_{p\mid d}R(d)^2\).
The zero level \(R(0)=B\) must be counted for every
prime; a nonzero level has only boundedly many of them.
Summing the first squared inequality and applying Cauchy
in the primes yields
\[
 m\left(\sqrt T/(2P_0)-n\sqrt B\right)_+^2
 \ll (T+mB^2)^{1/2}\Big(\sum_p E_p\Big)^{1/2}.
\]
If \(T\) dominates both terms \(P_0^2 n^2 B\) and \(mB^2\)
by sufficiently large constants, rearrange; otherwise those
terms are the bound. In full,
\[
 T\ll P_0^2 n^2 B + m B^2
               +\frac{P_0^4}{m^2}\sum_p E_p.           \tag{5}
\]
At \(P_0\asymp\sqrt n\), an estimate
\(\sum_pE_p\ll M^\eta n^4\) over a set of
\(\gg P_0/\log n\) primes would prove the fifth scale.
For primes with \(W_p\ll M^\eta n^2/P_0\), the
sufficient individual bound is \(E_p\ll M^\eta W_p^{7/3}\)
(up to harmless floors), far weaker than Sidon-scale energy.
Conversely a fixed power target excess and a typical
\(\sum_{p\mid d}R(d)^2\ll M^\eta(T/P_0+B^2)\)
force \(E_p\gg M^{-\eta}T/P_0^3\) above the diagonal threshold.

This is a concrete missing estimate at critical density,
not a proof of it or a reduction of all other densities.
[Finite exact checks](../experiments/target_scale_prime_stride_checks.py)
cover the true level support, heavy-row mass count, and shared-prime switch.
The known [sharp curved-gap lift](cubic-gap-curved-chord-energy.md)
controls the joint label, not this scalar projection.
The earlier [modular concentration construction](compressed-prime-cubic-modular-obstruction.md)
obstructs a different (larger) isolated prime scale and a
modular rather than integer estimate. It does not refute
(5)'s prospective averaged integer upper.
