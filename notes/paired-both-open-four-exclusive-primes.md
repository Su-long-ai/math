# Two both-open blocks with four exclusive cross primes

**Structural reduction, not an upper.** The [record-long primitive both-open inverse](record-primitive-both-open-reduction.md) can put true near-square-root crossed primes on **both** blocks of the same exact octuple, not only on the first. Keep the small own prime \(p\) in Cauchy but sum over the two crossed labels before squaring. The two pairs of resulting crossed primes must be disjoint in a record, and the complete actual block resultants have a small gcd. This is a different projection of the same mixed lower than the [common displacement norm](both-open-crossed-displacement-norm.md), which keeps \(q,s\) the same and therefore cannot use the record common-divisor exclusions at the same cost.

Use the record setup and common monotone piece \(A\), height \(M\), \(n=|A|\), and exact eighth count \(T\) of that piece. The full original record count is \(O(T)\) by the choice of piece. As there, \(n\ge M^\sigma\), \(T\ge n^{5+\delta}\), and for a prescribed small \(\kappa>0\) the unweighted bad record count is \(O_\epsilon(T M^{-c})\) for a fixed \(c>0\). The bad families include a pair of actual roots closer than \(M^{1-\kappa}\); any common primitive scalar divisor at least \(M^\kappa\) on disjoint opposite-sign chords; and any preset allowed tiny score bands. Choose the same near-square-root \(q,s\) bands as before, with \(q,s>M^\kappa\) and \(a>0\) for \(P=n^a\) even smaller, say \(2a<c/4\) and \(2a<\delta/4\).

For each label define \(K_{p,q,s}(d)\) to count four-distinct true inner blocks in the retained set of the both-open inverse: the two own ordinary gaps are divisible by \(p\), the two crossed ordinary gaps by their respective distinct \(q,s\), and \(d\ne0,\ q,s\nmid d\). Use any extra inner-only prunes that preserved the original mixed lower; for example in the affine-cube case one can remove all points on a rational line or a rational parabola, by the preceding \(M^\eta n^5\) mixed bounds. Define
\[
 K_p(d)=\sum_{q,s}K_{p,q,s}(d),\qquad
 R_4(d)=\#\{\text{unrestricted actual four-root blocks of score }d\}.
\]
From the genuine mixed lower and the raw inner bound,
\[
 \sum_{p,d}K_p(d)R_4(d)\gg\frac{T}{P(\log n)^{O(1)}},
 \qquad \sum_{p,d}K_p(d)\ll M^\eta n^4/P.
\]
We may keep only heavy levels \(R_4(d)\ge n^{1+\delta-\xi}\) for any fixed small \(\xi>0\), since the lost mixed mass is bounded by this threshold times the raw inner bound. Every remaining \(d\ne0\) has only boundedly many band primes \(p\mid d\). Hence Cauchy with **only** \(p,d\) locked gives
\[
 \sum_{p,d}K_p(d)^2\gg \frac{T}{P^2(\log n)^{O(1)}}.             \tag{1}
\]
The squared factor paired with it is \(\sum_{p,d:p\mid d}R_4(d)^2\ll T\). Importantly, \(K_p(0)\) was already set to zero in the original mixed bound. This avoids multiplying two unpruned huge zero coefficients and is not the claim \(\sum_{p,q,s,d}K_{p,q,s}(d)^2\gg T/P^2\).

