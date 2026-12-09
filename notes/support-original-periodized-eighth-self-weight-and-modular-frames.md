# Periodized original eighth self-weight with actual modular frames

**Scope.** A support theorem on the positive original weighted p-ledger, and on a deterministic periodization of its original unweighted eighth-moment density. It is not an upper bound for the eighth moment. Nothing below replaces the physical cubic rows by complete finite-field rows; equally, the deterministic periodization is not the original *unshifted* angular test.

## 1. Two measures, only one definition of full moment

Fix an odd depressed integral cubic \(f=x^3+\kappa x\) (the same argument allows a fixed nonzero leading coefficient), a palette \(A\) of \(n\) actual integers on an injective, strictly monotone positive tail, with polynomial height, and \(F(\theta)=\sum_{x\in A} e(f(x)\theta)\). Assume \(T=T_8=\int|F|^8\ge n^{5+\delta}\), for fixed \(\delta>0\). Use \(T_j=\int|F|^j\), normalized Haar measure, and \(L\) for a factor \(n^{o(1)}\), with dependence on the cubic and the fixed height bound allowed. Here \(m_C=\widehat{|F|^4}(C)\) is the **full unweighted** count of actual ordered quartets
\[
E=(a,y,A_1,Z),\qquad G(E)=f(a)-f(y),\qquad C(E)=G(E)-f(A_1)+f(Z).
\]
Thus \(T=\sum_Cm_C^2\). The two-root difference has count \(r(0)=n\) and \(r(d)\ll L\) for \(d\ne0\) by factorization in the integer gap, so \(T_4=\sum_d r(d)^2\ll Ln^2\); \(T_6\le\sqrt{T T_4}\) by Cauchy. These statements all concern the full palette.

In the **separate positive ledger**, first delete quartets with an internal repeated physical root or a zero chord. The count \(b_C\) of such rows satisfies \(\sum b_C^2\ll Ln^4\): for an opposite-sign cancellation at a specified repetition use \(b_C=n r(C)\); for a same-sign repetition fix the repeated root and use the binary sum divisor bound except at its one exceptional zero score (this gives \(b_C\ll Ln\), \(\sum b_C\ll n^3\)). These binary sum bounds follow by odd reflection, with the trivial zero-score atom bounded by \(n\). Minkowski gives \(\sum_C (m_C-b_C)^2\gg T\). Discard levels of size below \(n^{1+\delta/2}\) using \(\sum_Cm_C=n^4\); one dyadic stock then consists of \(N\) exact levels with surviving row counts in \([V,2V]\), where \(\Theta=NV^2\gg T/L\) and \(V\ge n^{1+\delta/2}\). Every row, label, root and score below refers to these original integers; the letter \(V\) is a dyad population, not a chord score.

## 2. Cap the physical bins; no equidistribution assumed

