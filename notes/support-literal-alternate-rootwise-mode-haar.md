# Haar upper for the literal alternate denominator, and its exact ordinary-defect reference

**Unrestricted scalar eighth moment OPEN.** This is an upper for joint average over modes of the true \((H',D')\), not a pointwise upgrade and not a lower for a chosen coherent mode. The multiplicative coordinate is the *literal alternate denominator* \(D'\), **not** the old scalar \(\mathcal A\). The original weights, exact crossed score and genuine additive lag filter are unchanged.

Let \(Q\) be odd and squarefree, good for the fixed cubic, \(k=\omega(Q)\), and \(Q\mid m\) be a preselected extra genuine divisor of the old integer lag \(t\). Use the [physical rows, role order, and exact caveats of the CRT splice](support-literal-alternate-rootwise-crt-splice.md). Write \(D_{Q;m}\) for its positive majorant: actual exact weighted octets, all four corresponding roots congruent mod \(Q\), and the additional actual \(m\mid t\). Write \(\Lambda_{\xi,\chi;m}\) for the original scalar signed contraction with \(e_Q(\xi H')\chi(D')\), on the genuine denominator-unit domain, and with the same \(m\mid t\). All signed modes below are global over the actual exact \(C\). No absolute values separately in \(C\), profile substitution, or adaptive exact four-root cut is made.

The following are three different conclusions:
\[
\begin{split}
 {\mathbb E}_{\xi,\chi\ {\rm fully\ active}}|\Lambda_{\xi,\chi;m}|
       &\ll C_0^kD_{Q;m}; \tag{1}\\
 {\mathbb E}_{\xi\ne0}|\Lambda_{\xi,\chi;m}|
       &\ll p^{3/4}D_{p;m}\quad(Q=p,\ \chi\ne1\text{ fixed}); \tag{2}\\
 {\mathbb E}_{\chi\ {\rm fully\ active}}|\Lambda_{0,\chi;m}|
       &\le \prod_{p\mid Q}\frac{p-1}{p-2}\,
        \frac1Q\sum_{s\bmod Q}^{*}\sum_{t:\,m\mid t}
         \left|\sum_{P:t(P)=t}w(P)e_Q(sh(P))\right|^2. \tag{3}
\end{split}
\]
Fully active means each local additive frequency is nonzero and, where a character is being averaged, each local character is nonprincipal. The sum over \(s\) is on actual units. The \(P\)'s are the true upper-lag quartets \(P=(x,y;u,v)\), with
\[
 t(P)=f(x)-f(y)-f(u)+f(v),\qquad h(P)=x-y-u+v,\qquad
 w(P)=w(x)w(y)w(u)w(v).
\]
Their lower copy has the identical weight rule and the identical exact \(t\). The right side of (3) for \(Q=p\) is precisely \((p-1)/(p-2)\) times
\[
 \sum_{t:\,m\mid t}\sum_{\substack{P,P':\,t(P)=t(P')=t\\h(P)\equiv h(P')\pmod p}}w(P)w(P')
              - \frac{T_m}{p},                              \tag{4}
\]
where \(T_m\) is the unrestricted positive scalar mass with \(m\mid t\). The subtraction occurs **within the same exact old levels**, not between two different populations.

## 1. Setup and full joint Haar

Insert the exact crossed-score Fourier variable \(\beta\), and temporarily insert \(e(\eta t)\) with \(\eta=j/m\) as in the earlier splice. After rootwise folding and normalization, let \(\theta^+\), \(\theta^-\) be the unit vectors from \(\beta+\eta,\beta\), and set
\[
 H_z^\pm(d)=\sum_{\substack{x-y=d\bmod Q\\f(x)-f(y)=z\bmod Q}}
                          \theta_x^\pm\overline{\theta_y^\pm},\qquad
 G_{\xi,\chi}(z,z')=\sum_{d-d'\ {\rm unit}}H_z^+(d)\overline{H_{z'}^-(d')}
  e_Q\!\left(\frac{\xi(z-z')(d+d')}{2(d-d')}\right)\chi(d-d').
\]
The pointwise signed expression is \(\sum G_{\xi,\chi}\overline{G_{-\xi,\bar\chi}}\) with the root-norm factor restored later. Thus it suffices to bound the matching average of \(\sum|G|^2\); the primitive banks are unchanged under inversion in each frequency. In particular the original signed expression itself is **not** replaced by a positive square.

First average over all additive and all multiplicative frequencies. In \(|G|^2\), multiplicative orthogonality makes \(d-d'=e-e'=b\) a common unit; additive orthogonality then gives \((z-z')(d-e)=0\bmod Q\). Partition the primes as \(D=\{p:z\not\equiv z'\pmod p\}\) and its complement \(S\). This forces \(d_D=e_D,\ d'_D=e'_D\), and imposes no further condition in \(S\). For each fixed \(d_D,d_D'\), the remaining sum over \(b_S\) is bounded in squared norm by Young's convolution inequality:
\[
 \sum_{b_S\ {\rm unit}}
  \left|\sum_{d_S}H_z^+(d_D,d_S)
                 \overline{H_{z'}^-(d_D',d_S-b_S)}\right|^2
 \le \|H_z^+(d_D,\cdot)\|_1^2\,\|H_{z'}^-(d_D',\cdot)\|_2^2.
\]
The two fixed scores on \(S\) are the same \(\sigma\), exactly. Uniformly in \(\sigma\),
\[
 \sum_{z_D,d_D}\left(\sum_{d_S}|H_{(z_D,\sigma)}^+(d_D,d_S)|\right)^2
 \ll C_1^k,\qquad
 \sum_{z',d'}|H_{z'}^-(d')|^2\ll C_1^k.                    \tag{5}
\]
For the first bound, partition \(d_D\) by its zero coordinates \(Z\); those force \(z_Z=0\). On \(D\setminus Z\) there are at most two actual pairs per fixed gap and score per factor, by the genuine quadratic equation. On \(S\cup Z\), the score-match constraint is a graph of maximum degree \(3^{|S|}\) in either variable, using equality \(x_Z=y_Z\); Cauchy gives the product of the conditional rootwise \(\ell^2\) norms times that degree. Squaring, then summing the nonzero-gap labels, counts each projected actual pair once. The sum for \(Z\) and the finite fibres cost \(C_1^k\). The second bound follows from the same argument with \(S\) empty. These bounds concern one actual entangled CRT vector; no tensor product of its root coordinates or weights is supposed.

Sum first over the \(z_D,d_D\) attached to a fixed \(\sigma\), using (5), and then the entire opposite \((z',d')\). There is no factor \(Q_S\) from enumerating the shared \(\sigma\). Sum over the \(2^k\) partitions. Restriction from all modes to the indicated primitive banks costs only the reciprocal of their density \(O(C_2^k)\) in this nonnegative second moment. Restoring the original root-norm factor \(H_Q(\beta+\eta)^2H_Q(\beta)^2\), and averaging \(\beta\) and the genuine \(j/m\), gives exactly \(D_{Q;m}\). This proves (1), including the zero gaps and score-diagonal terms.

## 2. One fixed nonprincipal prime character

Now \(Q=p\). For unit gaps, with \(z\ne z'\), the \(\xi\)-average imposes a common ratio \(r=d'/d\), \(r\ne1\), of the two copies of the denominator. Complete \(r\) to all units as a nonnegative upper. Multiplicative Parseval in \(r\) gives
\[
 \sum_{z,z'}\sum_{r\ne1}
  \left|\sum_{d\ne0} H_z^+(d)\overline{H_{z'}^-(rd)}\chi(d)\right|^2
 \le (p-1)\sum_\lambda B_+(\lambda\bar\chi)B_-(\lambda),
\quad B_\pm(\lambda)=\sum_z|\widehat H_z^{\pm,\times}(\lambda)|^2,
\]
where the Mellin transform is unitary on the nonzero gap coordinate. There is no term \(\chi(1-r)\) in the squared norm. The sum of all \(B_\pm\)'s is bounded by (5). For any nonprincipal \(\lambda\),
\[
                              B_\pm(\lambda)\ll p^{-1/4}. \tag{6}
\]

To see (6), expand its square and recut by \(\zeta=f(x)-f(u)=f(y)-f(v)\), between the two former score-equal pairs. In each \(\zeta\) the source vector is \(\theta_x\overline{\theta_u}\) on \(C_\zeta:f(x)-f(u)=\zeta\), and the true kernel is \(\bar\lambda(x-y)\lambda(u-v)\), with zeros filled by zero. For \(\zeta=0\) the vector has \(\ell^1\le3\) by actual score matching, so costs \(O(1)\) before the final division by \(p-1\). For \(\zeta\ne0\) the plane cubic is absolutely irreducible: a line factor would have nonvertical slope whose cube is 1; in depressed coordinates the quadratic term forces its intercept zero, and its constant term would be \(-\zeta\). This is impossible. Its singularities cost boundedly after normalization.

For two distinct source pairs \((x,u),(x',u')\), remove the \(O(1)\) exceptional source states at which \(f(x)\) or \(f(u)\) is a critical value (also exclude their primed analogues). If \(x\ne x'\), take the geometric target point \(y=x\) and choose a root of \(f(v)=f(u)\) different from \(u,u'\). There are three simple roots, so this exists. Then \(x-y\) is a simple zero, and the other three factors in the relative kernel are units. If \(x=x'\), \(u\ne u'\); the \(y\)-factors cancel and \(v=u\) has a simple zero using any regular \(y\) on its fibre. Thus the relative word has a private valuation of magnitude one, and the standard one-variable Weil bound on the normalized curve ([Deligne, Weil II, 3.3.1](https://archive.numdam.org/articles/10.1007/BF02684780/), with tame Euler characteristic and no geometric invariants) gives \(O(\sqrt p)\) off-diagonal and \(O(p)\) diagonal Gram entries. Removing finitely many source rows of bounded entries costs \(O(\sqrt p)\) in operator norm. Since \(|C_\zeta|\ll p\), this gives operator norm \(O(p^{3/4})\), uniformly for each nonzero \(\zeta\). Summing \(\|\theta_x\overline{\theta_u}\|_2^2\) across the actual disjoint scores gives at most one; division by \(p-1\) proves (6). Translating the root variable and its additive linear phase justifies the same proof for fixed nonmonic good cubics.

At least one of \(\lambda\bar\chi,\lambda\) is nonprincipal, so the unit-gap result is \(O(p^{3/4})\). If one gap is zero, the other is nonzero and the zero gap forces its score zero; the entire squared sum is bounded by a constant times \((p-1)B_\pm(\chi^{\pm1})\) of the other vector. Both gaps zero are not on the denominator chart. Finally when \(z=z'\), the actual additive phase is zero. The \(\sqrt p\) norm of the additive-convolution kernel \(\chi(d-d')\), combined with \(\|H_z^\pm\|_1\le3\), bounds the squared sum by \(O(\sqrt p)\): use \(|G|^2\le9|G|\), then Cauchy on \(\sum_z\|H_z^+\|_2\|H_z^-\|_2\). Removing the \(\xi=0\) term from the nonnegative average has only bounded cost. Integrating the original \(D_{p;m}\) envelope gives (2).

## 3. No additive \(H'\) mode: exact ordinary-defect variance

At \(\xi=0\) the binary kernel is true additive convolution by \(\chi(d-d')\). For a fully active \(\chi\) its additive Fourier multiplier is a Gauss factor of magnitude \(\sqrt Q\) times \(\bar\chi(s)\) on units \(s\), zero elsewhere. Thus, setting \(A_\pm(s)=\sum_z|\widehat H_z^\pm(s)|^2\) for the unitary additive gap transform,
\[
 {\mathbb E}_{\chi\ {\rm fully\ active}}\sum_{z,z'}|G_{0,\chi}(z,z')|^2
 \le \prod_{p\mid Q}\frac{p-1}{p-2}\ Q
                         \sum_{s\bmod Q}^{*} A_+(s)A_-(s).
\]
For this step, extend the **nonnegative squared norm of the normalized Fourier multiplier** to all characters to obtain exact orthogonality at \(s=s'\). It is not legitimate to extend using the actual principal Gauss kernel, which has a different multiplier. The omitted artificial principal and partially principal contributions are nonnegative.

With \(g_\pm\) the original rootwise \(\ell^2\) norms, the two additive transforms in \((z,d)\) give, with a consistent Fourier sign choice,
\[
 g_\pm^4A_\pm(s)=J_s(\beta_\pm),\qquad
 J_s(\beta)=\frac1{Q^2}\sum_{a\bmod Q}
              \left|\sum_xw(x)e((\beta+a/Q)f(x)+sx/Q)\right|^4 .
\]
Indeed the double transform of \(H_z(d)\) is the normalized squared magnitude of precisely this twisted Weyl sum; Parseval in \(a\) proves the display. Expanding the true four original roots gives
\[
 J_s(\beta)=\frac1Q\sum_{P:\,Q\mid t(P)}
                      w(P)e(\beta t(P))e_Q(sh(P)).
\]
It is real, so in the product \(J_s(\beta+\eta)J_s(\beta)\) use its conjugate form on the second factor. Integrating \(\beta\) retains the same exact \(t\), and averaging the original \(\eta=j/m\) gives \(m\mid t\). Summing over unit \(s\), including the prefactor \(Q\), proves (3) and then (4) by elementary orthogonality. This last bound applies to the mean absolute aggregate, with the same two-sign Cauchy guard as in §1.

## 4. Scope and remaining gap

The fully primitive mean in (1) can be genuinely much smaller than the pointwise \(Q D_{Q;m}\). It does **not** bound an adaptively isolated coherent mode; a lower on just one character/frequency does not contradict it. The pure-character channel (3) converts the study to a genuinely centered ordinary-defect residue collision at the exact original lag. A same-weight upper on that collision, or a wide lower on the literal \(\chi(D')\) rather than on \(\chi(\mathcal A)\), still requires proof. The primitive deviation in (3) is not the absolute number of raw repeated roots, and the prime-power strengthening of (2) is not asserted.

The only shifts in the proof are the exact source Fourier phase and the preselected actual \(m\)-filter. These bounds give neither a new positive supply at an independently chosen \(m\) nor permission to put differing row-dependent divisors in the two sides.

[Finite regression](../experiments/literal_alternate_rootwise_mode_haar.js): 98 full Haar cells, 94 raw Fourier moments, 62 fixed-character ratio cells, six genuine integer lag variance tests and 1,940 zero-gap input terms. This tests exact identities and normalizations; the private-divisor and uniform operator estimates use the preceding proofs.
