# Quadratic large sieve regenerates a nearly half-live common native prime product

This strengthens the [growing native stock](https://github.com/Su-long-ai/math/blob/68279cb55665e60879502162d3ed3d88c5bb05e7/notes/support-growing-small-prime-native-product.md) from a small unspecified live proportion to essentially **half of the true native factors on every retained row**. It uses an actual binary mask before the original positive projector, not determinant screening after conditioning on the divisors of the level. With a single common subroster one can retain a native product of polynomial size roughly \(D^{1/2}\) on which every retained row has literal vertical units in both matchings. No above-birthday harmonic lower is asserted.

Let \(A\) be the original hereditary maximizing integer root set on the positive injective tail, \(|A|=n\), \(M\le n^C\), \(T\ge n^{5+\delta}\), and \(f(z)=z^3+\kappa z\). Use \(P=\exp\sqrt{\log n}\), \(N\asymp P/\log P\) actual primes in \([P,2P]\), and original \(D\)'s formed from \(k=\lfloor(1+\gamma)\sqrt{\log n}\rfloor\) distinct primes with \(0<\gamma<\min(\delta,1/2)\). A fixed permitted bank progression is allowed. All original weighted masses below are the actual scalar masses.

## 1. Very few polynomial-height quadratic classes are biased in the tiny bank

For each fixed \(A_0>0\), deviation \(\epsilon>0\), and slack \(\eta>0\), all but \(O_{\epsilon,\eta,A_0}(n^{\eta+o(1)})\) signed squarefree integers \(d\) with \(|d|\le n^{A_0}\) satisfy
\[
             \left|N^{-1}\sum_{q\in\mathcal P}(d/q)\right|<\epsilon .
\]
The point is the number of exceptional **characters**, not a uniform least-nonresidue claim.

Choose \(j=\lceil(A_0+1)\sqrt{\log n}\rceil\), which is an **analytical** amplification length, independent of the physical \(k\) above. If \(\lambda_q=(d/q)\) has mean \(\mu\) with \(|\mu|\ge\epsilon\), sum the products of the \(\lambda_q\)'s over ordered distinct \(j\)-tuples of bank primes. The set-partition exclusion formula gives the main term \((N\mu)^j\) from the discrete partition. A partition whose block-count deficit is \(b\) has at most \(2b\) nonsingleton positions; its product of power sums is at most \(N^{-b}|\mu|^{-2b}\) times the absolute leading size. The sum of the absolute partition Möbius coefficients at deficit \(b\) is the unsigned Stirling number of the first kind (permutations with \(j-b\) cycles), at most \(j^{2b}\); this also follows by expanding \(\prod_{\ell=0}^{j-1}(X+\ell)\). Since \(j^2/(N\epsilon^2)=o(1)\), all non-discrete partitions jointly have \(o(1)\) relative error. Thus the sum over unordered squarefree \(j\)-prime products \(\mathcal A_j\) has absolute value at least
\[
                   \tfrac12 \binom Nj \epsilon^j
\]
for all large \(n\).

The corresponding real primitive quadratic character has conductor at most \(4n^{A_0}\); it agrees with \((d/a)\) on the odd products \(a\in\mathcal A_j\). Different signed squarefree \(d\)'s give different primitive characters (include the trivial one separately if needed). Apply [Heath-Brown, Corollary 1 of Theorem 1, Acta Arith. 72 (1995), pp.235–275](https://matwbn.icm.edu.pl/ksiazki/aa/aa72/aa7234.pdf#page=3) with coefficients \(1_{\mathcal A_j}\), conductor \(X=4n^{A_0}\) and \(Y=(2P)^j=n^{A_0+1+o(1)}\). The number of exceptional \(d\)'s is at most
\[
   O_{\epsilon'}\!\left(
       \frac{(XY)^{\epsilon'}(X+Y)}
            {\binom Nj\,\epsilon^{2j}}\right).
\]
Since \(\binom Nj=Y n^{-o(1)}\) and \(\epsilon^{2j}=n^{-o(1)}\), take \(\epsilon'\) sufficiently small for the claimed \(n^{\eta+o(1)}\). This uses the primary quadratic large sieve for **squarefree products** and fixed sieve slack, not moment constants claimed uniform for a growing order.

## 2. Fixing that actual squareclass is globally payable on the original E8

For a genuine binary score pair \((x,v)\), put \(c=x+v,\ a=x-v,\ S=f(x)+f(v)\). Define
\[
        \Delta(x,v)=-3c^2-12a^2-16\kappa.
\]
This integer has height \(M^{O(1)}\), and \(\Delta<0\) except for a fixed bounded set of real integer pairs; include the latter in the one-pair exception. A fixed signed squareclass of \(\Delta\) contains only \(M^{o(1)}n\) actual pairs. Indeed, for \(-\Delta=d u^2\) with \(d>0\) squarefree, after fixing the real \(x\),
\[
                 (15v-9x)^2-15d u^2=-144x^2-240\kappa .
\]
If the norm is zero, only a fixed number of \(x\)'s occur, and each permits at most \(n\) actual \(v\)'s. In the other cases a split norm is an integer factorization; in a nonsplit real quadratic field the number of ideals of a given nonzero norm is divisor-many uniformly in the field, and each principal ideal has only \(O(\log M)\) generators with both embeddings of polynomial height. This follows from separation by a fixed positive logarithm of any nontrivial quadratic unit (and bounded roots of unity), independently of the discriminant. The actual \(u\) and both embedded coordinates have polynomial height, since \(d u^2=-\Delta\). This yields the stated count with no conductor-specific hidden constant.

For a true row \(E=(x,y;u,v)\) at fixed exact \(t\), after exposing its positive diagonal pair the other pair has the nonzero actual score sum \(S-t\) on the strict positive tail. The ordinary sum factors out of \(f(y)+f(u)=(y+u)(y^2-yu+u^2+\kappa)\), giving \(M^{o(1)}\) possible opposite pairs by divisors and a quadratic. Thus rows at each \(t\) using any designated collection of \(n^{\eta+o(1)}\) such squareclasses number \(\ll n^{1+\eta+o(1)}\). Their original squared-roster contribution against another arbitrary actual row at the same \(t\) is \(\ll n^{5+\eta+o(1)}\), since \(\sum_t B_t=n^4\). The four possible binary positions of the original eight-root law are handled by symmetry and a fixed union; take \(\eta<\delta/3\). This directly pays the exceptional characters from §1 on the **original weighted energy**, without assuming unweighted root-pair cardinality approximates its energy distribution.

For each remaining actual binary pair, its honest \(\chi_q(\Delta(x,v))\) differs from the squareclass symbol only at primes dividing the integer square factor of \(\Delta\), at most \(O_C(\sqrt{\log n})\) tiny-bank members. Consequently the actual pair's proportion of nonsquares in the bank is at least \(1/2-O(\epsilon)\), uniformly outside the paid source exception.

## 3. A preprojector binary mask preserves the original positive law

For each candidate \(D\), use the exact root masks of the original growing supplier: all admitted roots are cold in original \(A\)-raw and score classes at each subproduct, and their raw value, score and derivative are nonzero at every \(q\mid D\). Its proof gives, for each actual \(x\), a \(1-o(1)\) fraction of eligible \(D\)'s; use all eligible roots here. Define the genuine binary mask \(\mathcal M_D\) on ordered pairs \((x,v)\) by additionally requiring:
* \(x\ne v\) as integers; the usual finitely many earlier actual exceptions are omitted.
* At every \(q\mid D\), the same-sign raw and score pairs have neither equality nor opposite signs modulo \(q\) (in particular \(S\) is a unit).
* \(\Delta(x,v)\) is a quadratic nonresidue at at least \((1/2-c\epsilon)k\) of the actual factors of \(D\), for a fixed sufficiently large \(c\).

The binary same-sign condition excludes only the divisors of a nonzero polynomial-height product fixed by the pair. Each fixed pair loses \(O_C(\sqrt{\log n})\) possible bank primes and therefore an \(o(1)\) fraction of \(D\)'s. For a pair outside §2's source exception, the last condition holds for \(1-o(1)\) of uniformly sampled \(k\)-subsets by hypergeometric variance \(O(k)\), or elementary Chebyshev with fixed margin. This is all **before** requiring \(D\mid t\). Each original physical eighth-moment tuple uses four binary pairs; a union bound of their four failures plus eight root-mask failures shows average survival \(1-o(1)\) on the original weighted energy. Diagonal same-root pairs at a nonzero level, or within-row physical repetitions, cost \(M^{o(1)}n^5\) by the ordinary binary divisor cut; the true \(t=0\) row square costs \(M^{o(1)}n^4\) per label \(D\).

Let \(C_D(\alpha)=\sum_{(x,v)\in\mathcal M_D} e(\alpha(f(x)+f(v)))\). Its actual nonnegative \(g_D=|C_D|^2\) uses this same true mask on both diagonal sides, so \(\int g_D^2\) counts exactly the surviving original eighth tuples at that mask. In the native projector
\[
 \sum_{D\mid t} B_{D,t,\mathcal M}^2
   =D^{-1}\sum_{b\bmod D}\langle g_D,g_D(\cdot+b/D)\rangle
   \ge D^{-1}\int g_D^2
\]
the positivity is literal. Since \(|\mathfrak D|/D_{\max}=n^{-o(1)}\) and the \(t=0\) total is \(n^{5+\gamma+o(1)}\), the selected original **nonzero** \(D\mid t\) law has mass \(Tn^{-o(1)}\). Neither \(\mathcal M_D\) nor the exceptional character sieve depends on a later actual level.

## 4. Nonresidue certificate and same-row cross aliases

For a native row set \(b=y-u,\ c'=y+u\), with \(a,c,S\) as above. At \(q\mid D\mid t\), true native score equality is
\[
        4S=c(c^2+3a^2+4\kappa)=c'(c'^2+3b^2+4\kappa).
\]
The two wrong raw-midpoint folds give \(b=\pm a\). The third (right midpoint) gives \(c'=c\), and then \(b^2=a^2\) because \(S\ne0\). For \(b^2=a^2\), the known root \(c\) of \(C^3+(3a^2+4\kappa)C-4S\) leaves the quadratic factor
\[
 C^2+cC+(c^2+3a^2+4\kappa)
\]
whose discriminant is exactly \(\Delta\). At a nonresidue prime one must have \(c'=c,\ b=\pm a\), so the two raw diagonal pairs coincide as unordered multisets. In particular the only folded possibilities there are cross-sign **score equalities**.

More generally any cross-sign equality of score at a true \(q\mid t\) forces the complementary disjoint cross-sign equality, since both diagonal sums coincide. If a row has such aliases at at least \(\eta_1 k\) factors of \(D\), choose one of the two physical pairings and a fixed positive fraction subproduct \(R\) of those factors. Choose that fraction small so \(n^{c_1}\le R\le n^{1-c_1}\). Both real opposite-chord scores are nonzero after integral repetitions are removed; both divisible by \(R\). At such a medium \(R\), original score cells of the two chords are cold, \(O(n^{1+o(1)}/R)\). The [original hereditary paired divisor pruning](https://github.com/Su-long-ai/math/blob/main/notes/hereditary-scalar-gcd-pruning.md) applies to this composite witness and gives power-small original mass. Attaching the actual \(D\)-names (at most \(n^{o(1)}\) per nonzero \(t\)), and intersecting with the binary masks only reduces the count. Hence after an original-weight power-small deletion every real retained row has fewer than \(\eta_1 k\) cross-score-alias factors.

At its other nonresidue primes the two matchings have literal vertical \(U,N,D_0\) units: same-sign masks and absence of cross actual equality give all required raw/score nonzeros, and none of the three native folds can hold by the preceding factorization. The true vertical formulas are \(N=G(J/K-K/J)\) and \(D_0=W(A/B-B/A)\) for the two gap pairs, so the units follow literally. A cross-sign **negative** score equality need not be excluded here. It is not used in the prior simultaneous horizontal/vertical receiver either: that proof needs cross ordinary equality avoided within each row, same-sign raw/score signed separation (including \(S\ne0\)), nonzero derivatives, and absence of the three folds. These are all supplied. In particular the four native upper/lower gap and individual upper-score lists remain separately distinct; a negative score coincidence across signs does not make one of those differences zero.

## 5. Common product of almost half the banked factors on one real subroster

Given any fixed small \(\zeta>0\), choose \(\epsilon,\eta_1\ll\zeta\). The surviving rows each have at least \((1/2-\zeta/2)k\) literal vertical-live factors. For each true \((D,t)\), choose a subproduct \(R_0\mid D\) with \(\lfloor(1/2-\zeta)k\rfloor\) factors, on **all** of which a common real row submeasure is vertically live. There are at most \(2^k=n^{o(1)}\) available subsets, and each row has at least one, so some such \(R_0\) retains \(n^{-o(1)}\) of the actual row mass. Its two-shore square therefore retains \(Tn^{-o(1)}\) marked original mass. This is stronger than averaging a fraction of common factors for two different individual rows.

One can keep the hereditary actual raw atom bounds at all medium products with polynomial size \(R\le n^{1-c_0}\), not just \(R<n^{1/2}\): the proof of the earlier [growing raw-cap comparison](https://github.com/Su-long-ai/math/blob/1220c7d093c4a557966a17a63bf93c013f70e90e/notes/support-growing-native-four-recut-curls.md#1-source-weighted-raw-atom-control-at-all-medium-subproducts) used exactly the cold size \(n^{1+o(1)}/R\). Binary masks can only lower its typed positive counts. The \(n^{-o(1)}\) subroster selection changes its conditional bound by \(n^{o(1)}\) only. Thus the [simultaneous literal V and all-H receiver](./support-growing-native-literal-v-and-h.md) applies to these common rows, including its genuine \(S\)-fold if desired. One global orientation at all factors may still lose a fixed proportion by pigeonholing; alternatively an **orientation vector indexed by the true primes** costs only \(n^{o(1)}\) choices, but should not be called one identical rational phase. Nothing here identifies the observed local chart with a prescribed nonprincipal mode or proves the scalar estimate.

[Finite regression](../experiments/check_support_growing_native_discriminant_live.js) verifies the actual discriminant, norm identity, vertical decisions, and the distinct-prime amplification algebra. The quadratic large sieve and the original-positive law are mathematical inputs, not numerical conclusions.
