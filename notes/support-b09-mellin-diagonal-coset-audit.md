# B09 four-character tests versus Haar on diagonal Mellin cosets

**Audit.** For a shared-character fourth upper uniform in deterministic edge amplitudes, arbitrary concentration on **which diagonal coset** is selected is harmless if the conditional frequency measure **within that coset** is Haar and the coset weights have bounded total variation. The published original B09 tensor and A04 coefficient do not supply this measure. A character or constant unit test can instead be supported on a single frequency inside one coset. An exact abstract trace shows that the resulting \(p\)-loss cannot in general be removed by a formal averaging argument. This is an operator-distribution obstruction, logically separate from the [actual three-atom information-loss example](support-native-one-port-derivative-residue-no-go.md#3-exact-loss-of-four-phase-arguments-under-the-diagonal-mellin-projection).

## 1. Exact coset transfer, when the frequency measure really is present

Let \(G=\mathbf F_p^\times\), \(\widehat G\) its character group, and \(m=p-1\). In the order \((\lambda_+,\mu_+,\lambda_-,\mu_-)\), the diagonal embedding is
\[
D=\{(\chi,\bar\chi,\chi,\bar\chi):\chi\in\widehat G\}\subset \widehat G^4 .
\]
Let \(K_{\eta,\chi}\) be the corresponding actual four-phase matrix at frequency \(\eta(\chi,\bar\chi,\chi,\bar\chi)\), with an optional fixed or averaged additive frequency unchanged. At a fixed representative \(\eta\), the factor \(\eta_1(\lambda_+)\eta_2(\mu_+)\eta_3(\lambda_-)\eta_4(\mu_-)\) is a deterministic unit edge multiplier independent of \(\chi\). In particular, if the true shared-character fourth upper is uniform for every such deterministic amplitude with the original cap, and the physical same-frame \(H,Q\) identification already holds, then
\[
\frac1m\sum_\chi \lVert K_{\eta,\chi}\rVert_{S_4}^4\le U
\quad\text{for every }\eta D .
\tag{1}
\]
No losses arise from averaging (1) over selected cosets with normalized positive weights, even just one coset. All-four-independent Haar is the special case of uniform coset weights.

For a general coefficient array \(w_{\eta,\chi}\) against the same fourth powers, the formal consequence is only
\[
\left|\sum_{\eta D}\sum_\chi
w_{\eta,\chi}\lVert K_{\eta,\chi}\rVert_{S_4}^4\right|
 \le U\, m\sum_{\eta D}\max_\chi|w_{\eta,\chi}|.
\tag{2}
\]
If \(w\) is a probability measure whose conditional distribution in some coset is supported on \(s\ll m\) frequencies, its maximal density relative to Haar on that coset is at least \(m/s\). A point mass permits \(m\) loss in the fourth power (or \(m^{1/4}\) after taking the fourth root). For complex Fourier coefficients even within-coset flatness needs bounded cross-coset total variation. Four arbitrary bounded separate tests each give an \(\ell^2\) bound on their Fourier coefficients, not bounded \(\ell^1\) of the product array: the crude total variation grows to \(m^2\). Single-coordinate phase-point indicators instead have Fourier coefficient magnitude exactly \(1/m\), but using four independent such projectors requires their actual four physical constraints and normalization.

This loss can be nearly sharp as an abstract inference. Take any primitive \(g\in G\), and the deterministic phase table \(Q_{ij}=g^{ij}\), \(i,j\in\mathbf Z/m\mathbf Z\), with constant additive voltage and arbitrary common amplitude scale. For \(\chi_k(g)=e(k/m)\), the matrix with entries \(\chi_k(Q_{ij})\) has
\[
\|K_{\chi_k}\|_{S_4}^4
=m^3\gcd(k,m),\qquad
\frac1m\sum_k\|K_{\chi_k}\|_{S_4}^4
=m^3\sum_{d\mid m}\frac{\varphi(d)}d
\le m^{3+o(1)}.
\]
Indeed \(K_{\chi_k}K_{\chi_k}^*\) equals \(m\) in each of the \(m\gcd(k,m)\) slots with \(m\mid k(i-i')\), and vanishes elsewhere. At the principal frequency its fourth power is \(m^4\). An arbitrary deterministic amplitude phase can move that spike to a chosen nonprincipal character, so removing a principal label alone does not validate a generic transfer. This table is not asserted to be a cubic physical input.

## 2. What the original B09 expansion actually supplies

The primary sources here are [B09's paired phase bridge, §§7–9](https://github.com/Su-long-ai/math/blob/af239b64168147177a20f07f45637fab9c877b4b/auxiliary/B09/paired-cofactor-phase-bridge.md), [B09 CP12](https://github.com/Su-long-ai/math/blob/af239b64168147177a20f07f45637fab9c877b4b/auxiliary/B09/checkpoint-12-phase-slice-summation-and-normalization-audit.md), and [C03's physical Mellin-index audit](https://github.com/Su-long-ai/math/blob/2c8b5453f738e8c4e3fd71748811a73dbff9153a/checkpoints/c03-single-character-b09-integration-audit.md).

1. The complete one-line Jacobi identity sums the **physical phase variables** \((\lambda,\mu)\) on an affine line at one **fixed** character. It is not Haar in the frequencies of the true incomplete physical phase set. Its monomial-unitary contraction is pointwise and permits arbitrary deterministic \(\Phi_\pm,\Psi_\pm\); this quantifier is not a probability measure. Choosing each allowed test to be a single character yields exactly one four-frequency tuple, and taking all tests constant places the whole mass at the trivial tuple. On the other hand, if genuine independent Haar frequencies for physical projectors were obtained elsewhere, the same deterministic robustness would allow the coset transfer in (1).
2. The exact A04/A02 eight-root coefficient remains
   \[
   B_\theta(U_0)B_\theta(U_1)
   \overline{B_\theta(V_0)B_\theta(V_1)}
   \]
   with the original factor \(1/(N_g N_h)\). In this identity \(t_++t_-=0\) cancels the single *real additive* factor \(e(\theta(t_++t_-))\). It does not introduce an independent multiplicative Fourier variable. CP12's lossless Cauchy over slices bounds positive endpoint energy, not the distribution of the signed Mellin coefficients needed in (2).
3. The physical A03 residue projector has honest Haar in its **one** Mellin index, on its own centered product \(W_\square\). This would be the right kind of measure if transported to the actual same-frame literal \(Q\) with its genuine weights and labels. The [original typing no-go](https://github.com/Su-long-ai/math/blob/2c8b5453f738e8c4e3fd71748811a73dbff9153a/notes/integrator-a03-vs-opposite-first-phase-typing-no-go.md) shows that even the opposite first-phase product is not a separable gauge for \(W_\square\); first-product and literal quotient are also different. Neither the one-index A03 identity nor the arbitrary-test B09 contraction identifies its \(W_\square\) projector with the old literal \(H,Q\) trace. The [actual joint voltage/B09 Plancherel theorem](https://github.com/Su-long-ai/math/blob/2c8b5453f738e8c4e3fd71748811a73dbff9153a/notes/integrator-shared-character-voltage-paired-b09-plancherel.md) is correctly normalized for its stated direct-summed Hilbert energy but is not itself the original fourth lower in this placement.

Inserting a Fourier identity for \(\mu=\phi(\lambda)\) on a saved phase line does not solve the problem by itself. The compensator \(\overline{\psi(\phi(\lambda))}\) changes with the new averaging index \(\psi\), whereas the deterministic amplitude reduction in (1) freezes the whole nonshared factor **before** averaging. Such compensation needs its own weighted estimate; the existing complete-line identity cannot simply be applied to the sparse physical records.

Thus it is not a defect if the original source chooses few diagonal cosets. What is missing is a phase-preserving transport to an actual normalized spectral family with controlled within-coset conditional density (or a fixed-frequency theorem, or a separately proved signed cancellation). A shared fourth upper for arbitrary deterministic weights alone does not supply any of these.
