# Dispersed true four-score levels with a complete physical head-link graph

This gives a limitation of the common-neighbor argument in the [actual weighted link graph](https://github.com/Su-long-ai/math/blob/d37233006ce33e3e11280c07f2b5be99d5d4551e/notes/support-heavy-four-score-actual-root-link-graph.md). Large literal common triple neighborhoods by themselves cannot force a near-dense short menu of progressions even at the critical raw height. It is **not** an obstruction to a theorem using true supercritical octet weight on the *same* dispersed levels, nor to one requiring proper same-score octets.

## An exact weighted block decomposition

Take \(f(x)=x^3\), \(A=[1,m]\cup\{h_j:1\le j\le m\}\), with \(h_j=m(10m+j)\). Thus \(n=2m\) and \(M\asymp n^2\). Let \(r_3^\ell(z)\) count ordered low triples. The one-high score band is disjoint from every zero-high or at-least-two-high score: indeed \(\max_j h_j^3+3m^3<2\min_j h_j^3\). Its \(m\) constituent intervals \(h_j^3+[3,3m^3]\) are mutually disjoint with gaps \(\gg m^5\). In particular
\[
 r_4(h_j^3+z)=4 r_3^\ell(z)
\]
is the **full original** unmasked ordered quartet coefficient, not a modeled weight.

Choose a dyad \(Z=\{z:H\le r_3^\ell(z)<2H\}\) carrying at least \(m^{3-o(1)}\) ordered triples with distinct roots. Such a dyad exists since there are only \(O(\log m)\) possible multiplicity classes and \(m^3-O(m^2)\) clean triples. Taking only actual occupied clean origins within the same dyad does not change the stated mass lower bound. The complete-interval fourth and eighth moment estimates give
\[
 \sum_z (r_3^\ell(z))^2 \le
 \left(\int\left|\sum_{x\le m}e(\alpha x^3)\right|^4\right)^{1/2}
 \left(\int\left|\sum_{x\le m}e(\alpha x^3)\right|^8\right)^{1/2}
 \ll m^{7/2+o(1)}.
\]
Here the fourth moment also follows from binary divisors, and the eighth is the classical (complete-interval) Hua bound, as used by [Hughes–Wooley, §4](https://www.math.purdue.edu/~twooley/publ/20210304kdv.pdf#page=12). Thus \(H\le m^{1/2+o(1)}\), \(|Z|\ge m^{5/2-o(1)}\).

Set \(S=\bigcup_j(h_j^3+Z)\). It is a genuine quartet-score dyad of size \(m|Z|\ge m^{7/2-o(1)}\). The underlying head–triple-score graph contains an exact complete bipartite block with all \(m\) high heads and all \(|Z|\) unchanged, genuinely completed low-tripod scores. Every two of those high heads have \(|Z|\) common origins, witnessed by an identical actual low triple for either head. The original positive weights obey \(r_4(s)\asymp H\) throughout, with exact multiplier four. Thus projecting to scores here has not manufactured additional completions.

## Arbitrary late steps still do not give a small cover

For an arithmetic progression with \(W\) terms and integer step \(q\ge1\), its diameter and the cluster gap show that it meets at most \(O(1+\min(m,qW/m^5))\) clusters. Each contains at most \(1+O(m^3/q)\) terms of the progression. Multiplying with the useful cap in each term,
\[
 \#(I\cap S)\ll m+\frac{m^3}{q}+\frac{W}{m^2}
               \ll m^3+\frac{W}{m^2}.
\]
This estimates actual integer points and allows arbitrary origins and steps after the stock is seen. For a menu of \(J\) progressions with total length \(W_{\rm tot}\), its intersection with \(S\) is therefore \(O(Jm^3+W_{\rm tot}/m^2)\). By the actual \(r_4\) dyad, this is also the appropriate bound on its fraction of original \(r_4^2\) weight after dividing by \(|S|\) (up to constants). In particular a menu of \(m^{1/2-\epsilon}\) progressions with total length at most \(m^{2-\epsilon}|S|\) captures only a power-small fraction, even though all named high heads have the same enormous genuine common neighborhood.

## What does not transfer

The whole alphabet has global \(T_8=m^{5+o(1)}\): the low complete interval already supplies \(\gg m^5\), and the high core after dividing its raw roots by \(m\) is contained in \([1,11m]\). The change of Fourier frequency by \(m^3\), complete-interval Hua and Minkowski give the corresponding upper on both together. Thus the underlying alphabet is at the true fifth-scale endpoint and at critical height, not a fat abstract model on a much larger universe. Nevertheless the dispersed dyad itself has only
\[
 T_8(S)=16m\sum_{z\in Z} (r_3^\ell(z))^2
       \in [m^{4-o(1)},\,m^{9/2+o(1)}].
\]
Moreover two same-score quartets on \(S\) must share their unique high raw head. So although each physical four-root link can be clean, the associated same-score pair of shores cannot be fully private. This is exactly why the example does not answer the positive convergence question for genuine high \(R>n^{1+\delta-o(1)}\), for a fixed fraction of the full eighth weight, or under proper-octet restrictions.

Conversely the available progression upper gives a useful elementary necessary condition on that genuinely high case. If a real dyad satisfies \(R\gg L n\), split \(S\) into maximal consecutive runs in any given nonzero integer step \(q\). Write \(J_q\) for their number. Applying the [whole four-root aperture](https://github.com/Su-long-ai/math/blob/964349c802aa621f3961e4baf92fc454d05be9b2/checkpoints/original-heavy-score-layers-in-arbitrary-progressions.md) to each disjoint run gives \(R|S|\ll L(J_q n^3+n|S|)\), hence
\(r_{S-S}(q)=|S|-J_q\le (1-R/(L n^3))|S|\)
with the implicit constant absorbed in \(L\). This bars extremely good exact periods, but its scale is far from what lower bounds on common head codegrees alone give.

## Finite physical regression

[GitHub Actions 48833778920, job 150154908412](https://github.com/Su-long-ai/math/actions/runs/48833778920/job/150154908412), source `683c0e49cc93b0712503445e31999671c641e52d`, unfolded the true ordered fourth convolution at 48 distinct positive pure roots of maximum height 6,336. It found 1,711 common clean origins in one exact (H=4) triple dyad, hence 41,064 real quartet levels and exact original weight 23,652,864. It checked the multiplier four against the full original convolution and checked progression intersections for 36 choices of origin and step (including genuine multiple-cluster progressions). The largest sampled progression intersection was 1,711; the uniform asymptotic arbitrary-step bound is proved above, not inferred from these samples.
