# Far-translated raw intervals: signed carries on the original stock and a compact-core occupancy bound

**Scope.** The unrestricted scalar cubic eighth-moment theorem is still open. The bounds below give a genuine all-amplitude suppression of close physical raw pairs on a high shell and a separate necessary condition on a near-full compact root set; neither assumes that arbitrary roots share one short interval.

Let \(f(x)=a x^3+b x^2+c x+e\) be fixed, \(a\ne0\). On an interval \(x=N+t,\ 0\le t\le H\), assume \(1\le H\lesssim |N|\), and \(|N|\) large enough in terms of \(f\). All raw heights are at most a polynomial in the ambient scale and \(L=M^{o(1)}\). For a fixed score sum of six true roots consider the triples of raw moments \(p_j=\sum t_i^j\), \(1\le j\le3\). Also allow signed moments with a bounded, specified number of plus and minus signs; the same elementary bound pays each fibre. Indeed
\[
 f(N+t)-f(t)=N\big[3a t^2+(3aN+2b)t+(aN^2+bN+c)\big].
\]
The true sum \(\ell=\sum f(t_i)\) with the specified signs lies in a fixed residue modulo \(|N|\) and spans \(O_f(1+H^3)\). Once \(\ell\) is fixed, \((3aN+2b)p_1+3a p_2\) is fixed. Since \(|p_2|\ll H^2\), there are \(O_f(1+H^2/|N|)\) possible \(p_1\), each determining \(p_2\) and then \(p_3\). Thus each fixed score has at most
\[
 K\ll_f(1+H^3/|N|)(1+H^2/|N|)
\]
distinct genuine moment triples. In particular this is a bound on the number of distinct triples, not on the number of representations of one triple.

**Occupancy without a rank assumption.** For a true subalphabet \(C\), put \(S=6 f(C)\), the sixfold ordinary sumset. If \(m=|C\cap (N+[0,H])|\), then
\[
 m^6\le L |S|(1+H^3/|N|)(1+H^2/|N|).
\]
The sixfold raw moment vectors of those \(m\) actual points occupy at least \(m^6/L\) different triples, by Cauchy and the critical discrete cubic moment-curve estimate for the twelfth moment. Partition by the *actual* summed score \(s\in S\) and use the two carries above. Translated raw intervals, fixed nonpure cubics, and holed raw sets are all allowed. The sparse weighted VMVT input is [Bourgain–Demeter–Guth, Theorem 4.1](https://annals.math.princeton.edu/2016/184-2/p07); a related proof architecture, but a different hypothesis, appears in [Kerr–Mohammadi, Theorem 3 and (15)–(19)](https://arxiv.org/pdf/1803.10373), for one polynomial congruence in a square, not the size of the sixfold score sumset of the actual roots.

For example, if the original moment is \(T=n^{5+\delta}\) and a genuine compact \(C\) of the near-full reduction has \(|6 f(C)|\le L n^{3-\delta}\), then **every** length-\(O(n)\) window on \(|x|\asymp n^2\) holds at most \(L n^{2/3-\delta/6}\) of its roots. One need not choose any preferred window in advance or assert that scores fill a fixed-rank box.

**All amplitudes, with no small score-sumset hypothesis.** For *any* true \(B\subset N+[0,H]\) of \(m\) roots,
\[
 T_8(B)\ \le L m^4 G,\qquad
 G=(1+H^2/|N|)(1+H^3/|N|)^{1/3}.
\]
Apply [(3) of the actual moment-plane estimate](original-cubic-eighth-actual-moment-plane-lattice.md) to \(Q(t)=t\). For eight score-equal roots, the true signed first defect is \(O_f(H^2/|N|+H^3/N^2)\) by expanding at \(N\), so only \(O(1+H^2/|N|)\) parallel lines are possible. On the twelve-slot homogeneous locus with first defect zero, \((3aN+b)p_2+a p_3=0\); the possible \(p_3\) have step \(\gg_f |N|\) as \(\gcd(a,3aN+b)\le |a|\). Thus the line meets at most \(O_f(1+H^3/|N|)\) moment vectors, which enter to exponent \(1/3\), not one. This is an application of the existing planar sixth and full cubic twelfth input, not a new estimate for every cubic phase.

Partition a fixed shell \(|x|\asymp N_0\) into width \(O(H)\) windows in a bounded number of staggered systems so every close pair in the same signed shell belongs to at least one window. For one system let \(B_2(\theta)=\sum_I|F_{A\cap I}(\theta)|^2\); Minkowski gives \(\|B_2\|_4\le L n G^{1/4}\), with \(|N|\asymp N_0\) in \(G\). Orthogonality, absolute values and Hölder imply that the number of original octets with **one specified pair of opposite-score slots** in one such window is at most \(L n G^{1/4} T^{3/4}\). For equally signed slots use \(\big|\sum_I F_{A\cap I}^2\big|\le B_2\); the bound is identical. The rest of the octet is unrestricted. Thus at \(N_0\asymp n^2,\ T\ge n^{5+\delta}\), up to power-small original mass every such pair has physical distance exceeding \(n^{11/9+\delta/3-\epsilon}\) (for the improving range \(0<\delta<1/3\)). Indeed for \(H=n^\alpha,\ \alpha\ge1\), \(G\ll n^{3\alpha-8/3}\). Compare with the older height-independent short-pair criterion \(H<n^{1+\delta-\epsilon}\). This does not prohibit many genuinely far pairs, or establish the endpoint without a mechanism to count them.

**Finite-width saturation of the raw carry factor.** For a full interval of \(H\) points at \(N\asymp H^2\), the six raw moments occupy at least \(H^6/L\) triples while the total six-score range is \(O_f(N^2H)=O_f(H^5)\). Some single score already has at least \(H/L\) different genuine triples. The order \(K\asymp H\) at this transition cannot be uniformly improved by discarding the true arithmetic of the chosen compact set. This example is not an excess over the \(n^5\) target.


**Whole unions of windows.** On a monotone portion of the high shell let \(k\) disjoint equal-width raw windows have true score ranges \(J_i\) (intervals of comparable lengths). Let \(R\) be the maximum number of ordered window quadruples whose four summed score intervals cover an integer. Orthogonality and Cauchy at each fixed four-score sum give \(T_8(A)\le R\int(\sum_i |F_i|^2)^4\le L R n^4 G\) when the windows cover the entire alphabet. Moreover \(R\ll k^3\): after the first three intervals there are only constantly many disjoint last intervals of comparable length meeting the remaining target interval. At \(H=n,\ N_0\asymp n^2\) this includes unions of up to \(n^{2/9}\) windows at arbitrary positions in the shell. No independence across windows is assumed. [Unconditional support calculation, exact nonzero carry example and the separate compactness count](https://github.com/Su-long-ai/math/blob/31033978e0a64ce581251c587dc5317171d99915/notes/support-original-high-shell-moment-carry-and-marked-window-upper.md); [GitHub actual-root regression](https://github.com/Su-long-ai/math/actions/runs/48809315044/job/150068124235).
