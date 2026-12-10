# A positive true C-dyad at a native prime: same signed Fourier weights, self benchmarks and quotient depths

The unrestricted eighth moment remains open. This note is a receiver for a prescribed **true positive dyad of four-root levels** on the original band. The two-digit proof below improves/clarifies the comparison with the actual self on the new C family; it does not improve the old two-digit five-factor **unnormalized** absolute \(n^4\) exponent. A different exact-overheight argument with genuinely primitive frequencies improves the absolute threshold with three or more quotient digits, at critical height.

## 1. The stock, the untrimmed sign, and the whole t=0 self

Use \(T=n^{\beta+o(1)}\), \(5<\beta<6\), \(\mu V^8\asymp_L T\), \(V=n^{a+o(1)}\), \(L=n^{o(1)}\), on the original even band \(\Omega\), with normalized real coefficients \(c_d=\mu^{-1}\int_\Omega e(d\theta)\,d\theta\). At a dominant dyad, \(a\ge(\beta-2)/4-o(1)\) by the actual fourth moment. Let \(D\) be \(m\le n^2\) original physical nonzero chords with \(c_d\asymp \tau>0\) and \(m\tau\gtrsim V^2/L\). A true row \(E=(U,R)\) has two physical directed chords of this dyad, including their actual root lifts, with \(C=U-R\). The supplied integer levels \(\mathscr C\) have
\[
 c_C\asymp\kappa>0,\qquad n_C\asymp K,\qquad
 \sum_{C\in\mathscr C}n_C^2\asymp_L T,\qquad
 K\asymp_L\kappa\mu V^4 .
\]
In particular \(K\gtrsim T/(Lm^2)\) and \(\kappa\gtrsim V^4/(Lm^2)\); use \(\sum n_C\le m^2\). These are properties of the preselected exact C stock, not new per-prime phase cuts.

Set \(b_E=c_Uc_R/\tau^2\asymp1\). Use either \(u_C=1\) (the five original factors after restoring \(\tau^4\); the C names remain the same positive names) or \(u_C=c_C\) (six factors). Write \(\sigma=1\) or \(\kappa\) respectively. At an original prime \(p\asymp P=n^\rho\), \(1<\rho<\beta-4\) with fixed margins, form blocks of rows with identical exact \(C\) and identical \(U\bmod p\). For physical pairs in one block put \(t=U_E-U_F=R_E-R_F\). Without deleting any sign of \(c_t\), the **single signed native family** is
\[
 \lambda(t)=c_t\sum_{E,F:\ \text{same block},\ U_E-U_F=t}u_C b_Eb_F,\qquad
 L_p(\xi)=\sum_t\lambda(t)e(\xi t/p).
\]
For all \(\xi\in\mathbb T\), this equals
\[
 \sum_{\text{blocks }B}u_C
       \int_\Omega\left|\sum_{E\in B} b_E e(U_E(\theta+\xi/p))\right|^2
             d\nu(\theta)\ge0 ;
\]
in particular it is a nonnegative trigonometric polynomial. Jensen in these exact blocks and Cauchy across at most \(p\) residue bins per \(C\) give, on typical \(p\),
\[
 W_0=L_p(0)\gtrsim \sigma\tau^2 T/(LP).
                                                                    \tag{1}
\]
This uses the full \(c_t\) at every lag. The original same-family self is \(\lambda(0)\ll L \sigma T/K\): a true exact nonzero score pair \((U,R)\) has only \(L\) lifts, so terms with \(t=0\) cost \(L\) per row. This counts every \(t=0\) record on the whole retained C-family before using a proper-pair gate. The coarser comparable-weight full alphabet bound is \(L\sigma n^4\); it includes zero original chord score if the ambient alphabet allows it. The separate **bare numerical** benchmark is \(Ln^4\) (no \(\sigma\) factor). If the actual products of the four chord readings are used instead of \(b_Eb_F\), every coefficient above and below is multiplied by \(\tau^4\). These comparisons must not be interchanged.

### A static physical privacy implementation

