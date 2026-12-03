# A sparse rough-prime bank gives high-prime-order components on the same pure binary trace

**Proved conditional-on-excess extraction.** Fix any \(\nu<1/4\). The four distinct original transverse primes on the [actual pure-cubic binary rainbow](support-native-rainbow-binary-fixed-cm-palette.md) can all be taken from a bank with
\[
 q\equiv7\bmod48,\qquad (q+1)/8\ \text{squarefree, all prime factors }\ge n^\nu .
\]
On each of the four old edges, both normalized upper/lower points on the two fixed curves \({\cal E}_\pm\) have a nonzero prime-order component at some prime \(\ge n^\nu\). The order exponent now need not be below the original excess exponent or the thick-cell reserve. The original first-prime pads and small-\(R\) signed phases are kept. There is still no simultaneous elliptic group relation across the four different fields.

## 1. Size of the arithmetic bank

Take a fixed interval \(I=[a n,b n]\) of positive proportional length inside the original disjoint transverse root-scale bank. Form the sequence indexed by \(m=(q+1)/8\) for primes \(q\in I\), \(q\equiv7\bmod48\). Then \(m\equiv1\bmod6\). For squarefree \(d\) coprime to \(6\), the divisibility condition \(d\mid m\) is one reduced prime residue class \(q\equiv-1\bmod d,\ q\equiv7\bmod48\) modulo \(48d\). Its expected mass is \(X/\varphi(d)\), where \(X=(\operatorname{Li}(bn)-\operatorname{Li}(an))/\varphi(48)\). For primes \(2,3\) the local divisibility density is \(0\); for any other prime \(\ell\) it is \(1/(\ell-1)\).