Take native primes \(p\in[P,2P]\), \(P=n^{1+\beta}\), \(0<\beta<\delta/10\), and write \(J\asymp P/\log P\) for their number. Group source rows by the exact \(C\) and \(G(E)\pmod p\). Denote the full dyaded bin at \(p\) by \(B_p\). We have
\[
 \sum_p\sum_{B_p}|B_p|^2\ll JL\Theta(P^{-1}+V^{-1}).
\]
Indeed an equal-\(G\) partner has both nonzero exact chord scores known, giving only \(L\) possibilities, whereas a nonzero integer \(G(E)-G(E')\) has bounded height and hence only \(O(1)\) prime divisors in this native interval. This is the actual pair-count reason for the cap, also used in [the factorizable Mellin supplier](./support-original-factorizable-gap-scalar-high-mellin-supplier.md).

Choose \(R=L_{\rm cap} V/P\), where \(L_{\rm cap}=n^{o(1)}\) dominates the loss \(L\) in this bound by a divergent factor. Remove every bin of size \(>R\) before positive Cauchy. The total removed rows, times \(V\), are bounded by \(V/R\) times the displayed bound, which is \(o(J\Theta)\). Deleting unary root aliases costs \(o(J\Theta)\) in the same measure: each fixed root loses \(O(n)\) native primes to genuine nonzero collisions with other palette scores, a fraction \(O(n/J)=o(1)\). This gives between all remaining \(p\) at least \(\gg J\Theta/P\) ordered matched pairs by Cauchy in the bins (equivalently in all levels and then in \(p\)). Retain full physical distinctness and \(G(E)\ne G(E')\): equal \(G\) costs \(J L\Theta/V=o(J\Theta/P)\). A single equality between a source and target slot costs \(\ll n T_6\) exact pairs before marking primes, since fixing the equal root leaves a prescribed linear sum of six signed cubic values, bounded by \(T_6\) via its Fourier integral, irrespective of the signs. Each such pair with unequal \(G\) is marked by only \(O(1)\) primes, so this is \(o(J\Theta/P)\). All resulting bank weights are nonnegative true octet counts, linear in \(J\), not heuristic weights.

For an integer coefficient word \(c\cdot E\), native means \(c\) is an integer multiple of \((1,-1,-1,1)\), acting on the four **scores** \(f(a),f(y),f(A_1),f(Z)\). Use [the native line-word lemma](../checkpoints/original-native-linear-quartet-words-and-growing-sixteen-root-lattice.md), §1, on all nonnative words of coefficient height at most \(H=n^\zeta\). Modulo native multiples there are \(O(H^3)\) choices. For each word, at a fixed \(p\) it prices all different-\(G\) equal-word pairs in the **underlying bin** by \(Ln^3\), prior to choosing counterpart octets. Remove every bin row participating in such a collision, including ones whose counterpart set might be empty. An affected row costs at most \(Ln\) live counterpart octets: choose a first upper root, read the second by score isolation modulo \(p\), and use the exact lower binary difference. Hence simultaneous deletion costs \(\ll J L H^3 n^4=o(J\Theta/P)\) when \(3\zeta<\delta-\beta\) strictly. Exact word atoms in each remaining bin have size \(\ll L\), with only same-\(G\) rows left to consider. This conclusion uses the actual collision lemma, not an assumption about an arbitrary row family.

## 3. One auxiliary prime on the same original bank

Average over ordinary auxiliary primes \(\ell\in[Q,2Q]\), \(Q=n^b\), \(0<b<\delta/10\) and choose \(0<\eta<1\) with \(3\zeta<b\eta\), strictly. Since \(V/P\gg n^{\delta/2-\beta}\), we have \(R\gg Q\). In any remaining bin \(B\) and for any paid nonnative word, the expected number of ordered pairs with equal word value modulo \(\ell\) is
\[
 \ll L\bigl(|B|+|B|^2/Q\bigr).
\]
The equal-integer atom bound gives the first term; every nonzero integer word difference has bounded polynomial height and only \(O(1)\) prime factors in \([Q,2Q]\), giving the second. Do not remove a whole bin when one residue is unusually populated. For a chosen \(\ell\) and word, write \(M_v\) for the size in residue \(v\), and remove only rows in residues of size \(>D=R Q^{-1+\eta}\). Their number is at most \(\sum_v M_v^2/D\). Since \(|B|\le R\) and \(Q\le R\), its expectation is
\[
 \ll \frac{L(|B|+|B|^2/Q)}{R Q^{-1+\eta}}\ll L |B| Q^{-\eta}.
\]
Charge each removed row by the actual at-most-\(R\) partners on either shore, and sum over \(O(H^3)\) effective paid words. Since \(\sum_B |B|\ll NV\) at each \(p\), the expected octet loss is \(\ll J L H^3 RNV Q^{-\eta}=o(J\Theta/P)\). Hence fix a **single** \(\ell\) preserving \(\gg J\Theta/P\) physical bank weight \(W\), with absolute cap \(R Q^{-1+\eta}\) throughout every retained bin for every paid residue and word. Simultaneous deletion only decreases all remaining atom sizes; the same cap applies to every later substock. For a fixed or subpower dictionary one may take \(D=L'R/Q\) with a sufficiently large subpower margin \(L'\), by the same bound. This price is almost the natural size \(R/Q\); it does not assert pointwise equidistribution.

To obtain both exact-level modular frames and a single dense periodic component, write \(W(c)\) for the preserved weight over \(C\equiv c\bmod\ell\), and \(N_c\) for the number of initial dyad levels in that class. Select a class with
\[
 W(c)\gg W/\ell,\qquad W(c)\gg JN_cV^2/P.
\]
Indeed discard classes violating the second bound with a sufficiently small absolute constant; their total weight is below \(W/2\), since \(\sum N_c=N\). Choose a largest remaining class. The cap also gives \(W(c)\ll L JN_c V^2/P\), and therefore the **full** moment contribution \(T_c=\sum_{C\equiv c}m_C^2\) satisfies \(T_c\ge N_cV^2\gg W(c)P/(LJ)\gg T/(L\ell)\). This last bound uses only retained counts as a lower bound for full \(m_C\); it does not identify full and cleaned counts.

In the chosen class perform full-source and four-exchange peeling as in [the rooted four-octet physical exchange](../checkpoints/original-native-furedi-four-octet-exchange-and-five-root-switch.md), keeping only near-minimal ingredients: drop live sources \((p,E)\) of degree below \(h=(V/P)n^{-\epsilon}\), where \(0<\epsilon<b/4\), and sources without the requisite private four-edge switches. Heavy-source losses are at most \(2JN_c Vh=o(W(c))\). The historical Füredi bad-edge bound is \(O(s n^3)\) per native \(p\) on physical source quartets wanting \(s\) private switches (with the usual fixed role coloring), hence its weighted price is at most \(JL s n^4\) using the physical source extension bound \(\ll Ln\). With \(s=n^\tau\) and \(\tau<\delta-\beta-b\) strictly this is \(o(W(c))\), even under recursive peeling via the same earliest-deletion charge. Ordinary source/target or different-frame root vetoes can be imposed using that established private switch supply, and the \(L\) fixed-target-root extension bound. No other simultaneous gates are needed for this theorem; separately co-tagged or phase-screened banks require their own surviving-weight bounds.

Fix the native \(p\), exact seed and a subsequence of these actual switches before evaluation at an angle. Fill the heavy target fibers greedily. Any specified short integer relation involving a fresh nonnative quartet word is ruled out throughout \(\ell\mathbf Z\) in its **integer** frequency: at its last such fresh row, the earlier words are fixed and the later native words are known from their exact \(C\)'s. This is one residue veto of price at most \(R Q^{-1+\eta}\). For example, choose tiny fixed \(\zeta,\rho,\tau,\epsilon>0\), with \(\rho<\tau\), so that
\[
 n^\rho(4H+1)^{48}R Q^{-1+\eta}+Ls=o(h)
\]
and all earlier strict inequalities hold. Then \(n^\rho\) frames with the terms of any two-frame height-\(H\) expansion can be greedily completed (for each new frame, consider all the already fixed frames). Each such frame has three fresh target quartets; a nonzero word in three independent score coordinates per quartet is nonnative when the fourth coefficient is zero. More generally this eliminates the two-frame terms with a nonnative fresh word; it does not eliminate terms involving old angles alone, or pure native combinations. A prescribed constant offset from an already fixed integer score word is harmless and costs one residue veto; an unrestricted external dictionary does not fit the budget. In addition, the previously given four-octet upper and lower circulations are genuinely equal and nonzero multiples of their actual native \(p\): the source cancellation is coordinate-wise, and the upper circulation has a fresh nonnative word, so it can be included among the residue vetoes. This is true orthogonality under every \(1/\ell\)-periodic circle density, with no Fourier-support cardinality assumption. If exact phases use other coordinate charts or words outside this coefficient range, their mode relation to the paid score words must be shown separately.

## 4. The periodic density still comes from the full original eighth moment

For each class of positive \(T_c\), put
\[
 G_c(\theta)=\sum_{C\equiv c\,(\ell)}m_C e(C\theta),\quad
 w_c=|G_c|^2/T_c,\quad
 \nu=|F|^8/T,\quad w_\ell=\mathcal P_\ell\nu,\quad
 \mathcal P_\ell H(\theta)=\ell^{-1}\sum_{j=0}^{\ell-1}H(\theta+j/\ell).
\]
Then \(w_\ell=\sum_c(T_c/T)w_c\) identically, by discrete projection of the exact pairs of full \(C\)-levels. Both \(w_c\) and \(w_\ell\) have integral one and Fourier support in \(\ell\mathbf Z\). Their support need not be small. Since
\[
 \int\overline{G_c}\,|F|^4=T_c,\qquad
 T_c^2\le \left(\int |G_c|^2|F|^2\right)\left(\int|F|^6\right),
\]
we obtain \(\int |F|^2 w_c\ge T_c/T_6\) and
\[
 \int |F|^2 w_\ell\ge \frac{\sum_c T_c^2}{T T_6}
 \ge \frac{T}{\ell T_6}\ge \ell^{-1}\sqrt{T/T_4}.
\]
The chosen \(c\) has the same lower bound up to subpower factors. Both beat the self-scale \(n\) by a fixed power under these hypotheses. Thus periodization has not reduced the density to a thin set of Fourier modes, nor washed out the eighth-moment concentration in this explicit mean sense.

For every unchanged, already selected p-specific frame test \(H\), the bridge to the full original density is exactly
\[
 \int w_\ell H=\int \nu\,\mathcal P_\ell H.
\]
The projection translates the **same single angle** by \(j/\ell\) in all factors of the test, not each frame by independent translations; it makes no data-dependent retuning of phases, samples or coefficients. If the test was periodic already this is the original unchanged angular expectation. Usually it is not: positive Fourier mass at a physical difference outside \(\ell\mathbf Z\) is discarded. The only immediate nonnegative comparison is \(\nu\le\ell w_\ell\); applying it to a \(1/r\) frame-variance bound gives \(\ell/r\), not a saving here. Simply raising the mixing moment does not remove this cost by imposing full exact modular orthogonality. Indeed fix even one free score \(v_j\) per frame. Exact exclusion of all nonempty two-sided \(k\)-frame mode collisions mod \(\ell\) forces the \(\binom{r}{k}\) sums \(\sum_{j\in S}v_j\) for \(k\)-element subsets \(S\) to be distinct mod \(\ell\); if two collide, cancel their intersection to get a prohibited joint mode. Thus \(\binom{r}{k}\le\ell\), hence \(r^k\ll_k\ell\) for fixed \(k\). A putative uniform exact \(r^{-k}\) bound by this method alone cannot absorb the pointwise transfer factor \(\ell\) by a power. This is a limitation on exact orthogonality for all these modes, not on finer weighted cancellation.

A sharp unshifted transfer or a contradiction using solely the periodized tests remains missing, as does the unrestricted scalar theorem.

## 5. A direct unshifted above-self observable on the original pair law

There is a further choice at the same auxiliary-prime averaging step. Require also
\[
 N_\ell=\#\{(a,b)\in A^2:a\ne b,\ \ell\mid f(a)-f(b)\}\ll L n^2/\ell .
\]
A nonzero true score difference has \(O(1)\) candidate prime divisors, so its averaged incidence is \(O(L/Q)\). Markov with a divergent subpower factor leaves \(1-o(1)\) of candidate auxiliary primes. The earlier octet-deletion estimate also leaves \(1-o(1)\) of prime candidates, hence the same actual \(\ell\) can satisfy both conclusions.

Use the actual same-residue chord polynomial
\[
 B_\ell(\theta)=\sum_{r\bmod\ell}\left|\sum_{a:\,f(a)\equiv r\,(\ell)}e(f(a)\theta)\right|^2
 =\mathcal P_\ell(|F|^2)(\theta)\ge0.
\]
This is itself \(1/\ell\)-periodic; it is not the unknown frame test. Its mass is \(n\), its nonconstant Fourier coefficients are \(r(d)1_{\ell\mid d}\), and \(B_\ell(0)=n+N_\ell\). Without shifting or rebinding \(\nu\), §4 gives
\[
 \int\nu(B_\ell-n)=\int w_\ell(|F|^2-n)\gg T/(\ell T_6).
\]
Let \(K=\nu*\widetilde\nu\), so \(K\,d\theta\) is the **original** law of \(\alpha-\beta\) for independent \(\alpha,\beta\sim\nu\,d\theta\). Its Fourier coefficients are \(|\widehat\nu(d)|^2\), and the original same-residue off-self statistic satisfies
\[
 \mathcal A_\ell:=\int K(B_\ell-n)
 =\sum_{d\ne0,\,\ell\mid d}r(d)|\widehat\nu(d)|^2
 \gg\frac{T^2}{\ell^2 T_6^2 N_\ell}
 \gg\frac{T}{L\ell n^4}\gg n .
\]
The first lower inequality is weighted Cauchy applied to the preceding first moment. Thus the chosen periodic experiment does produce a concrete large test on the unchanged original \(\nu\times\nu\) law, although it is an old-angle chord statistic rather than a correlation with a fresh p-specific mode.

One can still discard late periodic major-arc masks at the same threshold as for the original unrestricted chord statistic. For any \(q\)-periodic indicators (period \(1/q\)) of masses \(w_q\), one per distinct \(q\le n^{O(1)}\), with \(W=\sum w_q\le1/4\) and \(\Delta=\max_q w_q\), put \(J_\ell=B_\ell K\ge0\). For a nonzero Fourier mode of \(J_\ell\), only the divisor choices \(q\mid d\) survive and each contributes at most \(\Delta\). All coefficients of \(J_\ell\) are nonnegative, so
\[
 \sum_q\int m_qJ_\ell
 \le W(n+\mathcal A_\ell)+L\Delta B_\ell(0)K(0),\qquad
 B_\ell(0)K(0)\ll L n^{10}/(\ell T).
\]
Here \(K(0)=T_{16}/T^2\le n^8/T\) follows from \(|F|\le n\). Thus if \(\Delta\ll n^{-\epsilon_1}T^2/(L n^{14})\) with a fixed margin \(\epsilon_1>0\), the last error is \(o(\mathcal A_\ell)\). A strict minor set (outside the entire union) retains a fixed fraction of the \(J_\ell\) integral. In particular it contains actual differences \(\alpha-\beta\) of the original law with \(B_\ell(\alpha-\beta)>n+c\mathcal A_\ell\) for an absolute \(c>0\). The same integral upper bound holds for masks \(0\le m_q\le1\), but then the conclusion is about leftover weight \(1-\min(1,\sum m_q)\), not the complement of supports.

For an unshifted **condition** on the original pair law such as \(B_\ell(\alpha-\beta)\ge n+c\mathcal A_\ell\), its indicator is itself \(1/\ell\)-periodic. The already frozen frame tests consequently have their same \(1/r\) bound for the common-shift-averaged variance on this exact conditioned old statistic: project the positive weighted law \(K\,1_{\{B_\ell\text{ above threshold}\}}\), normalize, and apply §3. This uses neither a fresh per-frame dither nor independent angle choices. It still does not convert that bound to a fresh unshifted frame test, nor prove that the conjunction with a nonperiodic minor mask is invariant.

One can even work with actual **input** residue classes:
\[
 B_\ell^{\rm in}=\sum_{r\bmod\ell}\left|\sum_{a:\,a\equiv r\,(\ell)}e(f(a)\theta)\right|^2.
\]
At each output residue there are at most three input residue classes (exclude the finitely many primes dividing the fixed leading coefficient), so \(B_\ell\le3B_\ell^{\rm in}\) pointwise by Cauchy. The latter has nonnegative Fourier coefficients, is already periodic, and \(B_\ell^{\rm in}(0)\le B_\ell(0)\). Its original first and pair self-excess lower bounds remain valid up to constants because both exceed \(n\) by a power; the strict-minor mask argument is identical. This versions the unchanged observable entirely using the true input congruence \(\ell\mid(a-b)\).


Both sampled angles can also be required to retain near-natural original amplitude. An exact sharp clipping leaves infinitely many frequencies, so for the minor masks use a bounded trigonometric cutoff. Set
\[
 h_0=\varepsilon_0/\ell,\qquad
 a_0=\frac1{2n^2}\sqrt{h_0T/T_4},\qquad m=\lceil n^4\rceil
\]
for sufficiently small fixed \(\varepsilon_0>0\). Here \(0<a_0<1/4\), and \(ma_0\) grows as a power of \(n\). With \(S(x)=\Pr\{\operatorname{Binomial}(m,x)\ge\lceil m a_0\rceil\}\), \(0\le S\le1\) on \([0,1]\), \(S(x)\le \exp(-cma_0)\) on \(x\le a_0/2\), and \(1-S(x)\le\exp(-cma_0)\) on \(x\ge2a_0\). These bounds follow directly from the exponential Markov inequality with factors \(2^{\pm Y}\) for the binomial \(Y\).

Put \(\nu_S=\nu S(|F|^2/n^2)\le\nu\), not renormalized, and \(K_S=\nu_S*\widetilde{\nu_S}\). The \(S\) factor is a polynomial of degree \(m\), so \(K_S\) is finite Fourier height \(n^{O(1)}\); its Fourier coefficients are nonnegative and \(K_S(0)\le K(0)\). For \(x=|F|^2/n^2<2a_0\) one has \(|F|^4<h_0T/T_4\); therefore, using nonnegative Fourier coefficients to see \(\int B_\ell^{\rm in}|F|^4\le T_6\),
\[
 0\le\int(\nu-\nu_S)B_\ell^{\rm in}
 \le h_0 T_6/T_4 + n^2\exp(-cma_0)
 \le \varepsilon_0 T/(\ell T_6)+o(1).
\]
The unchanged first moment thus survives on \(\nu_S\) even after subtracting its own self-mass, and true chord Cauchy gives \(\mathcal A_S=\int K_S(B_\ell^{\rm in}-n)\gg T/(L\ell n^4)\). Apply the same mask argument directly to \(B_\ell^{\rm in}K_S\), using its own mean at most \(n+\mathcal A_S\) and its total Fourier mass bounded by \(B_\ell(0)K(0)\). On removing sampled pairs with either \(x\le a_0/2\), the positive weighted integral falls by at most \(2 B_\ell(0)\exp(-cma_0)=o(1)\); no hard-cut Fourier approximation is needed. In particular the same strict minor set has actual \(\alpha,\beta\) in the original \(\nu\times\nu\) law such that
\[
 |F(\alpha)|^2,\ |F(\beta)|^2\gg \sqrt{T/(\ell T_4)},\qquad
 B_\ell^{\rm in}(\alpha-\beta)> n+c\mathcal A_S .
\]
Existence is with respect to nonzero original pair-law measure, since \(\nu_S\times\nu_S\le\nu\times\nu\). This conclusion does not attach a fresh p-specific scalar frame phase to either of these angles.

## Regression scope

The exact integer regression checks the full moments / residue components / pair projection, a nonperiodic mode, and physical modular-bin collision and frame fixtures. It establishes identities and detects integer-vs-residue or independent-dither mistakes. A small fixture does not demonstrate the asymptotic excess hypothesis or the asymptotic cleanup.
