# The actual three Abel traces at one old lag prime: sharp Mellin and primitive two-digit bounds

**Unrestricted scalar E8 OPEN.** This treats the three *same-shore physical pairings* in the [absolute/projective trace checkpoint](https://github.com/Su-long-ai/math/blob/c4e59253988949c96b476c36b56bbeeea5d06c9d/checkpoints/original-absolute-and-projective-trace-shapes.md). It does not substitute a new phase for the B09 phase or identify the fresh multiplication primes with lag primes. There is a true same-pair weighted operator and an exact conditional *finite rooted level* null; no signed lower on a scalar-excess roster is asserted.

## 1. A true old-prime trace and its root multiplicity

Fix \(f(x)=x^3+\kappa x\) after the usual fixed depression; fix an actual nonzero lag \(s\) and its actual corresponding four-root shores, with signed coordinates \((x,v,-y,-u)\). On each shore let \(\ell,U_1,U_2,U_3\) be the four Hadamard forms, in the orientation of the [internal physical shape calculation](https://github.com/Su-long-ai/math/blob/d98e9c46b8b643c3f5ed344cc16ac931893e5f3c/notes/original-hadamard-absolute-and-projective-shape.md). Write \(N_i=s-\ell(\sum b_j^2+2\kappa-m_i)\) for the literal integer from pairing \(i\); \(m_i\) is its pair product sum. Put \(A_i=s+N_i,\ \omega=3U_1U_2U_3/4\). The physical score and three coordinates give
\[
 \ell U_i^2=4(A_i-\omega),\qquad
 28\omega=\ell^3+16\kappa\ell+12\sum A_i-16s,\qquad
 \ell^3\omega^2=36\prod_i(A_i-\omega).                     \tag{1}
\]
In characteristic \(p>7\), eliminating \(\omega\) gives degree nine in \(\ell\), with constant leading coefficient \(64/28^3\). Thus on \(\ell\ne0\bmod p\), any actual \(N=(N_1,N_2,N_3)\bmod p\) has at most \(9\cdot8=72\) physical signed raw tuples at prescribed \(s\bmod p\). No injection of unsupplied field cubics is presumed.

For every \(m\ge1\), the same 72 bound holds modulo \(p^m\) on the chart where the actual \(\ell\) is a simple root of the degree-nine polynomial modulo \(p\), and all \(\ell,U_i\) are units. Every such coarse physical row has a *unique* lift in its own raw residue class for **every** lift of its \(N\)-tuple at fixed \(s\bmod p^m\): Hensel lifts the \(\ell\) root and then the three square roots. The square of the product equation in (1) gives the unsquared sign chosen in that coarse class (the two unit signs are distinct; their sum is a unit if they agree modulo \(p\)). Inverting the Hadamard map recovers the actual four raw slots; the first two equations then also give the prescribed cubic score exactly modulo \(p^m\). This is local necessary-and-sufficient, not just an elimination upper.

This open projection is genuinely generic. For \(\kappa=s=0\), the polynomial in \(\omega\) is \(64\omega^3-48(\sum N_i)\omega^2+36(\sum_{i<j}N_iN_j)\omega-36\prod N_i\). At \(N=(1,2,3)\) its three roots modulo 31 are \(12,14,25\), simple and with \(28\omega-72\ne0\). Hence over characteristic zero the polynomial in \(\ell\) at that specialization is separable, and \(\ell\,\prod U_i\ne0\); homothetically replace \(N_i,\ell\) by \(L^3N_i,L\ell\) to see the nonzero leading discriminant term for every fixed \(\kappa\) at \(s=0\). Over large good \(p\) the same assertion about the polynomial in \(N\) follows, but no power-saving discard of this exceptional raw locus on the hypothetical sparse marked roster is assumed. In the all-signed-distinct *physical* residue chart, \(\ell=0\) at \(p\mid s\) would imply \(e_1=e_3=0\) for the quartic with roots \(b_i\), hence an even quartic and opposite raw residues, a prohibited alias. This last claim needs signed isolation, not ordinary score isolation.

For two actual shores at \(s\), write \(a=N_i(E),b=N_i(F)\). At the **actual old** prime \(p\mid s\) the rational Abel trace itself has a forced factor \(s\), and its regularization is exactly
\[
 R_s(a,b)=\mathcal T_i/s=2(a+b)(ab-s^2)/(a-b)^2.            \tag{2}
\]
This is for the actual internal Abel trace (sum of the two elliptic abscissae), not a new calibration, and not the raw cross-ratio or full \(V\). We work on the stated chart \(a,b,a+b,a-b\in\mathbb Z_p^\times\). The inactive or dead chart is *not* in the projection. At \(m=1,2\), since \(p\mid s\), (2) is \(aF(b/a)\bmod p^m\) with \(F(\lambda)=2\lambda(1+\lambda)/(1-\lambda)^2\). At higher powers use (2), not its possibly false fully homogeneous approximation.

## 2. One old-prime complete factor, and the true weighted product

For every nonprincipal \(\chi\) modulo \(p\), the one-coordinate matrix of \(\chi(R_s(a,b))\), zero off the chart, on \(\mathbb F_p^\times\) has \(\ell^2\)-operator norm at most \(2\sqrt p\). In fact \(b=a\lambda\) makes the multiplicative Fourier basis a weighted permutation: from basis vector \(\eta\) it goes to \(\chi\eta\) with coefficient
\[
  \sum_{\lambda\ne0,-1,1}\eta(\lambda)\chi(F(\lambda)).
\]
The simple zero at \(-1\) gives nontrivial tame Kummer monodromy for every \(\eta\), independent of the order of \(\chi\); the only removed places are \(0,-1,1,\infty\). The rank-one upper \(2\sqrt p\) is trace formula, tame Euler characteristic and [Deligne, Weil II, Theorem 3.3.1](https://www.numdam.org/item/PMIHES_1980__52__137_0/), with \(H_c^0,H_c^2=0\) and \(\dim H_c^1=2\). There is no second independent prime or Fourier re-weighting on the original integer rows.

Thus for \(r\) genuinely active coordinates out of the three, and remaining inactive coordinates with the same chart mask, the tensor norm is \(O(p^{3-r/2})\). Projection is **first** the pushforward of each actual shore weight \(w(E)\) to \(N(E)\), including any unary restriction already in force, and **then** contraction by the tensor. No Fourier change of the original outer \(s,p\) bins occurs. Concretely if \(A_1,A_2\) are the two normalized positive shore measures (not necessarily the same), and \(a_j=\max_z (N_*A_j)(z)\), the normalized signed sum is bounded by
\[
                    O(p^{3-r/2}\sqrt{a_1a_2}).           \tag{3}
\]
If the actual two-raw-slot residue atom is \(\le p^{-7/4+o(1)}\) on each shore of this same \(s,p\) weight, then (1) gives \(a_j\le 72p^{-7/4+o(1)}\). For three nonprincipal Mellin modes (3) is \(p^{-1/4+o(1)}\) relative to the whole original shore-product bin. It is *not* such a saving relative to a further co-bin that originally cost \(1/p\). A fixed coordinate co-bin can be inserted as a direct sum of remaining two tensor factors, but that bound does not recover the extra \(1/p\). Intersection with an arbitrary two-shore mask is not covered by (3); only product of the literal coordinate masks and arbitrary unary shore masks is covered. This matters for physical repeat deletions or side tests: either they are accounted outside the signed comparison, or their operator must be checked separately.

An independently useful null at \(m=1\): under uniform independent \(N\)-letters on the unit chart the mean of a nonprincipal trace Mellin factor is exactly zero (average its simultaneous dilation \(a,b\mapsto ua,ub\)). Under completed **physical** mod-\(p\) signed shores its weights may not be uniform in \(N\); (1), (3) give a bound, not automatic equality of those two laws. In the pure mod-\(p\) case the true physical dilation gives exact zero if \(\prod_i\chi_i^3\ne1\); in the general fixed cubic that dilation is not a score-preserving operation.

## 3. Genuine \(p^2\) and deeper full trace estimates

On \(\mathbb Z/p^2\mathbb Z\) let a one-trace factor be \(e_{p^2}(\xi R_s)\chi(R_s)\), with \(\chi(1+ph)=e_p(\beta h)\). Suppose \((\xi\bmod p,\beta)\ne(0,0)\). Write raw **\(N\)-letters** \(a=a_0+pi,b=b_0+pj\). Its top lift factor is exactly
\[
 e_p\!\left(i(\xi\partial_aR_s+\beta\partial_a\log R_s)
             +j(\xi\partial_bR_s+\beta\partial_b\log R_s)\right),       \tag{4}
\]
derivatives evaluated at the coarse units. A unitary additive transform on the two top digits therefore gives a unique matrix entry of modulus \(p\) per live coarse pair \((a_0,b_0)\). Counting transformed indices, for each fixed \(a_0\) and each row Fourier frequency, the possible \(b_0\)'s solve a nonconstant rational equation of bounded degree in \(b_0/a_0\). Indeed for \(\xi\ne0\), \(\partial_a R_s,\partial_bR_s\) have pole order three at \(\lambda=1\), while their log counterparts only order one; for \(\xi=0,\beta\ne0\) the latter poles alone suffice. This argument works on columns with \(b_0\) fixed as well. It needs no pair-exclusion for a degenerate mixed Hessian. Schur bounds the counting operator by \(O(p)\).

With three genuinely active primitive mixed trace phases the old-prime-square tensor norm is \(O(p^3)\). For instance a true joint old-\(p^2\) \(N\)-atom \(\le p^{-3-\epsilon}\) on each shore yields an actual saving \(p^{-\epsilon}\) on the whole product bin. The earlier coarse \(p^{-7/4}\) cap is not that assertion.

For arbitrary \(m\ge2\) take *pure* primitive Mellin on each active coordinate and choose a genuine old prime with \((-2/p)=-1\). Then the coarse mixed log derivative is
\[
 \partial_a\partial_b\log R_s \equiv
  -\frac{3+2\lambda+3\lambda^2}{a^2(1-\lambda^2)^2}\pmod p.
\]
The numerator discriminant \(-32\) explains the explicit inert condition; the pole at \(\lambda=1\) stays genuinely private. The counting norm is \(O(p^{m/2})\) in one coordinate even when \(v_p(s)=1\). For \(m=2k\), fix residues \(a_0,b_0\bmod p^k\), transform additive last \(k\) digits using the restriction of the same primitive character to \(1+p^k\), and obtain a weight \(p^k\) per allowed coarse pair. At any fixed row Fourier target the derivative congruence in the other letter lifts uniquely per residue root by the mixed derivative unit. Columns are identical. For \(m=2k+1\), there is also one true middle digit on each side. After the top transform, each bounded-degree coarse block has the \(p^k\) multiplier, unary linear/quadratic phases, and a \(p\)-by-\(p\) Fourier matrix at the nonzero mixed quadratic coefficient. Its norm is \(p^k\sqrt p\). Here the log of the unit quotient relative to the coarse base is used only on \(1+p^k\); the Taylor remainder is zero modulo \(p^m\) since \(3k\ge2k+1\). The physical \(N\)-lift and chart hypotheses remain those of §1. At split primes any further bad ratio exclusion must be counted; for all primes the preceding \(p^2\) mixed result has no such ratio exclusion.

## 4. Conditional complete physical law for the same old trace

Fix the two actual coarse raw classes modulo \(p^{m-1}\) of an on-chart pair, satisfying the \(\ell\)-simple and Hadamard-unit hypotheses of §1, and impose the same original lag modulo \(p^m\). Uniform finite *physical* lifts in those two classes are precisely independent uniform top \(N\) digits. This follows from the unramified converse in §1; it does not identify a sparse given integer dictionary with its completion. Thus the actual fixed-mode conditional expectation of a primitive mixed trace phase is its base factor times
\[
  {\bf1}_{\,\xi R_s(a_0,b_0)+\beta=0\bmod p}.
\]
In fact the two Fourier frequencies vanish simultaneously exactly there: modulo \(p\), \(R_s\) is degree one homogeneous, \(a\partial_aR_s+b\partial_bR_s=R_s\) is a unit, and the vector in (4) is \((\xi+\beta/R_s)\nabla R_s\). The three-coordinate complete conditional mean is the product of those indicators and base phases for the chosen coordinates. In particular it vanishes *exactly* for any pure primitive Mellin factor, with no choice of frequency based on the actual pair. With additive plus Mellin one must retain the nonzero structural conditional part; just subtracting a uniform additive-plus-Mellin mean can misprice those modes. If the coarse class is ramified or the original winding pair is already selected by a finer congruence, this top digit law need not apply.

This new phase is an actual function of the original \((E,F)\), but there is no known old-\(p\) positive extraction forcing an excess over this complete conditional law, no comparison of the three-word spectrum to the number of attained *rational* trace packets, and no global theorem. In particular the [critical height old-B09 counter-null](https://github.com/Su-long-ai/math/blob/cfd12e80651d54e997d5a42c26e03ca47cc37eb7/notes/support-critical-height-native-jet-null.md) is on a different literal phase and is a genuine integer-roster obstruction, whereas §4 is a finite completion calculation on these particular three traces.

[Reproducible regression](https://github.com/Su-long-ai/math/blob/fe6e6425bcf8d13b115c895abbde07c14a87d9fd/experiments/support-original-old-prime-trace-spectrum.js): four genuine eight-distinct fixed-lag positive-integer octets (pure and nonpure, including (pmid s) with (v_p(s)=1)); 106,180 physical coarse rows, 575,072 lifted rows, 91,520 exact phase-lift comparisons, 7,612 transformed sparse row/column frequency groups, and 4,576 exact third-digit mixed-log comparisons. The finite prime examples also verify both appearances and disappearances of the Hessian exception. Run `node experiments/support-original-old-prime-trace-spectrum.js`.