An ordered pair in (1) is now evaluated as an original eight-root scalar equality, with the second block's signs reversed. There are at most \(O(1)\) labels on any actual pair, because all its genuine marked gaps are nonzero of polynomial height and all label bands have fixed positive polynomial exponents. Thus the unweighted bad record mass removes at most \(O_\epsilon(T M^{-c})\) pairs, negligible in (1). In particular any actual root sharing is removed (alternatively use the \(M^\eta n^5\) global repetition bound). All large marked primes \(q,s,q',s'\) are mutually distinct: they are distinct within either block, and a prime shared across blocks would divide scores of two disjoint legitimate opposite-sign chords. Both-open also ensures the other crossed score *within* each block is a unit at the first's mark. In fact each marked prime is a unit on **all four opposite-sign chord scores of the other block**, including its own-\(p\) chords, by the same disjoint-source argument. Consequently its ordinary cross-resultant is divisible by the two designated primes and prime to both in the other block. More quantitatively, with \(R,R'\) the signed products of all four true opposite-sign root gaps in the respective blocks,
\[
 p^2qs\mid R,\quad p^2q's'\mid R',\quad
 \gcd(|R|,|R'|)<M^{16\kappa},\quad R,R'\ne0,\ R\ne R'.
\]
Indeed each ordinary gap divides its primitive integer scalar score. For every choice of opposite-sign gap in the first and one in the second the gcd is \(<M^\kappa\), and the gcd of the two products divides the product of the 16 pairwise gcds, as seen on each prime valuation. This last upper is compatible with the common \(p^2\), since \(a\) was chosen very small.

At the same small cost we can lock any additional tag from a supplied list of at most \(n^\lambda\) values per \(p,d\), where \(2a+\lambda<\min(c,\delta)\) with room for divisor losses. Partition \(K_p(d)\) by this tag before Cauchy, using at most \(n^\lambda\) copies of \(R_4(d)\) in the squared outer factor. This gives a lower \(T/(P^2n^\lambda(\log n)^{O(1)})\) before and after record pruning. For instance one may lock the two exact \(p\)-rows of the own chords (\(p^2\) choices), or one may lock all four positional residues modulo a small independent modulus (\(\le m^4\) choices). This is not a license to lock a modulus whose scale would already contradict the record vertical-gcd restriction; the stated losses must be checked.

## A pairwise primitive family at one exact p,d

The preceding mean also forces a polynomial-size family with the restrictions holding for **every distinct pair**, without locking any crossed prime. Discard fibres \(K_p(d)<n^{1+\delta-a-\xi}\), using
\[
 \sum_{\rm light\ }K_p(d)^2
       \le n^{1+\delta-a-\xi}\sum_{p,d}K_p(d)
       \ll M^\eta n^{5+\delta-2a-\xi},
\]
negligible in (1). Among the remaining fibres there is one with bad ordered-pair fraction \(O_\epsilon(P^2M^{-c}(\log n)^{O(1)})\), by total bad mass divided by total surviving square mass. In that fibre take labelled blocks as vertices, a bad pair as an edge, and delete repetitions via the same edge rule. Turán's bound (or the greedy bound via average degree) gives an independent set of size
\[
 \gg_\epsilon
 \min\!\left(n^{1+\delta-a-\xi},\;\frac{M^c}{P^2(\log n)^{O(1)}}\right).
\]
Thus one fixed exact \(p,d\) supports power-many pairwise vertex-disjoint true blocks, all with their own distinct near-square-root primes (none repeated anywhere in the family), pairwise small-gcd resultants, and the same stated actual long-distance/score prunes. Orientations are taken from the original counted blocks. For non-symmetric preset restrictions include both orientations in the finite bad list. The same reasoning with a smaller light threshold gives the analogous family after an affordable extra tag lock.

## A hierarchy: many disjoint colours, each itself a rich exact fibre

In fact these two projections can be needed at the **same** \(p,d\). Write a colour for the full crossed label \((q,s)\) and put \(\gamma=1+\delta-a-b-b'>0\), \(Q=n^b,S=n^{b'}\). Before taking (1), restrict to colours with
\[
                       K_{p,q,s}(d)\ge L:=n^{\gamma-\xi}.
\]
This preserves the original mixed lower. The small-colour part is at most
\[
 \left(L\sum_{p,q,s,d}K_{p,q,s}(d)\right)^{1/2}
 \left(\sum_{p,q,s,d:p\mid d,\ d\ne0} R_4(d)^2\right)^{1/2}
 \ll M^\eta\bigl(L(n^4/P)QS\,T\bigr)^{1/2}
\]
by full-label Cauchy and then the raw count. The ratio to \(T/P\) is \(O(M^\eta n^{-\xi/2})\) because \(T\ge n^{5+\delta}\); choose the divisor loss smaller. All the above \(p,d\)-only arguments, including the bad fraction and heavy \(p,d\) selection, now use just the rich colours.

For such a chosen \(p,d\), let \(K=K_p(d)\) and write \(K_c\) for the number at a colour \(c\). Choose independently \(r\) colours, each with weight \(K_c/K\). Within each chosen colour draw \(m\) blocks one at a time, uniformly among those surviving its own past selections. Delete any block meeting a previously selected actual root or having its actual resultant. Also delete the prescribed narrow interval of normalized crossed score lifts within \(n^\beta\) of that of any previously selected block, for a fixed \(0<\beta<\gamma-\xi\). The [fixed-score transport and spread bounds](forced-both-open-supercritical-crossed-product.md#4-the-actual-crossed-score-lift-must-also-spread) delete at most \(M^\eta(1+n^\beta)\) per chosen block in that actual colour. For \(m M^\eta(1+n^\beta)\le L/2\), the probability, conditional on the chosen colour, of any specified block at a given position is at most \(2/K_c\). Thus each actual block has unconditional probability at most \(2/K\) at a given position. Draw different clusters independently. For any positions in two different clusters, the probability of a bad record pair is at most four times the same small bad fraction of this fibre. Choose \(r,m\ge n^\rho\) for a sufficiently small fixed \(\rho>0\), so that \(4r^2m^2 O_\epsilon(P^2M^{-c}(\log n)^{O(1)})<1\) and the previous within-colour deletions stay at most \(L/2\). A union bound gives a deterministic selection with every cross-cluster pair good.

Therefore in one exact \(p,d\) there are power-many different colours, **each** carrying power-many distinct-root, distinct-resultant, exact-score-lift-separated actual blocks. Any two different colours in this chosen family have disjoint prime supports and every cross-colour choice of blocks passes the primitive and long cuts above. Within a colour \(qs\) divides each nonzero difference of its crossed scores from two such blocks. Between colours this same difference is coprime to \(q s q's'\): each marked prime divides exactly one of the corresponding two actual top scores or exactly one of their complementary bottom scores. The construction does not impose the record gcd test **within** a colour, where it would necessarily fail. It isolates both exact divisibility scales simultaneously, rather than inferring one from the other.

**What this does not give.** The same-label both-open fibre can be rich at another projection and its crossed displacement is divisible by its locked \(qs\). Here the pair has different \(q,s\), so no common \(qs\mid\Delta\) inference is available. Neither projection provides a generic upper. A possible use of the new family is to exploit many truly independent prime supports on low-gcd exact resultants at the same \(p,d\), rather than trying to make a near-square-root fixed-q norm estimate hold on every single displacement.
