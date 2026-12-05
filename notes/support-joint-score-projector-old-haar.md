# Full projector Haar moments with any prescribed literal old character

This connects the [same-octet two-parameter positive source](https://github.com/Su-long-ai/math/blob/fda04659cb807b857f49cba124b46578db88051c/notes/support-two-parameter-old-native-secant.md) with the [complete-projector Haar upper](https://github.com/Su-long-ai/math/blob/aa7947ef5613611e4cad907ed607d8d4664ab1ff/notes/support-single-character-complete-projector-radix-haar.md), on the same original observables, rows and weights. Any prescribed actual old \(\chi\bmod p\) on the literal four-word compound leaves **all tested Haar even moments exactly unchanged**. This is a same-observable upper and transfer of Haar moments, not a lower at that \(\chi\) or at the auxiliary Haar. The scalar eighth is open.

## 1. Actual fixed labels, rather than two separate types

Fix an even moment order \(2k\), and work on one original old \((p,t)\) roster or subroster, \(p\mid t\ne0\), with its physical octets and original row weights. Use \(A_E=f(a_E)\), \(B_E=f(v_E)\), and \(\rho_E=Q_E/d_E\) as in the linked positive theorem. Its genuine key is \(\rho+\lambda A+\mu B\bmod q\) for the fixed sublinear auxiliary bank. The genuine complete integer of that very projection is
\[
 N_{\lambda,\mu}(E,F)=d_Ed_F(\Delta\rho+\lambda\Delta A+\mu\Delta B).
\]
It is nonzero for each positively supplied mark in that proof; all selected old physical edges have \(\Delta A,\Delta B\ne0\) and are in the old unit chart.

Use \(I=2k+1\) distinct offsets \(\mu\) and, at each of them, at least \(\max(I,J)\) distinct \(\lambda\)'s, where \(J\) is the finite CRT size in the positive theorem. These are **simultaneously** supplied on positive mass \(T/L_k\), without intersecting independently positive batches. For an actual pair let \(\gamma_\mu\) be its eligible \(\lambda\)-fraction, \(\gamma\) the average in \(\mu\), so the positive-weight mean of \(\gamma\) is \(\gg1/L\). Conditional on the pair the analogue of the linked Jensen estimate is
\[
             \left(H^{-1}\sum_{\mu}\gamma_\mu^{\max(I,J)}\right)^I
                    \ge\gamma^{I\max(I,J)} .
\]
Repeats of offsets or of labels at an offset cost \(O_{I,J}(1/H)\) before conditioning; the two-coordinate basepoint and \(LPn^5\) exact key payment have already been made **per** key, at the same \(\sigma<\delta\). Freeze the successful globally fixed tuple and its positive mask. Nothing below needs actual selected prime names in a Haar factor, nor is their separability assumed.

## 2. Joint direction, and exact cancellation of any actual old character

Keep \(I\) of the actual columns \(\lambda\) in every selected offset. Let \(\mathcal J\) denote their index set, and enumerate it once. Each \(|N_j|\) is a positive polynomial-height integer, with every prime valuation at most \(V_*=O(\log M)\). Take integer radix \(L_0>2kV_*+1\) and the one positive rational observable
\[
                  \mathcal P(E,F)=\prod_{j\in\mathcal J}|N_j(E,F)|^{L_0^j}.
\]
Use an ordinary full Haar character \(\omega:\mathbb Q_{>0}^\times\to\mathbb S^1\). Exactly as in the previous univariate radix method, survival of any word of \(k\) positive edges and \(k\) conjugated edges forces, prime by prime, complete balance in each projector coordinate; no substitution of chosen prime support or valuation parity is made. Explicitly a nonzero largest balanced digit (each of size at most \(kV_*\)) cannot be canceled by lower digits. Thus the two products of \(|N_j|\) are equal for each chosen label.

Regard the same products before absolute values as evaluations of bivariate polynomials
\[
    F_\pm(\lambda,\mu)
       =\prod_{e\text{ in the }\pm\text{ half}}
            d_{E(e)}d_{F(e)}(\Delta\rho_e+\lambda\Delta A_e+\mu\Delta B_e).
\]
Their squared difference has degree at most \(2k\) in each variable. At each of \(I\) distinct offsets it vanishes at \(I\) distinct \(\lambda\)'s (the \(\lambda\) lists may vary by offset). The resulting identity in \(\lambda\) at every offset implies the global polynomial identity \(F_+^2=F_-^2\) by interpolation in \(\mu\) for each coefficient. Hence \(F_+=\pm F_-\). Factor into linear forms with \(\lambda\) coefficient normalized to \(1\); all \(\Delta A_e\ne0\). On every surviving word the two halves have the same **joint** multiset
\[
            \{(\alpha_e,r_e)\}_{\rm mult},\qquad
            \alpha_e=\Delta\rho_e/\Delta A_e,\quad r_e=\Delta B_e/\Delta A_e .  \tag{1}
\]
Matching the two separate lists at only two offsets would not in general give (1). For example abstract pairs \((\alpha,r)=(0,1),(2,1)\) and \((0,3),(2,-1)\) have the same lists at offsets \(0,1\) but different joint multisets. This explains the honest fixed-size interpolation expansion. No height-dependent extension of \(k\) is used.

Let \(\chi\) be **any prescribed true multiplicative character on the old field**. Its actual four-word compound has argument \(r_e^{-2}\bmod p\), in the [immutable literal convention](https://github.com/Su-long-ai/math/blob/3c7eeec7a6b1b0e52f3555335c53fb0c680333b6/notes/original-four-native-recuts-and-denominator.md); the genuine reverse-word additive phases cancel as in the positive note. Because the same \(p\) is used throughout this roster, (1) implies on every surviving word
\[
                   \prod_+\chi(r_e^{-2})\,\prod_-\overline{\chi(r_e^{-2})}=1.
\]
Thus the Haar expected \(2k\)-th linear absolute moment is identical with or without this prescribed old compound, for **every** set of deterministic complex edge coefficients, on the same actual positive mask or any fixed submask. Exactly the same termwise identity holds for the \(2k\)-th Schatten moment of the matrices with original reciprocal weights. No translation of the old conductor to the auxiliary \(q\)'s is involved. This statement concerns moments at fixed \((p,t)\); arbitrary mixed moments across different old primes are not asserted.

## 3. Original-weight upper and a necessary lower-side test

Put \(b_E\) for the genuine row atom, \(B=\sum_E b_E\), \(\beta=\max_E b_E\). For the matrix with entries
\[
 {\bf1}_{\rm live}(E,F)\sqrt{b_Eb_F}\,\omega(\mathcal P(E,F))\chi(r_e^{-2})
\]
one has
\[
 \mathbb E_\omega\|K\|_{S_{2k}}^{2k}\ll L_k B^{k+1}\beta^{k-1}.
\]
Indeed the surviving alternating closed words have at most \(k\) joint direction classes by (1). Traverse in physical edge order. The first vertex costs \(B\); when the class is new, choosing the next true vertex costs \(B\), at most \(k\) times. At a previously seen class only boundedly many class choices are allowed and the true reciprocal-moment/score companion decoder of the positive theorem gives \(L\) choices at weight at most \(\beta\) each. The final edge is only a consistency filter. This is the same original-weight near-square-root upper up to \( (B/\beta)^{1/(2k)}\); it is now valid on the exact simultaneously marked stock with arbitrary preset old \(\chi\). In particular \(b_E=1/(n^2N_{g(E)})\) is not replaced by slot occupancy.

For the linear form with edge weights \(b_Eb_F\), the separate exact formula at second order is
\[
 \mathbb E_\omega\left|\sum_{e}b_Eb_F\,\chi(r_e^{-2})\omega(\mathcal P_e)\right|^2
   =\sum_g \left(\sum_{e:\mathcal P_e=g} b_Eb_F\right)^2
   \le L B^3\beta .
\]
Indeed each exact packed fiber has only one joint class, hence at most \(L B\beta\) weight by the same rooted companion bound. More generally grouping surviving words by their class lists gives
\[
 \mathbb E_\omega|\text{same linear form}|^{2k}
       \le k!\left(\sum_c W_c^2\right)^k
       \le L_k(B^3\beta)^k,\qquad
 W_c=\sum_{e:(\alpha_e,r_e)=c} b_Eb_F .
\]
For the first inequality, after the ordered plus list is selected there are at most \(k!\) permutations of class labels for the other half, and dropping any additional packed constraints is only an upper. Thus averaging a second-moment Haar lower via a supposed very heavy exact packet fiber cannot supply a fixed power above this scale. Conversely the positive mass alone gives no near-coherent comparison for a fixed rational-Haar character: \( |\sum b_Eb_F|\) is the trivial auxiliary mode, not the Haar average. The awaited lower or direct principal-routing theorem has to do more than exact reconstruct and then substitute that trivial mode.

[Exact regression](../experiments/support-joint-score-projector-old-haar.js) uses four real old fixed-\(t\) rows with 16 distinct physical roots at \(p=30029,\ t=-43992485\). For all 20,736 tested linear-fourth words, the 1,056 complete-projector survivals match the joint class and the old argument modulo this actual \(p\), before testing any character. The simple separate-offset false inference is tested independently over rational abstract coefficients.


## Appendix: a specified old arc can be retained in the fully coded positive source

This is an additional true-supplier option, **not** a mask-free old signed lower. Choose the old bank at \(p\lesssim n^{1+\beta_0}\), and the auxiliary bank \(P=n^\sigma\) with \(\beta_0+\sigma<\delta_0<\delta\), leaving the earlier exact-key and basepoint margins. In the original hard dyad \(U\ge n^{1+\delta_0}\), let \(W_0=\sum_E w_E\) denote its original positive row-weight total before the pair test. Any prescribed \(\chi\) of order \(>2\) at that actual \(p\) has image of order \(h={\rm ord}(\chi^2)>1\) on the compound \(r^{-2}\). Prescribe a contiguous arc of its image with a fixed positive fraction of the \(h\)-th roots, such that they lie in an open half-plane with a fixed margin after a fixed rotation. This can be done also for bounded \(h\) by choosing a single image value.

For each **one** fixed \((\lambda,\mu)\) the auxiliary mark kernel \(S_{\lambda,\mu}\) from the positive note is PSD before pair deletions, and its original-weight trace is at most \(P\sum w_E^2\). Apply the old literal Paley operator to each nonprincipal Fourier power of the arc indicator on the image group. Fourier \(\ell^1=O(\log(2h))\) on a contiguous arc. Since a nonconstant power is exactly a nonprincipal power of \(\chi^2\) on the two actual old score differences, the verified old operator limit and chart-hole guards give
\[
 \sum_{E,F\ {\rm live}} w_Ew_F S_{\lambda,\mu}(E,F)
       \mathbf{1}_{\{\chi(r^{-2})\ {\rm in\ arc}\}}
 =
 \frac{\#\mathrm{arc}}{h}\sum_{E,F\ {\rm live}} w_Ew_F S_{\lambda,\mu}(E,F)
 +O\bigl(L(p+n)P\log(2h)\sum_E w_E^2\bigr).
\]
The error is \(\ll L(p+n)P\log(2h) W_0^2/U\), a fixed-power small relative cost uniformly on the hard dyad. The earlier original-weight deletions for exact key equalities, basepoint arithmetic and physical chart holes remain valid after this upper mask. Thus every fixed parameter label has a power-preserving **same true old arc** positive witness population, not a presumed intersection of two separately positive edge masks. Apply the grid Jensen argument *on that population*, obtaining the complete new names and secant directions on one synchronized true batch all inside the prescribed arc. In that explicitly selected batch, the old signed linear sum after rotating the fixed arc has genuine real part \(\gg T/L_k\).

This is stronger than arbitrary postselection on an unexamined long vector: the specified old arc receives positive mass for every fixed label, then the full parameter tuple is synchronized. It does **not** contradict the old operator estimate. The final mask explicitly includes the edge-dependent old arc; multiplying the old mode by that indicator has a principal Fourier coefficient. Nor does the statement say the remaining long CRT mask is PSD. The same-stock Haar upper in the main note includes the arc mask, but its extra Haar factor still lacks a comparable positive lower. If the prescribed arc varies across native \(p,t\) blocks, rotation and signed summation here are taken blockwise, not silently identified as a single global frequency.
