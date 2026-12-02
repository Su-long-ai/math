# B05 external lead — Maldague cubic Weyl sums and amplitude-dependent decoupling

**Audit date:** 2026-12-02  
**Status:** highly relevant lead identified; published 3D theorem is not a direct 1D slice estimate; separate 1D arbitrary-coefficient result is described only as work in preparation.

## 1. Princeton seminar: the potentially direct result

The Princeton Analysis Seminar abstract for Dominique Maldague, November 9, 2026, titled "Cubic Weyl sums via Fourier analysis and the circle method", states:

- Wooley's sharp ninth-moment bound and sharp major-arc eighth-moment estimates apply when all coefficients are one.
- Maldague presents a sharp (ell-infinity, L^9) estimate for arbitrary coefficients.
- He also presents sharp eighth-moment bounds in the high-amplitude regime, with refinements involving both ell^2 and ell-infinity coefficient norms.
- The method combines high-low stopping-time analysis, the circle method's major/minor arc decomposition, a three-dimensional lift of minor-arc square functions, cone decoupling, and a second high-frequency dominance argument for a mixed norm.

Official event source:
https://www.math.princeton.edu/events/cubic-weyl-sums-fourier-analysis-and-circle-method-2026-11-09t200000

**Potential relevance.** If the arbitrary-coefficient theorem is for the one-dimensional sum
\[
F(\alpha)=\sum_{k\le M}a_ke(\alpha k^3),\qquad |a_k|\le1,
\]
then setting \(a_k=u_k1_A(k)\) transfers it immediately to every sparse root set A in B05. Its high-amplitude eighth-moment refinement could directly replace the unresolved high-level conductor-cover step.

**Current limitation.** The event abstract does not state the theorem's precise domain, normalization, amplitude threshold, or coefficient-norm exponents, and labels the work as "in preparation". No full public manuscript or slides were located in this audit. Therefore no theorem is imported into B05 and no exponent is inferred from the abstract.

The two-dimensional interpretation is reinforced by Maldague's April 16, 2026 Stanford lecture, whose abstract explicitly defines the variable-coefficient sum
\[
\sum_{N\le k\le2N}b_ke(x_1k+x_2k^3),\qquad (x_1,x_2)\in[0,1]^2,
\]
and identifies it as a 2D cubic Weyl sum. This is the same two-parameter model as S(t,beta), after swapping coordinates. Source:
https://mrc.stanford.edu/events/cubic-weyl-sums-2-d-fourier-restriction-perspective

The speaker's linked arXiv author search currently lists 22 papers and no new cubic-Weyl manuscript matching the November 9 work-in-preparation. This is a search-status observation, not evidence that no private or forthcoming draft exists:
https://arxiv.org/search/math?query=Maldague%2C+D&searchtype=author

## 2. Published companion input: Jeong–Oh, arXiv:2611.26581

Sangwon Jeong and Changkeun Oh, "Amplitude dependent wave envelope type estimates for moment curves and applications", submitted November 19, 2026:
https://arxiv.org/abs/2611.26581
PDF: https://arxiv.org/pdf/2611.26581

The paper proves amplitude-dependent wave-envelope estimates for moment curves in arbitrary dimensions. Its Theorem 1.7 gives a high-amplitude wave-envelope estimate for the moment curve; in dimension three the critical exponent in that theorem is p_3=3(3+1)/2+1=7. The estimate is a structured sum over cap scales, caps, and spatial averaging boxes, with local square-function terms. It is not a plain one-dimensional eighth-moment estimate.

The paper's introduction also records the published Maldague–Oh short-interval estimate for the 3D cubic moment curve. For every 0<=sigma<3, p>=2, |a_k|<=1, and interval H of length M^(-sigma),
\[
\int_{[0,1]^2\times H}
\left|\sum_{k=1}^{M}a_ke(kx_1+k^2x_2+k^3x_3)\right|^p
\,dx_1dx_2dx_3
\ll_\epsilon M^\epsilon
\left(M^{p/2-\sigma}+M^{1+\sigma(p-7)/3}+M^{p-6}\right).
\]
For p=8 this becomes
\[
\ll_\epsilon M^\epsilon(M^{4-\sigma}+M^{1+\sigma/3}+M^2).
\]
The paper cites this as Maldague–Oh, JFA 291 (2026), article 111580, DOI 10.1016/j.jfa.2026.111580.

This applies to sparse A by taking a_k=u_k1_A(k), but it integrates over the full (x_1,x_2) torus and a short x_3 interval. Our target is the one-dimensional slice x_1=x_2=0. An average over x_1,x_2 does not bound that slice, and no valid slice-transfer argument is currently available. The theorem also assumes sigma<3; it does not include the endpoint sigma=3 or shorter x_3 intervals.

## 3. Why the naive slice thickening does not close the gap

Let
\[
G(x_1,x_2,\alpha)=\sum_{k\in A}u_ke(kx_1+k^2x_2+k^3\alpha).
\]
If |F(alpha_0)|>=V, the derivative bounds
\[
|\partial_{x_1}G|\le nM,\qquad
|\partial_{x_2}G|\le nM^2
\]
show that |G| remains >=V/2 only in a rectangle of area on the order of
\[
\frac{V^2}{n^2M^3}
\]
around (x_1,x_2)=(0,0). The published estimate controls the integral over the entire [0,1]^2 cross-section, not the mass in this tiny rectangle. Multiplying by the reciprocal area loses \(n^2M^3/V^2\), which is much too large at M~n². A further x_3 thickening costs another factor comparable to M^3 n/V. Thus a direct point-to-volume argument is not an acceptable transfer.

The same issue occurs if one writes F(alpha) as a Fourier functional of G in (x_1,x_2):
\[
F(\alpha)=\int_{[0,1]^2}G(x_1,x_2,\alpha)K_A(x_1,x_2)\,dx_1dx_2,
\quad
K_A=\sum_{k\in A}e(-kx_1-k^2x_2).
\]
Here \(\|K_A\|_2=\sqrt n\), so the elementary bound \(\|K_A\|_{8/7}\le\sqrt n\) loses a factor \(n^4\) after taking the eighth power. The resulting estimate is far too weak. The current published 3D estimate does not remove that loss.

## 4. Exact import gate for future work

Before using the Princeton work-in-preparation, obtain and verify:
1. The exact definition of the one-dimensional or multidimensional cubic Weyl sum.
2. The full ell-infinity to L^9 exponent and any ell^2-refined version.
3. The high-amplitude eighth-moment inequality, including its threshold V and all coefficient norms.
4. Whether the estimate is uniform for arbitrary coefficient support (in particular zeros) and for a fixed integral cubic P after affine changes.
5. Whether its major-arc and minor-arc decomposition retains translated centers and arbitrary complex phases required by B05.

For a theorem directly on F_A, the B05 target is to sum its high-amplitude eighth bounds over dyadic V and show
\[
\sum_V \int_{\{|F_A|\asymp V\}}|F_A|^8
\ll M^\epsilon n^5
\]
at M~n², or to extract a cover profile satisfying the aggregate repeat criterion in the repeat-budget checkpoint.

## 5. Decision

- **Import now:** none. The published 3D theorem and wave-envelope estimate are genuine external inputs but do not directly control the required one-dimensional slice.
- **Priority lead:** the November 9 Maldague arbitrary-coefficient high-amplitude eighth-moment result. It is potentially a direct solution of B05's remaining high-level bottleneck, but the public abstract is insufficient for a proof.
- **Do not conflate:** the published Jeong–Oh/Maldague–Oh 3D moment-curve estimates with the separate in-preparation one-dimensional cubic Weyl result.
