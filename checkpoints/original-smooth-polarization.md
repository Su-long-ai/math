# A complete secant with an arbitrary linear correction from the actual four source roots

**Proved oscillatory receiver on the original marked integer stock, every fixed excess.** This goes beyond the two-term swap and the per-slot weights of [the marked crossing argument, §§5–6](original-marked-crossing-walsh.md). After all four source roots, choose an arbitrary nonzero quadratic multiplier and a correction vector in the four physical target roots. The nonlinear part uses **all four** products \(x_j y_j^2\), not just the first pair. At the same old mark and same physical shift we obtain cancellation for every nonzero frequency at the smaller independent prime. A zero-frequency winner is not contradicted by this.

## Actual integer theorem

Let \(f(t)=a t^3+b t^2+c t+e\), \(A\subset[1,M]\), \(n=|A|\), \(M\le n^{C_0}\), \(L=n^{o(1)}\). Assume \(T=T_8(A)\ge n^{5+\delta}\), \(0<\delta\le1\). For \(P,Q\in A^4\) use
\[
 P\sim_p Q:\qquad
 \sum_j f(P_j)=\sum_j f(Q_j)\ \text{over }\mathbb Z,\qquad
 f(P_1)+f(P_2)\equiv f(Q_1)+f(Q_2)\pmod p .
\]
Put \(x_j=3aP_j+b,\ y_j=3aQ_j+b,\ \kappa=3(3ac-b^2)\), \(g(x)=x^3+\kappa x\). Then \(z=\sum_jg(x_j)=\sum_jg(y_j)\) is an actual integer. Fix \(0<\gamma\le\delta/16\). For almost all primes \(p\in[n,2n]\), then almost all primes \(q\in[n^\gamma,2n^\gamma]\), the following holds simultaneously. With \(e_q(t)=e^{2\pi i t/q}\), take arbitrary bounded-by-one weights \(w(P),u(Q)\), arbitrary vector \(A(P)\in\mathbb F_q^4\), and any permutation \(\sigma_P\) of the target coordinates chosen separately at each source. For every function \(b_0(P)\in\mathbb F_q^\times\),
\[
 \boxed{\displaystyle
 \left|\sum_{P\sim_p Q}
 w(P)u(Q)e_q\left(b_0(P) \sum_j x_j y_{\sigma_P(j)}^2+A(P)\cdot y\right)\right|
                      \ \le\ {LT\over p}\,q^{-1/12}.}             \tag{1}
\]
This allows different nonzero multipliers even on individual lifts in a common cell \((z,t\bmod p)\), where \(t=f(P_1)+f(P_2)\). The weights can contain a prescribed physical phase \(e(d[s(P)-s(Q)])\) for any original two-slot sum \(s\); at unit weights the numerator before modulation is at least \(H(d)/p\), by Cauchy in the cells and the definition of
\(H(d)=\int |F(\theta)|^4 |F(\theta+d)|^4\,d\theta\).
The assertion includes the proper stock after absolute deletion. It does not assume that the unmodulated signal of every supplied weight is positive.

## Transfer to smooth threefolds

Use the [unclipped native square and smooth inverse sieve, (8)–(10)](original-marked-crossing-walsh.md) with \(\eta=1/6\). For each of the six position pairs delete owners in cell \(i\) of size \(m_i\) whose residue-pair multiplicity exceeds \(m_i q^{-2+\eta}\). Changes from the affine normalization are invertible outside the fixed conductor. With old unweighted square multiplicities the total cost over the two shores is, on average, at most
\[
       {LT\over n}\left(n^{-\delta/32}+n^{-\gamma/12}\right).
\]
Typical \(p\), then typical \(q\), give \(\le (LT/p)q^{-1/12}\) (Markov twice with slowly growing losses). Also \(W_p=\sum_i m_i^2\le LT/p\) at the same typical \(p\). This is a deletion inside the **true** \(p\)-matched cohort.

At infinity the projective cubic
\[
  \sum_j Y_j^3+\kappa Y_0^2\sum_j Y_j-zY_0^3=0
\]
is smooth in characteristic \(>3\). A finite singularity has \(3Y_j^2=-\kappa\) in every slot. Thus the only possible levels are roots of
\[
      D(Z)=Z(27Z^2+16\kappa^3)(27Z^2+64\kappa^3).
\]
Indeed the four critical coordinates are independent signs of a common square root, so their sum is \(h\sqrt{-\kappa/3}\) with \(h\in\{0,\pm2,\pm4\}\), and \(g(Y_j)=2\kappa Y_j/3\). The finitely many actual roots of \(D\) can be avoided by removing a bounded initial segment of \(A\), changing sign of \(f\) first if necessary, and making every remaining \(g(x_j)\) large positive. Equivalently all nonexceptional transformed roots have the same eventual sign and large absolute value. The full unmarked cost is \(O_f(T^{7/8})\). As in the crossing argument, equal integer marks cost \(T_4^2\) and nonzero differences permit divisor averaging over \(p\), so this and all repeated-root deletions are power-small within (1). For nonzero \(D(z)\) the further exceptional \(q\)'s cost \(L W_p/q\) on average, hence are affordable too. We have not assumed smoothness at the old \(p\).