Bombieri–Vinogradov applied to the interval endpoints controls the sum of absolute remainders over these moduli \(48d\) for any level \(d\le n^\theta\) with fixed \(\theta<1/2\). The above local density is dimension one: its sieve product differs from the Mertens product for \(\ell\ge5\) by bounded nonzero factors, with summable \(O(\ell^{-2})\) logarithmic difference. Apply the linear lower sieve at \(z=n^\nu\) with \(2\nu<\theta<\min(4\nu,1/2)\), choosing \(\nu>0\). Then \(2<s=\theta/\nu<4\) and \(f(s)>0\). For a primary reference with the exact hypotheses and normalization, see [Matomäki and Zuniga–Alterman, *Weighted sieves with switching*, Definition 2.4 and Lemma 2.5](https://www.cambridge.org/core/journals/mathematical-proceedings-of-the-cambridge-philosophical-society/article/weighted-sieves-with-switching/986429394BA969687D48224E177E2F1C). The application here is to the shifted progression \(-1\bmod d\), not to the article's twin-prime numerator. Thus the sifted bank has size \(\gg_\nu n/\log^2 n\). We used no conjectural level above \(1/2\).

The additional squarefree deletion costs at most
\[
 \sum_{z\le\ell\le O(\sqrt n)}O(n/\ell^2+1)\ll n/z+\sqrt n
\]
by counting all integers in the interval, since all remaining possible repeated prime factors are \(\ge z\). Every \(q\) left has \(v_2(q+1)=3\), by the residue \(7\bmod48\). Write \({\cal Q}_\nu\) for the final bank and \(N_Q=|{\cal Q}_\nu|\gg_\nu n/\log^2 n\).

## 2. Re-supply the old masked graph on this bank, before the \(q\) square

One must not merely intersect this bank with an unquantified \(1-o(1)\) set of good primes and assume it still has mass. Start instead on the same old typical first prime \(p\), with its fixed globally injective roots/roles, true first records of levels \(t\ne0\) and weighted first source \(\sum_t W_t^2\). The weights are precisely the original first-row weights; the following positive argument works as well with the unweighted populations \(N_t\). On those typical \(p\)'s the old mask/supply gives the \(n^{4+\delta-o(1)}\) raw squared mass (and corresponding old weighted scale).

For each physical root, summed over all \(q\in{\cal Q}_\nu\), the total numbers of its *other* signed raw and signed score bucket mates are \(O(n)\). Indeed each actual nonzero signed difference or sum has \(O(1)\) root-scale prime divisors on the polynomial-height range. The prior one-sign injective tail removes exact collisions in these signed partitions. Consequently each root's raw or score bucket sizes are \(\le K\), with \(K=\lceil(\log(2n))^5\rceil\), except at \(O(n/K)=o(N_Q)\) bank primes. For a fixed genuine four-root record the slots also have distinct signed classes, outside \(O(1)\) other bank primes. We select one physical root per original cold class independently in each of the raw and score signed partitions of \(q\), and intersect the selections. The chance of preserving a specified genuine cold four-root record is at least \(K^{-8}\). This construction is only a mask; it retains old coefficients literally on surviving records.

If the version with a singleton true pair per \(p,q\) score cell is used, this additional test remains legitimate. The native fixed \(p\)-score row of a physical pair contains at most \(nD_0\) pairs with \(D_0=n^{o(1)}\) and the number of true exact-score lifts is at most \(D_0\). Each different exact score in that row equals the physical pair's score modulo at most \(O(1)\) large \(q\)'s. The count of \(q\) for which the extra unequal-score collision population exceeds \(KD_0\) is therefore also \(O(n/K)\), *for that given actual pair*. For a single four-root record the two exact pair scores differ by \(t\ne0\), so their CRT cells are distinct outside the \(O(1)\) bank divisors of \(t\); when cold, choosing one actual pair in each (after the root mask) keeps the record with probability \(\gg (KD_0)^{-2}\) conditional on root survival. This factor is subpower. Any additional opposite-role coloring can be purchased at fixed probability on the completed physical octuples, before the signed test.

Let \(W_{q,t,J}\) be the weighted population of retained records at exact \(t\) and upper score \(J\bmod q\). The preceding actual-record bound, summed over this bank and mask randomness, gives \(\sum_{q,J}\mathbb E W_{q,t,J}\ge n^{-o(1)}N_Q W_t\). Cauchy in \((q,J)\), with at most \(O(nN_Q)\) slots, and Jensen in the mask randomness give
\[
 \mathbb E\sum_{q,J}W_{q,t,J}^2
 \ge n^{-o(1)}(N_Q/n) W_t^2 .
\]
Sum this over exact \(t\), then choose masks obtaining the aggregate. If a common subpower library is preferred, apply the same cold tests to the two unbinned records simultaneously. The only additional exact score coincidences are \(h=0\) or the cross equalities \(h=\pm t\), already paid by the old native exact diagonal estimates; distinct physical roots with different exact scores have \(O(1)\) further bad \(q\)'s. Thus for almost all \(q\) in this *restricted* bank the unbinned desired \(p\)-pair mass has a mask with success probability \(n^{-o(1)}\). The subpower library union bound in [the original transverse supplier](support-native-transverse-excess-at-typical-prime-pairs.md) then applies with this new proven input. No claim is needed that an old frozen \(q\)-mask works on the newly restricted bank.

These are real \(q\mid h\) pairs after the square. As before, exact \(h=0\) costs at most \(n^{3+o(1)}\) per \(p,q\); summing over \(q\) this is below the first-stage \(n^{4+\delta-o(1)}\) raw mass. For \(h\ne0\), usual crossed divisibility, root overlaps and old chart exceptions have their proven fifth-scale total because the set of legal prime divisors only shrank. Thus most eligible \(p\)'s retain the genuine same weighted aggregate. Collapse repeated edge marks to one actual \(q\) using bounded divisibility of \(h\); all remaining marks belong to \({\cal Q}_\nu\). Trim low-population/low-density \(t\) cells and make the orientation selections as in the actual rainbow estimate. This argument does not treat independent pair deletions as vertex filters, does not change the old \(p\)-weights, and does not take a character at the new large \(q\).

## 3. Cut a bounded kernel, then run the original signed test

The predecessor shows for one marked true edge that both normalized points lie on the two fixed \({\cal E}_\epsilon\), that each has at most \(4D_0\) actual target lifts for a fixed source and a point (up to old subpower masks), and that either rational group has order \(q+1\), with smaller invariant factor \(\le2\). Therefore the subgroup killed by \([8]\) has size at most \(16\) on each curve. This exclusion is invariant under reversing the directed edge, because reversal translates by the rational 2-torsion point.

Delete the edge if either point belongs to its \([8]\) kernel. The deletion at a source vertex is \(\le n^{o(1)}\) targets per \(q\), hence at most \(n^{1+o(1)}\) even across the entire bank. On the old dense \(N_t\ge n^{1+\eta}\) cells this is power-small, with no relation between \(\nu\) and \(\eta\). Every surviving point has a nontrivial odd-order factor and so has a nonzero \(\ell\)-component for some \(\ell\ge n^\nu\), with exact order \(\ell\) for that component by squarefreeness. Equivalently one can take the point's multiple by the cofactor \((q+1)/\ell\).

Now run the same target-only small-modulus signed test on the remaining actual graph (fixed original weights). Provided \(4\theta_{\rm small}<\eta\) for \(R=n^{\theta_{\rm small}+o(1)}\), the original absolute bounds remove repeated real roots and repeated large \(q\)-marks. The trace on private sixteen-root rectangles retains the original signed scale and has these high prime components on all edges. The exponent \(1/4\) is a sieve threshold here, not a claim of near-\(q\) order or of preserving a chosen individual chord \(E_b\).

## 4. Integer regression and a simultaneous obstruction

[The exact BigInt regression](../experiments/check_support_native_rainbow_rough_cm_orders.js) checks the actual records
\[
 (27,437;174,238),\ (170,462;142,330),\
 (245,369;39,55),\ (414,416;126,424)
\]
with \(p=4397,\ t=64723840\). The directed old marks are \(q=(10711,27127,84967,26647)\); all meet the displayed sieve restrictions with squarefree \(q^{1/5}\)-rough odd part. The original and recut charts and the old signed root/score masks are live. Exact upper point orders are \((10712,3391,84968,26648)\), and lower point orders are \((1339,13564,559,6662)\).

Moreover the first and third distinct transverse primes are on opposite old edges and **both of their upper and lower point orders share the large odd prime 13**. Thus this particular physical form of roughness, even together with all the private original conditions, does not give pairwise coprime orders. For a quantitative disjointness theorem the cost of deleting common residual prime factors must be estimated against the actual signed graph; large order alone is no such theorem.

**Remaining gap.** The old integer alternating identity acts on binary scores, not simultaneously on these prime-order components. No bound on the original weighted four-edge trace follows without a further same-corpus arithmetic coupling or entropy estimate, and the scalar eighth remains open.
