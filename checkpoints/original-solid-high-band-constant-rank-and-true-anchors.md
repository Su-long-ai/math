# Fixed-fraction high amplitude: constant doubling, one finite-rank container, many physical anchors

**The unrestricted cubic eighth moment remains open.** This is a quantitative special case, not a conversion from an arbitrary dominating band. It removes both the subpower inverse losses and the hereditary hypothesis under explicit stronger input. Let \(c,c'>0\) be fixed independently of \(n,M\), let \(F(\theta)=\sum_{x\in A} e(f(x)\theta)\) on an injective integral cubic tail, \(T=\int |F|^8\), and let
\[
 \Omega=\{|F|\ge c n\},\quad \mu=|\Omega|,\qquad \mu n^8\ge c'T .
\]
The numerical constants below may depend on \(c,c'\); they do not deteriorate with the number of roots or with the divisor function. Facts for a band of amplitude \(n^{1-o(1)}\) and mass \(T/n^{o(1)}\) instead are explicitly weaker; see [the separate high-amplitude proof](original-high-amplitude-fixed-dilations-and-physical-affine-chords.md).

There is one genuine integer set \(B\) with \(|B|\asymp_{c,c'}1/\mu\), \(|B+B|\ll_{c,c'} |B|\), a fixed integer \(z\), and \(\gg_{c,c'}n\) **distinct actual roots** \(x\) each having a set \(A_x\) of \(\gg_{c,c'} n\) neighbours such that
\[
    f(y)\in f(x)-z-B\ (y\in A_x),\qquad
    \frac1\mu\int_\Omega |F_{A_x}|^2\gg_{c,c'}n^2,\qquad
    T_8(A_x)\gg_{c,c'}T.
\]
Their containing translations have different integer offsets \(f(x)-z\). The \(A_x\) need not be disjoint (and should not be counted as disjoint). By the ordinary fixed-constant Freiman theorem for the integers, the **same** \(B\) fits in a proper generalized arithmetic progression of bounded rank and volume \(O_{c,c'}(1/\mu)\). Here a fixed-rank container is actually supplied; a separately chosen fixed-rank shape on one pair of slots is not what is meant. Its rank can exceed three, its side lengths may be highly unbalanced, and the constants do not apply to a band losing arbitrarily large logarithmic factors. This does not, in particular, manufacture a rank-one cover for the general theorem.

**Proof.** Write \(c_d=\mu^{-1}\int_\Omega e(d\theta)\,d\theta\), real because \(\Omega\) is symmetric. Since \(\sum r_dc_d\ge c^2n^2\) and \(r_0=n\), the directed true occurrences with \(d\ne0,\ c_d\ge c_*:=c^2/2\) number \(\gg_c n^2\) for all sufficiently large \(n\). Denote this symmetric vocabulary by \(D\), its total multiplicity by \(m\), and put \(P(d)=r_d/m\) on \(D\). No logarithmic dyadic pigeonhole and no comparison between \(r_d\) and 1 is made. \(P_j=P^{*j}\), \(a_j=\|P_j\|_2^2\). Positive integer expansions give \(a_2\le T/m^4\ll_{c,c'}\mu\). By Jensen on the identical band, \(a_8=\int|\widehat P|^{16}\ge\mu c_*^{16}\). Pointwise \(\|P_4\|_\infty\le a_2\). Take a sufficiently small fixed \(\rho>0\) depending only on \(c,c'\), and \(X=\{s:P_4(s)\ge \rho\mu\}\). For \(Q=P_4 1_{X^c}\) one has \(\|\widehat Q\|_4^4\le\|Q\|_1^2\|Q\|_2^2\le\rho\mu\). Since \(\|\widehat P_4\|_4^4=a_8\), Minkowski gives \(\|\widehat{P_4 1_X}\|_4^4\gg_c\mu\). Its positive weighted energy is at most \(O_{c,c'}(\mu^4)E_+(X)\). Thus \(E_+(X)\gg_{c,c'}\mu^{-3}\) and \(|X|\asymp_{c,c'}\mu^{-1}\), from \(|X|\le1/(\rho\mu)\) and \(E_+(X)\le |X|^3\). In particular the doubling input ratio \(|X|^3/E_+(X)\) is an actual constant.

By [Reiher–Schoen, Theorem 1.2](https://link.springer.com/article/10.1007/s00493-024-00092-5) and the difference-to-sum inequality, there is \(B\subset X\) with \(|B|\gg_{c,c'} |X|\) and \(|B+B|\ll_{c,c'}|B|\). Since every point of \(X\) has height \(\ge\rho\mu\) under \(P_4\), \(P_4(B)\gg_{c,c'}1\). Writing \(P_4=P_3*P\) proves \(P(z+B)\gg_{c,c'}1\) for some ordinary \(z\). By its *occurrence* definition this means \(\gg_{c,c'} n^2\) directed true edges \((x,y)\) with \(d=f(x)-f(y)\in D\cap (z+B)\). Left degrees are at most \(n\); select the \(\gg_{c,c'}n\) anchors of degree \(\gg_{c,c'}n\) and their actual neighbourhoods \(A_x\).

For every selected anchor separately,
\[
  \frac1\mu\int_\Omega e(-f(x)\theta) F_{A_x}(\theta)\,d\theta
       =\sum_{y\in A_x}c_{f(x)-f(y)}\ge c_*|A_x|.
\]
Cauchy on \(\Omega\) gives the asserted real second-mass bound, and eighth-power Jensen gives \(T_8(A_x)\ge\mu(c_*|A_x|)^8\gg_{c,c'}T\). This is why mere constant occupancy has not replaced actual energy retention. The proof never changes the original band when selecting a neighbourhood, never assumes a good native prime, and uses no extremal normalization.

**Comparison and limits.** The earlier [bounded-fold physical core](../notes/fixed-ratio-highfold-physical-core.md) requires a lower bound on high-band measure relative to \(n^{-3}\), not necessarily a constant fraction relative to the whole eighth moment; it yields near-linear root cardinality and a bounded-fold output-size exponent. The stronger relative input here purchases a fixed fraction of the actual roots, fixed-fraction eighth mass for each selected anchor on the same input band, and a genuine bounded-doubling ratio on one shared container. In the critical shell \(M\asymp n^2\), if this container has coefficient volume \(\le n^{2+\epsilon_0}\), the [rank-two physical exclusion](../notes/rank-two-integer-cubic-score-progression.md) excludes rank at most two, and the [balanced rank-three theorem](balanced-rank-three-and-fixed-ratio-physical-core.md) excludes three uniformly short sides under its own thresholds. Neither excludes all other bounded ranks. No inference about an arbitrary moderately sized band or a nonprincipal finite-field phase follows.