At fixed \(C\ne0\), repeated raw roots *inside a row* cost \(O(Ln)\): after equating two slots either an actual binary score remains or, with a doubled root slot, fixing that root leaves a binary score. The sole exceptional binary levels (zero difference, the centered reflection sum) cost \(O(n)\) and arise for only a bounded number of choices of the doubled root. Since \(K\gtrsim n^{\beta-4}/L\), these repeats are negligible. Color original roots globally with four colors and keep the four specific different slot colors in every row, the same roles for \(E,F\). Jensen over the coloring gives one fixed color chart retaining \(\sum_C n_C'^2\gtrsim T/L\). In case distinct integer roots can have identical exact score, first choose boundedly many score sheets in each slot; some fixed four-sheet template keeps a constant factor of this squared mass by Cauchy. Thereafter exact score is injective within a slot. All this is before any prime or mode is optimized.

At typical superlinear \(p\), delete any raw root with a distinct same-sheet score congruent to it. Every row has only \(O(Ln)\) bad bank names; the weighted squared-mass loss is bounded by \(O(K)\) times the number of deleted rows, and thus an \(O(Ln/P)\) relative loss on a typical prime by ordinary divisor averaging. Delete \(C\equiv0\bmod p\) likewise using exact nonzero \(C\) and the static mass \(\sum n_C'^2\). Now any shared root between two rows with \(t\ne0\) would be in the same slot color; that root and the same native score residue then give the other endpoint's same-sheet score residue, hence the same physical mate, which would give \(t=0\). Thus every off-self pair in this entire PSD operator is genuinely eight-root private with \(C\not\equiv0\bmod p\), without any post-Fourier sign cut.

## 2. Folding once, without omitting any light weights

The unweighted nonzero native mass on typical \(p\) is \(\ll LT/P\), by divisor averaging over all exact nonzero \(t\) on the static original C dyad before any prime-specific deletion. Also
\[
 \sum_{t\ne0,\ p\mid t,\ |t|\le Z}|c_t|^2\ll L/(P\mu)
\]
for typical primes by the ordinary integer divisor count and true Parseval, where \(Z\ll_f M^3\) bounds the physical lags. Take \(s=\tau^2/(L')\) with a sufficiently large subpower \(L'\), so all \(|c_t|<s\) terms have absolute mass at most \(W_0/4\). This is only a certificate, **not** a deletion.

At either quotient modulus \(Q=p^j\), let \(S\) contain \(0\) and the residues \(t/p\bmod Q\) of the other terms \(|c_t|\ge s\). Then
\[
 K_{\rm eff}:=|S|\ll L(1+1/(P\mu\tau^4))\ll L(1+n^{8-\beta-\rho}).
\]
Every residue outside \(S\) contains only light signed terms. For the full signed folded measure \(\lambda_Q\), including all aliases and all light signs, it follows that \(\sum_{g\in S}\lambda_Q(g)\ge 3W_0/4\). This avoids any assumption that individual aliased terms have matching sign. Exact finite Parseval and Cauchy give
\[
 {1\over Q}\sum_{b\bmod Q} L_p(b/Q)^2
       \ge (3W_0/4)^2/K_{\rm eff}.
\]
If \(K_{\rm eff}\ll Q\) by a power, the true principal contribution \(W_0^2/Q\) is negligible; by PSD there is \(b\ne0\bmod Q\) with
\[
 L_p(b/Q)\gtrsim
   {\sigma\tau^4 T\over L}\sqrt{\mu/P}.
                                                                    \tag{2}
\]
Here \(P\mu\) is already power-small because \(a\ge(\beta-2)/4\) and \(\rho<\beta-4\), so the \(1+\) in \(K_{\rm eff}\) causes no loss. Sufficient for sparsity is \((j+1)\rho>8-\beta\); it holds for \(j=2\) and \(\rho>1\), and for \(j=1\) when \(2\rho>8-\beta\). The \(j=2\) conclusion is first **or** second quotient character. A nonzero lag divisible by \(p^{j+1}\) is still folded into the self residue. If its total signed contribution carries much of the lower, this is a deep-lag alternative, not yet active dominance of the unfurled phase. The full exact \(t=0\) contribution, by contrast, is already controlled in §1.

Using \(m\le n^2,\ \tau\gtrsim V^2/(Lm),\ \kappa\gtrsim V^4/(Lm^2)\), here are worst-case sufficient exponents at every dominant amplitude, with all inequalities strict and power margins:

| Comparison for (2) | At most two quotient digits | First quotient digit |
|---|---:|---:|
| Above the full retained \(L\sigma T/K\) self, or above \(L\sigma n^4\) (same relative weight) | \(\beta>29/5\) | \(\beta>64/11\) |
| Above bare \(Ln^4\) for the six-factor row-normalized statistic stipulated above | \(\beta>41/7\) | \(\beta>88/15\) |
| Above bare \(Ln^4\) with the **true unnormalized five factors** (\(u_C=1\), keep true positive C names) | \(\beta>53/9\) | \(\beta>112/19\) |
| Above bare \(Ln^4\) with the **true unnormalized six factors** (\(u_C=c_C\)) | \(\beta>65/11\) | \(\beta>136/23\) |

For example the actual-five bound is \(T^{3/2}V^{12}/(Lm^8\sqrt P)\), which at the minimum amplitude requires \(4.5\beta>26+\rho/2\). Taking \(\rho=1+\epsilon\) or \(2\rho>8-\beta\) gives the stated two columns. The old \(53/9\) and \(112/19\) are exactly recovered on this benchmark; the smaller row-normalized exponent is not an improvement to that same absolute five-factor problem. If \(K\) is large relative to \(T/m^2\), or \(m\) smaller than \(n^2\), the explicit bounds (1)–(2) and actual \(T/K\) self are stronger than the worst-case table.

## 3. True primitive overheight: a different absolute five-factor improvement

The simple discrete RMS argument is not needed if the native grid resolves the entire *integer* lag height. For a fixed \(j\) suppose
\[
 P^{j+1}\gg Z
\]
by a fixed power. As a trigonometric polynomial in \(\xi\), the degree of \(L_p\) is at most \(Z/p\). Its true grid mean is then exactly \(\lambda(0)\), and its continuous maximum \(H\) is at least \(W_0\). Bernstein's inequality gives \(\|L_p'\|_\infty\le 2\pi(Z/p)H\). If \(W_0\) exceeds the benchmark by a power, then \(\lambda(0)=o(H)\) for the bare whole \(n^4\) comparisons, after inserting the original scalar factors. By continuity the function crosses both \(0.4H\) and \(0.7H\); intervals about these values of length \(\gg p/Z\) contain many native sample points \(b/p^j\). They contain units \(b\bmod p^j\) since \(p^{j+1}/Z\) grows by a power, and units occur in every two consecutive grid indices. Choose one in each interval with sufficiently small fixed widths so that the two sampled values remain separated by \(\gg H\). Both are \(\gg H\), and one of them differs by \(\gg H\) from \(L_p(0)\). This gives an actual primitive \(j\)-th quotient frequency and a changing physical weighted phase \(e(bt/p^{j+1})\), rather than merely its infinitesimal nonzero near-zero approximation. There is no folded nonzero deep alias at this precision.

In the critical range \(M\le n^{2+o(1)}\), for the actual five factors (without \(c_C\) but preserving the positive C names), (1) gives unnormalized \(W_0\gtrsim\tau^6 T/(LP)\). At the minimum amplitude it exceeds \(Ln^4\) if \(4\beta>22+\rho\). Optimizing \(\rho>\max(1,6/(j+1))\) inside the legitimate bank \(1<\rho<\beta-4\) yields:
\[
 j=3:\ \beta>47/8;\qquad
 j=4:\ \beta>29/5;\qquad
 j\ge5:\ \beta>23/4 .
\]
In particular \(47/8<53/9\) on the genuinely comparable, unnormalized five-factor \(n^4\) benchmark, but **only using a third quotient digit with full integer-height resolution**. This gives no improvement in the stated first- or second-digit problem. At different heights use \(P^{j+1}\gg Z\) directly, not the critical exponent table. For example if \(Z\le n^{z+o(1)}\), two quotient digits already give the actual-five threshold \(\beta>(22+\max(1,z/3))/4\) with fixed margins, whenever that power condition has room in the stated prime bank. Thus the same two-digit numerical benchmark improves in the honest short-height subcase \(M\le n^{h+o(1)}\), \(h<14/9\); this is not the critical \(h=2\) case. No extra true scalar angle was used in this argument.

## 4. A no-extra-angle signed shortcut at genuinely large amplitude ratio

This special case is independent of Fourier support growth and does not follow merely from \(V=n^{1-o(1)}\). If \(|F|\ge\nu_0n\) on the true band with a fixed \(\nu_0>2^{-1/4}\), choose \(1/\sqrt2<\tau_0<\nu_0^2\). A fixed positive fraction of the original physical chords has \(c_U\ge\tau_0\), because the mean of their \(n^2\) actual coefficients is at least \(\nu_0^2\). Keep all those nonzero chords in \(D\). On their genuine \(U,U'\), the real Hilbert space inequality for two unit vectors with common projection at least \(\tau_0\) gives
\[
 c_{U-U'}\ge 2\tau_0^2-1>0.
\]
The same is true for every actual C on that dyad. Thus \(c_t\) itself is uncut and nonnegative on the entire fixed row stock, including both orientations, not chosen after seeing \(t\). Jensen for the genuine chord sum on \(\Omega\) gives its fourth mass \(\gg\mu n^8\gtrsim T/L\); choose a positive true C multiplicity interval, and apply the same early proper rows and prime filters. If \(W=L_p(0)\gg T/(PL)\), then \(\int_\Omega L_p(p\theta)\gg W\) by the same lower bound on \(c_t\). For any fixed \(k\), Jensen gives \(\sum_z\lambda^{*k}(z)c_z\gg_k W^k\), with \(\lambda^{*k}\ge0\) on exact integers. The exact tuples of lags with \(c_z\gg_k1\) supply positive mass \(\gg_k W^k\) on at most \(L(1+1/(P\mu))\) actual native quotient names for typical \(p\), by static divisor averaging up to \(kZ\). Folding that positive mass cannot cancel. As \(P^3\mu\) grows by a power, the \(p^2\) quotient \(2k\)-th Fourier moment forces some nonprincipal coefficient \(\gg W(P\mu)^{1/(2k)}/L\). Choose fixed large \(k\) and \(1<\rho<\beta-4\) to beat \(Ln^4\) on the actual signed five or six factors. Unlike the general near-full exponent route using one extra high-angle rotation, this narrower fixed-ratio case has **no** extra angle and needs no small-doubling classification. It still has the same folded-depth caveat. The ratio requirement cannot be removed by the stated Hilbert inequality.

## 5. Regression scope

The [immutable script](https://github.com/Su-long-ai/math/blob/deb91df775081b2715e6608cb2d2d52fef8d5bc6/experiments/support_same_C_native_signed_digit.js) passed in [GitHub Actions job 149435520371](https://github.com/Su-long-ai/math/actions/runs/48625650945/job/149435520371). It constructs actual pure/nonpure cubic rows, chosen from the same fixed four raw-slot colors after exact modular score-injectivity; it independently computes the real PSD row integrals and their signed finite native transforms. Its mixed-sign fixture has genuine negative fifth factors, checks full folding without light deletion at both quotient depths, and tests two distinct primitive overheight coefficient values. It also checks the nonnegative exact convolution transfer on a true ratio-high fixture. The mixed-sign pure cubic fixture uses actual (p=41), 20 proper signed off-self pairs and two negative fifth factors; both finite quotient PSD checks and two separated primitive indices of the third quotient pass. The ratio-high nonpure cubic fixture has five exact doubled lag labels with nonnegative coefficients. The small fixtures test these identities and the choice of phases, not the asymptotic power-excess estimates.
