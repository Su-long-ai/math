# Four true spectral chords at the original lag prime

**Unrestricted cubic eighth moment OPEN.** This is an original-weight companion to the [same-circle minor signal](https://github.com/Su-long-ai/math/blob/c72d996b/checkpoints/original-eighth-weighted-sparse-minor-above-self.md) and the three-leg test. Four legs, unlike three, are exactly a presentation of original eight-root records. The result supplies both an all-signed quadratic fold and a positive colour fold, with the **same** scalar-derived row weights. It does not implement a native \(H',I\) sign or supply an above-self nonprincipal response.

Let \(A\subset[-M,M]\), \(|A|=n\), \(M\le n^{C_0}\), and \(f\) be a fixed integral cubic. For the signed-injective prime variant use the actual one-sign monotone tail on which the scores \(f(x)\) are distinct, nonzero and have no opposite-score aliases. Let \(F(\theta)=\sum_{x\in A}e(f(x)\theta)\), \(T=\int |F|^8\), and let \(\Omega=\{V\le |F|<2V\}\) be one true even nonempty band of measure \(\mu\), with \(T_B=\int_\Omega |F|^8\). All estimates use the unaltered probability \(\nu=\mathbf1_\Omega/\mu\) and its real even coefficients \(c_d=\widehat\nu(d)\); in particular \(|c_d|\le1\). No rational grid or independently chosen coefficient substitutes for \(\nu\). Let \(r(d)\) count actual ordered chords with score difference \(d\), and \(D_0=r(0)\le3n\). For \(d\ne0\) the nonzero cubic difference divisor bound gives \(r(d)\le L=M^{o(1)}\): fix the raw gap (a divisor of \(d\)), then a genuine quadratic reads its head.

## 1. True second and fourth moments with the correct scale

Set
\[
 S=\sum_{d\ne0}r(d)c_d^2,\qquad H=\mu S^2,\qquad
 A_1(\theta)=\sum_{d\ne0}r(d)c_d e(d\theta),\quad
 B_1(\theta)=\sum_{d\ne0}r(d)|c_d|e(d\theta).
\]
Here \(A_1=|F|^2*\nu-D_0\); both polynomials are real. The lower and upper moment ledger is
\[
 \mathbb E_\nu A_1=S,\quad
 S\le\|A_1\|_2^2=\|B_1\|_2^2=\sum r(d)^2c_d^2\le LS,\qquad
 \max(S^2,\mu S^4)\le\int A_1^4\le\int B_1^4\le\min(T,L n^2 S^2).
 \tag{1}
\]
The first fourth-power lower is Cauchy; the weighted one is Jensen restricted to \(\Omega\). For the upper, Parseval and \(\sum r|c|\le n\sqrt S\) give the \(L n^2S^2\) bound, and the \(T\) bound follows by counting true zero-frequency words with coefficients bounded by the original \(r(d)\). Also \(S\le L/\mu\) by Parseval for \(\nu\). As soon as \(V^2\ge2D_0\), \(\sum_{d\ne0}r(d)c_d=\mathbb E_\nu|F|^2-D_0\ge V^2/2\), so Cauchy over true chords gives
\[
 S\ge V^4/(4n^2),\qquad H\gg T_B/n^4.
 \tag{2}
\]
There is no upper equivalence in (2) without a band hypothesis. On a nearly fourth-saturated dominant band, \(\mu V^4/n^2\ge L^{-1}\) and \(T_B\ge T/L\), one has \(S\asymp_L\mu^{-1}\) and \(H\asymp_L \mu^{-1}\asymp_L T/n^4\). Statements below are in terms of \(S,H\), not just this specialisation.

A physical row \(E=(a,y;A,Y)\) consists of two true directed nonzero-score chords; write \(U=f(a)-f(y)\), \(R=f(A)-f(Y)\), \(C=U-R\), \(b(E)=|c_Uc_R|\), and \(s(E)=\operatorname{sgn}(c_Uc_R)\). Omit zero-weight rows. Write \(Z_C^\pm=\sum_{E:C,s(E)=\pm1}b(E)\). Then the original equality between \(E\) and a second true row \(F\) is exactly \(C(E)=C(F)\). In particular with this orientation \(t=U(E)-U(F)\), and the four score legs are \(U(E),-R(E),-U(F),R(F)\).
\[
 W_{\rm abs}=\int B_1^4=\sum_C(Z_C^++Z_C^-)^2,\quad
 W_{\rm sgn}=\int A_1^4=\sum_C(Z_C^+-Z_C^-)^2,\quad
 W_+=\frac{W_{\rm abs}+W_{\rm sgn}}2.
 \tag{3}
\]
Here \(W_+\) is the actual count with nonnegative weight \(b(E)b(F)\) on the same-sign colours, not the signed sum \(W_{\rm sgn}\). In particular \(W_+\ge W_{\rm abs}/2\). The signed reading \(s(E)s(F)b(E)b(F)\) comes from the scalar band itself; it is neither a native finite-field character nor a new arbitrary coupled edge mask. One also has \(\sum_E b(E)^2=(\sum_d r(d)c_d^2)^2=S^2\) before any row restrictions.

## 2. Physical removals, including the hereditary scale

The entire repeated-root part of \(W_{\rm abs}\) has weight at most \(LnS^2\). Indeed a repeated root within a chord would give \(d=0\), already excluded. Choose the two affected chord positions and their shared root \(x\). For the other true ends \(v,w\) the remaining two chords have a specified *sum of score differences*, with weighted absolute convolution at most \(\sum (r|c|)^2\le LS\) by Cauchy, even when the specified sum is zero. The incident product summed over \(x,v,w\), with \(d\ne0\) individually, is at most \(n\sum_{x,v:d\ne0}|c_d|^2=nS\). Sum the bounded number of collision types. A nonempty proper zero subsum of the four nonzero differences necessarily gives two pairs of opposite differences, costing at most \(L S^2\) in all. These bounds price signs by absolute values and permit arbitrary substock masks.

For any \(m\) pre-forbidden physical directed chords, use both directions if necessary. Put \(B_{\mathcal J}=\sum_{e\in\mathcal J}|c_{d(e)}|e(d(e)\theta)\), with coefficients summed by exact difference. The fourth-power estimate
\[
 \|B_{\mathcal J}\|_4^4
 \le\|\widehat B_{\mathcal J}\|_1^2\|\widehat B_{\mathcal J}\|_2^2
 \le LmS^2,\qquad
 \frac{\text{absolute weight lost}}{W_{\rm abs}}
 \ll\left(\frac{Lm}{H}\right)^{1/4}
 \tag{4}
\]
follows from Cauchy on physical chords, the nonzero binary multiplicity bound and \(\int B_{\mathcal J}B_1^3\le\|B_{\mathcal J}\|_4\|B_1\|_4^3\); there are four possible positions. Thus \(m\ll H/L\) with fixed-power slack is removable from the positive sign stock. To preserve the all-signed **lower** \(\mu S^4\) after these removals, do not divide (4) by \(W_{\rm sgn}\). Apply (1) afresh to the retained polynomial, using the **same** \(\nu,c_d\): its positive \(S\) loses at most \(m\), and \(H\le LS\). With slack, this leaves the signed Jensen lower as well. In a fixed-power range all dyadic frequency levels with fewer than \(H/(L n^\epsilon)\) genuine differences can be removed together with the same price after allowing logs and the factor \(r(d)\le L\). Frequencies with very small coefficients may alternatively be discarded by the direct \(S\) loss.

A useful endpoint within the spectral range is also cheap. For a fixed sign, set \(S_\epsilon=\{d\ne0:\pm c_d\ge1-\epsilon\}\). The functions \(e(d\theta)\) lie in \(L^2(\nu)\) within \(\sqrt{2\epsilon}\) of that sign. For \(k\ll\epsilon^{-1/2}\) chosen with a sufficiently small absolute constant, every \(w\in k(S_\epsilon-S_\epsilon)\) satisfies \(\|e(w\theta)-1\|_{L^2(\nu)}\le1/2\), so \(c_w\ge7/8\). Parseval and the exact one-dimensional sumset bound give \(|S_\epsilon|\ll1+\mu^{-1}\sqrt\epsilon\). When \(H\asymp_L\mu^{-1}\) and \(\epsilon=n^{-a}\) this yields an actually removable list of both signs of nearly unit chords by (4). No such claim is made for all fixed-threshold large coefficients.


**Endpoint calibration for (1) and the prime boundary.** The genuine critical-height [two-consecutive-dilate alphabet](https://github.com/Su-long-ai/math/blob/2c574384/checkpoints/original-paid-package-rainbow-and-critical-two-dilate-test.md) has \(n\asymp m,\ M\asymp n^2\), \(T\asymp_L n^5\), and a positive part of its first-dilate comb on which \(|F|\gg n\). Some one of the constantly many high dyads therefore has \(V\asymp n\) and \(\mu\asymp_L n^{-3}\). Equations (1)–(2) imply \(S\asymp n^2,\ \int A_1^4\asymp_L n^5,\ H\asymp_L n\). Thus the same genuine circle data can attain the fourth Jensen scale with no superlinear-prime margin in (5). This does not refute a true prime signal proved by a different mechanism. The \(t=0\) loss below is not a bookkeeping artefact: on the unmasked ledger its exact size is \((\sum r(d)^2c_d^2)^2\ge S^2\), with positive signs because both integer chord scores agree.

## 3. True same-prime supplier with the original row weights

Suppose that a bank of primes \(\mathcal P\subset[P,2P]\) has \(\gg P/L\) distinct primes, with fixed power slack in
\[
                 n\ll P,\qquad P\ll H .
 \tag{5}
\]
Here and below \(L\) can be enlarged to absorb logarithms and fixed-degree divisor losses. For almost all of this **same** bank one can take the actual signed-score-isolated alphabet at \(p\), and the actual original \((C,U\bmod p)\) class of the two rows, with the following consequences:

* All-signed weight at that prime is \(\gg\mu S^4/P\) on **eight distinct physical roots**, \(t\ne0\), \(p\mid t\) and nonzero \(C\bmod p\). There is no proper nonempty zero subsum among the four nonzero chord scores.
* On the same prime and population the same-colour sum is positive with weight at least this order. The stronger positive input before removing holes is the binwise sum of squares of \(b(E)\) separately in each of the two signs. A single common sign may be chosen at constant cost for the positive claim; doing that does not reproduce the all-signed scalar reading.
* All choices use the original scalar \(b(E)\) (or the stated physical prescreens applied to it), not a new Haar or a uniform row weight. In particular no control of \(p^2\mid t\), and no automatic liveness of an additional \(H',I\) denominator, is asserted.

Here is the order of operations. A true root \(x\) is spoiled by only \(O(Ln)\) primes of the whole bank, from nonzero \(f(x)\) and \(f(x)\pm f(y)\) for actual \(y\). Remove all such roots at the named \(p\); by averaging **before** the modular fold, the retained \(S_p=\sum_{\mathrm{kept\ chords}}c_d^2\) is \((1-o(1))S\) for almost all \(p\), also after an allowed pre-forbidden chord list. This does not require the larger absolute four-leg mass to be comparable with the signed mass. At fixed \(p\) use (1) with unchanged \(\nu\) on this trimmed alphabet, retaining \(\mu S_p^4\). The \(C=0\) cell has absolute weight \(\le LS^2\), since \(\sum_{E:C=0} b(E)=\sum_d r(d)^2c_d^2\). The additional exact levels with \(0\ne C\equiv0\bmod p\) may be removed **before** folding: each such integer \(C\) has \(O(L)\) bank divisors, so the mean absolute deletion is \(\ll W_{\rm abs} L/P \ll L n^2 S^2/P=o(\mu S^4)\) by (5). The absolute signs also permit applying this bound after the individual \(p\)-dependent alphabet deletion.

For each remaining true \(C\) set \(Z_{C,\xi}^{\pm}=\sum_{E:C,U\bmod p=\xi,s(E)=\pm1}b(E)\). The all-signed contribution is exactly \(\sum_{C,\xi}(Z^+_{C,\xi}-Z^-_{C,\xi})^2\). Cauchy gives \(1/p\) of the retained unmarked signed sum, with negative rows **inside** the square. The same argument on \(Z^\pm\) separately gives the colour-fold formula and lower. Both expressions impose \(p\mid t\) on pairs of actual integer rows.

The \(t=0\) part costs at most \((\sum_d r(d)^2c_d^2)^2\le LS^2\) **per prime**, even if both scores are nonzero units. This cost cannot be averaged as though it had a nonzero lag. Relative to the signed lower \(\mu S^4/P\) its cost is \(\ll LP/H\). For \(t\ne0\), every bad pair in §2 is marked by only \(O(L)\) primes because the **same true integer** \(t\) is nonzero and polynomial-height. The mean absolute weight of these holes is therefore \(\ll LnS^2/P\), a relative loss \(\ll Ln/H\). Markov with the fixed-power slack retains both conclusions for \(1-o(1)\) of the bank. It would be wrong to average over unrelated primes after fixing a bad pair with \(t=0\), or to infer this result for a preassigned exceptional \(p\).

## 4. Bridge to unmarked excess and explicit middle alternative

Fix small positive \(\eta,\zeta,\eta'\) and set \(K=n^\eta\), \(a_0=K\sqrt S/n\). Let \(S_{\rm lo}\) be the part of \(S\) on true differences with \(|c_d|\le a_0\) (nonzero weighted ones). If \(S_{\rm lo}\ge\kappa S\) with \(\kappa=n^{-\zeta}\), retain these differences symmetrically and use (1) with that new positive \(S_{\rm lo}\). Provided \(\kappa^2H\) still exceeds \(Ln\) with fixed-power slack, full privacy and proper subsum removal leave positive physical weight \(\gg\mu\kappa^4S^4\). Each surviving genuine original octet weighs at most \(a_0^4=K^4S^2/n^4\). Consequently their **unmarked count** is
\[
 \gg \frac{\kappa^4 H n^4}{K^4}\gg\frac{\kappa^4 T_B}{K^4}.
 \tag{6}
\]
If \(T_B\ge T/L\), \(T\ge n^{5+\delta}\), and \(4(\zeta+\eta)<\delta\), this is a true power excess past \(Ln^5\). Under (5) with \(H\) replaced by \(\kappa^2 H\), the very same low substock supplies at least the order in (6) divided by \(P\) at a typical actual native \(p\). The arithmetic receiver can therefore use those actual unmarked or marked tuples, without replacing the data by a freely chosen target distribution.

If the part of \(S\) with \(|c_d|\ge n^{-\eta'}\) is at least \(\kappa S\), a genuine single dyadic sign layer \(D\) with \(|c_d|\ge a\gg n^{-\eta'}\) and all one sign has \(|D|\gg\kappa S/(La^2)\). Restricted Hölder on the same \(\Omega\) gives the elementary large-spectrum energy bound
\[
 E_+(D)=\int\left|\sum_{d\in D}e(d\theta)\right|^4
       \ \ge\ \mu a^4 |D|^4
       \ \gg\ (\kappa\mu S a^2/L)|D|^3 .                        \tag{7}
\]
Thus near saturation a large-coefficient layer admits an ordinary quantitative Balog–Szemerédi–Gowers cut on its **actual chord differences**, with loss a fixed power of \(L/(\kappa\mu S a^2)\). This is not an assertion of small doubling for the original roots or of progressions of any specified rank. The graph at the physical roots has only \(|D|\) edges assured by this argument.

If neither hypothesis holds, necessarily
\[
 \sum_{a_0<|c_d|<n^{-\eta'}}r(d)c_d^2>(1-2\kappa)S,\qquad
 \frac{(1-2\kappa)S\,n^{2\eta'}}{L}\ \ll\ \#D_{\rm mid}\ \le\ n^2/K^2 ,
 \tag{8}
\]
up to the divisor multiplicity factor in the lower bound. In particular \(a_0<n^{-\eta'}\) and \(S\ll L n^{2-2\eta'}/K^2\). This explicitly leaves a broad intermediate-spectrum alternative, and the large-coefficient BSG branch still needs a genuine lift from difference labels to priced physical root structure. The signed sum here is the original numerical Fourier sign, not a nonprincipal \(H',I\) character; a native phase conclusion needs a new argument.

[Exact integer and real-circle-grid fixture](../experiments/support-original-four-weighted-spectral-chords.js): two disjoint actual octets at \(p=521\), with a genuine opposite-colour edge and a surviving same-colour edge; direct integer convolution versus both level and native-prime bin formulae, exact \(t=0\) ledger, and an alias-free circle-grid check of the \(S\)-moment lower for a genuinely sampled amplitude band. It checks the finite identities, not the asymptotic prime supplier.
