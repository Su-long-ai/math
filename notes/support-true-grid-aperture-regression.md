# Independent regression: exact cubic aperture ledgers and every-offset native grids

Proof target: [original periodic apertures, §3](https://github.com/Su-long-ai/math/blob/e99be27d2fcdf3af1d518f2c6dad4c241e5235eb/checkpoints/original-true-spectrum-periodic-apertures.md#3-full-original-even-moments-deep-major-cutoff-and-an-every-offset-receiver). This is source verification, not an asymptotic excess example or a universal minor-arc estimate.

- `experiments/support_true_grid_aperture_regression.py` computes the T4 and T8 signed-score distributions by independent ordered physical-root tuple enumeration. It reconstructs the same quotient Fourier polynomial by first grouping positive half-sums into residues and then taking quotient Grams. Exact coefficient equality is the identity for every real offset; the separate direct evaluation at distinct genuine shifted grids is a numerical check, not a continuum argument.
- There is a pure fixture and a nonpure fixture with three **distinct** original roots giving the same score. The very same modulus is good for both moments and has nonzero aliases in both. Its double retains a genuine T8 alias, while its triple is honestly alias-free. Exact coefficient checks include twelve multiples; the true-threshold and changing winner labels are separately checked across eight actual offsets and the first three multiples.
- Arbitrarily retuned, disconnected aperture patterns at three different moduli test the pullback integral and overlap accounting using exact rational intervals and Fourier antiderivatives. Nonzero-lag sums over the bank are computed again using integer divisors.

The proof threshold uses the original T4 and n, not the number of distinct scores. Aliasing can only decrease on multiples, though the winning lift labels need not stay fixed. This support does not treat the dense-grid condition as sufficient to reach the open endpoint.

## What the many-lift count alone cannot rule out

There is a genuine endpoint family, not a random phase model. Fix constants \(0<\delta<3/7\) and \(0<\eta<\delta/2\), choose a prime \(d\asymp n\), and put \(A=d[1,n]\), so \(M\asymp n^2\). Its full eighth moment is \(O_\epsilon(n^{5+\epsilon})\) by the ordinary dense cubic Hua bound and the exact Haar change of variable \(\beta=d^3\theta\). Nevertheless, at every offset on every prime grid \(P\asymp n^{3-\delta+\eta}\) there are
\[
                       \gg P n^{-2-\delta-o(1)}
\]
actual lifts with amplitude at least \(C n^{(3+\delta)/4}\), for any fixed prescribed \(C>0\). This exceeds the number \(P n^{-3+\delta}\) in the necessary condition at hypothetical excess \(\delta\).

To see it, use the base sum \(f_n(\beta)=\sum_{x\le n}e(x^3\beta)\). For \(r\asymp R=c(C)n^{(1-\delta)/4}\) coprime to 3 and \(q=r^3\), the complete cubic sum at every reduced \(a/q\) is \(S(q,a)=r^2\). At a good prime this follows by stationary cancellation on the last digit and the recursion \(S(p^j,a)=p^2S(p^{j-3},a)\) for \(j\ge3\), then CRT. Splitting the original sum into classes mod \(q\) and replacing each by its integral incurs \(O(q(1+n^3|\beta-a/q|))\). Thus throughout the radius-\(c'/n^3\) arcs the archimedean factor has size \(\gg n\), the normalized complete factor is \(1/r\), and the error \(O(r^3)\) is \(o(n/r)\). The arcs are disjoint because their distinct reduced centers have separation \(\gg R^{-6}\).

Multiplication by \(d^3\) permutes a grid of order \(P\) onto another offset of the same grid. For fixed \(q\), multiplication by \(P\) permutes its reduced numerators, so the number whose arcs meet offset \(u\) is
\[
            \frac{2c'P}{n^3}\varphi(q)+O(2^{\omega(q)}),
\]
uniformly in \(u\), by inclusion–exclusion in the interval of possible lifted residues. The main term dominates since \(Pr^3/n^3=n^{(3-7\delta)/4+\eta+o(1)}\). Summing over \(r\) gives the displayed lower, with a matching upper in terms of the actual arc measure. The same conclusion holds for larger grids \(P\gg n^{3+\eta}\) simply by counting points in each disjoint arc. In this larger regime the modulus (and each multiple) is exactly alias-free in both T4 and T8: all scores are multiples of \(d^3\), while nonzero base signed lags have magnitude \(<4n^3\).

For one retuned **interval** comb of width \(w\ll c_0/M^{3/2}\) at each \(s\le Q_0=c_0 M^{3/2}\), most offsets still have that many lifts outside the union. Indeed for every fixed base angle \(\beta\), the \(d^3\) original lifts \((\beta+k)/d^3\) meet the \(s\)-comb at most \(2w d^3+2\gcd(s,d^3)\) times. Because \(d\) is prime, \(\sum_{s\le Q_0}\gcd(s,d^3)\le4Q_0\). Thus the union removes \(O(c_0)\) of the measure of these actual high arcs; averaging over native offsets and using the uniform pre-removal count proves the same order of genuinely deep-minor high lifts outside an \(O(c_0)\) fraction of offsets. This is only a **count**; it does not have the required eighth weight \(T/2\) for a hypothetical excess.

The word “every” cannot be carried through arbitrary retuning: if \(P\le Q_0\), assign a distinct \(s\le Q_0\) to each point of any one prescribed shifted native grid and center its \(s\)-comb at that point. This covers the entire prescribed grid with arbitrarily small physical measure. The analytical complement receiver is therefore about typical offsets unless more is proved about the chosen windows.