Apply the **stationary-phase** version (7) of the [finite-field Gram theorem](../notes/support-astra63-mixed-polarization-native-cubic.md) on each surviving cell, after dividing each side by the *original* \(m_i\). Its proof applies to subprobabilities: all masses are at most one, and every two-slot marginal has mass at most \(q^{-2+\eta}\) per atom. It also applies to arbitrary coefficients on different **physical lifts of one residue**. Indeed use the source measure on its actual list in the Cauchy expansion, grouping only the target. The leading vector in a Gram entry is \(b_0(P)x-b_0(P')x'\), and the lower coefficient \(A(P)-A(P')\) can be entirely arbitrary. The two exceptional-vector estimates in the proof after (7) use only the original projected source law: agreement in two slots lies on a prescribed ray in the original pair chart; agreement in all four lies on a full ray, which contains at most three points of the smooth nonzero level. These bounds do not require the lower coefficients or the multiplier to agree on lifts. Split into at most 24 source permutation classes and relabel the source coordinates within each class so the nonlinear term is aligned; the projection bounds persist. A permutation need not preserve the mark, since this operation is only a change of coordinates of the finite-field kernel on an already fixed cell. The cell cost is
\(O(m_i^2 q^{-1/4+\eta})=O(m_i^2 q^{-1/12})\).
Summing proves (1).

## Choose the third-point test after the source

For the actual line between \(x\) and the permuted \(y\), set
\[
 U=\sum x_j^3,\quad V=\sum y_j^3,\qquad
 R=3\sum x_j^2 y_{\sigma_P(j)}-2U-V,\quad
 S=3\sum x_j y_{\sigma_P(j)}^2-U-2V .
\]
The true third equation is \((1-h)R+hS=0\), as in [the literal expansion, (12)](original-marked-crossing-walsh.md). For an arbitrary slope \(\ell(P)\bmod q\), the reading \(S+\ell(P)R\) has exactly the form in (1) up to a source term:
\[
 S+\ell R =
 3\sum_j x_j y_{\sigma_P(j)}^2+
 3\ell\sum_j x_j^2 y_{\sigma_P(j)}
 +(2+\ell)\kappa\sum_j y_j
 -(1+2\ell)U-(2+\ell)z .
\]
The key substitution is \(V=z-\kappa\sum y_j\); its use of the **actual** common integer level makes the coefficient \(\ell(P)\) legitimate even on the target-cubic term.

Hence all nonzero harmonics of \(S+\ell(P)R\) satisfy (1). In particular testing membership in a source-dependent cyclic interval, with an arbitrary source-dependent additive displacement, differs from weighting by its length divided by \(q\) by at most \(L(T/p)q^{-1/12}\). Use the common \(O(1/|k|_q)\) Fourier coefficient envelope and absorb each normalized phase into \(w(P)\). This is an interval in the **equation residual**, not necessarily an interval of the ratio of two coefficients. Any prescribed projective third parameter other than zero has this zero-residual form, including infinity; for the exceptional parameter zero the equation is \(R=0\), which after splitting by the finitely many orientations and exchanging the two ends is \(S=0\) in the reversed parametrization. Any extra restriction of the source to those choosing zero is then an allowable target multiplier. Degenerate lines are included in the upper test, not mistaken for actual unique third points.

In particular an arbitrary source menu of \(J\) parameters captures at most \(LJ(T/p)q^{-1/12}\) by absolute counting with indicator weights (the \(1/q\) terms are smaller). For a single prescribed equation the **signed** main term in the Fourier comparison is \(1/q\) of the unperturbed numerator but the error is larger than this main term. There is no individual relative uniformity assertion. Unlike the initial fixed-multiplier lemma, the stationary-phase version here also allows rescaling each tested residual by a nonzero number selected from the actual four source roots.

## Joint tests

The [joint-frequency variants](../notes/support-astra63-mixed-polarization-native-cubic.md) transfer with exactly the same deletion. For instance test two orientations of a source, differing by a swap within either or both pairs. Give their residuals arbitrary choices of lower terms and **different** nonzero scalar normalizations on each source. For two global frequencies \((u,v)\) let \(B_{u,v}\) be the actual numerator tested by their joint phase, with any extra factorable weights of modulus at most one, possibly frequency-dependent. Then
\[
    \left(\mathbb E_{u,v}|B_{u,v}|^2\right)^{1/2}
                       \le L (T/p)\,q^{-1/12}.
\]
Indeed the contribution of the removed mass obeys this bound pointwise; on the remaining cells apply the last section of the finite-field theorem, followed by the triangle inequality for the root mean square. This includes arbitrary late permutation choices from the fixed list on each source, by splitting into classes **before** varying the frequencies. The comparison is a mean over frequencies, not a uniform bound on every designated pair. With unit top normalizations the same conclusion holds for any fixed number of orientations, by (6) in the same note. The top coefficients and choices of orientation in these averaged claims are fixed across the frequencies.

## Check and next gap

The [finite calibration](../experiments/check_astra63_mixed_threefold.py) verifies the circle expansion and the Fermat cone counts, then checks the complete actual third residual over nonpure, pure and repeated-residue data. The two actual fixtures have \((n,T,W_p)=(9,111545,32785)\) and \((14,1000514,193418)\), the latter a full interval at fifth scale; the mark uses positions 1,2 and the genuine phase uses 1,3. They include 477 and 4,987 additional physical lifts over the first representatives. These checks test the transfer and signs, not an asymptotic power law. The assumption \(H(d)\ge T/L\) gives an unperturbed signed signal to which every nonzero auxiliary attack above is small. No argument here converts that signal to a comparably large *nonzero* test. That conversion, an alternative integer count, or a genuine source-only supplier at the original balanced prime is still needed.
