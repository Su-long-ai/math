# Genuine weighted walk mixing beyond quadratic size

**The unrestricted cubic eighth moment is open.** This improves the ordinary-integer walk theorem of [the positive-dyad checkpoint](original-positive-dyad-excess-and-physical-walk-flattening.md), using exactly that checkpoint's original band, dyad, underlying roots, and ratio-extremal hypothesis. In particular it is not a count over a finite cyclic substitute. Let \(L=n^{o(1)}\), \(T=T_8(A)\), \(t=\log_n T\), \(5+\delta\le t\le6+o(1)\), \(m=n^\alpha\) the number of directed genuine dyad occurrences (multiplicities included), and \(\sigma=(1+\gamma)/4\). Write \(P(d)=r_dc_d/W\), \(P_j=P^{*j}\), \(a_j=\|P_j\|_2^2\), \(e_j=-\log_n a_j\), \(v=\log_n V\), and \(\tau\le c_d\le2\tau\) on the single positive dyad. All \(o(1)\) below are for fixed fold number, fixed polynomial raw height, and fixed exponent margins.

**Mixed overlap in the true alphabet.** For an arbitrary nonempty finite integer set \(X\), let \(b_u=|\{x\in A:f(x)-u\in X\}|\). Parseval, Hölder and interpolation between the trivial Fourier supremum and Parseval give
\[
 \sum b_u^2=\int |F|^2|\widehat{1_X}|^2
 \le T^{1/4}\|\widehat{1_X}\|_{8/3}^2
 \le T^{1/4}|X|^{5/4}.
\]
One can retain \(T^{1/4}|X|^{1/2}E_+(X)^{1/4}\) instead by interpolating the Fourier 2- and 4-norms; these are alternate bounds on the **same** physical overlap. With \(\sum b_u=n|X|\) we get
\[
 \sum (b_u/n)^{1+\sigma}\le |X|\big(T^{1/4}|X|^{1/4}/n^2\big)^\sigma.
\]
Insert this bound separately for \(X,Y\) into the true bipartite indicator fourth-moment argument in §2 of the linked checkpoint (it is essential that the dyad is positive and selected by first mass):
\[
 \sum_d P(d)|X\cap(Y-d)|
 \le L (T/n^8)^{\sigma/4} (|X||Y|)^{(1+s)/2},\qquad s=\sigma/4. \tag{1}
\]

**Independent dyadic levels, not a common support cutoff.** For each of the two sequences \(Q=P_j,P_{j+1}\), the sum over its height levels \(X_h=\{h\le Q<2h\}\) satisfies
\[
 \sum_h h |X_h|^{(1+s)/2}
 \le \big(\sum_h h\sqrt{|X_h|}\big)^{1-s}
      \big(\sum_h h|X_h|\big)^s
 \le L\|Q\|_2^{1-s}.
\]
Here the number of nonempty dyads is logarithmic for fixed \(j\): on the one positive dyad each nonzero step has probability at least \(1/(2m)\), so each represented \(j\)-sum has probability at least \((2m)^{-j}\). The total probability is one. Apply (1) to the two actual families of levels in \(\sum_dP(d)\sum_xP_j(x)P_{j+1}(x+d)=a_{j+1}\). It gives
\[
 a_{j+1}^{(1+s)/2}\le L(T/n^8)^s a_j^{(1-s)/2},\qquad
 e_j\ge (8-t)-\big((8-t)-\alpha\big)\,r^{j-1}-o(1),\quad
 r=(1-s)/(1+s). \tag{2}
\]
We used \(a_1\asymp_L1/m\); \(a_j\) is nonincreasing. Thus the forced effective ordinary sumset size tends towards \(n^{8-t}\) in the fixed-fold exponent sense, strictly beyond \(n^2\) when the **actual** \(t\le6-\epsilon\). One cannot replace this actual exponent by an assumed lower bound \(5+\delta\) to claim the higher plateau \(3-\delta\). In the original elementary overlap bound the same level interpolation gives the parallel estimate \(e_j\ge2-(2-\alpha)[(1-\sigma)/(1+\sigma)]^{j-1}-o(1)\); both estimates are available.

**Consequences at the first few genuine folds.** The unmarked dyadic four-leg count is \(T_D\asymp_L T\), hence \(e_2=4\alpha-t+o(1)\). Inserting \(j=2\) in (2) yields
\[
 \alpha\ge\frac{16s+(1-s)t}{3+5s}-o(1)
 \ge (16+15t)/53-o(1).
\]
The final bound uses \(s\ge1/16,\ t\le6+o(1)\). At \(t=5+\delta\), the minimal quadratic-to-mixed floor becomes \((91+15\delta)/53\). This is a **lower** bound on the size of a first-mass dominant true layer and not the desired upper bound for eight-root counts.

There is also a three-fold consequence with no loss logarithmic in the distance of \(v\) to 1. True band Jensen gives \(a_3\ge\mu\tau^6\) and \(W\asymp_LV^2\asymp_L m\tau\), \(\mu V^8\asymp_L T\). Therefore \(e_3\le6\alpha-t-4v+o(1)\). The one-step form of (2) from \(e_2\) gives \(e_3\ge8-t-4r(2-\alpha)-o(1)\), whence \(2-\alpha\le2(1-v)/(3-2r)+o(1)\) and
\[
       \tau\le L (V/n)^{\,2-2/(3-2r)}
            =L (V/n)^{8s/(1+5s)} .
\]
For \(\sigma=1/4\) this gives the exponent \(8/21\); the uniform conclusion is power-small \(\tau\) whenever \(V/n\) is power-small, without a hypothesis that \(\mu^{-1}<n^2\).

**Unresolved corner.** A wide vocabulary of about \(n^2\) genuine chords together with high band amplitude comparable to \(n\) is consistent with these inequalities. Further, when \(t\) approaches 6 the mixed-moment plateau itself approaches 2. The energy-sensitive mixed overlap can identify potentially structured integer test sets \(X\); no actual bound on the total number of original collisions in all such sets follows from the displayed estimates alone.
