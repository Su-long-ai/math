# The literal four-root resultant has a sharp-scale additive spectrum at the original prime

**Proved without a common raw score, without freezing either ordinary increment, and without replacing the resultant by the corrected discriminant.** The complete matrix of the genuine phase \(\psi(\zeta(x-a)(x-b)(u-a)(u-b))\), on the two-dimensional binary pair coordinates and for every nonzero frequency, has operator norm at most \(3p\). This includes the complete range of the actual old first prime. Every original fixed-\((p,t)\) Cartesian cell with more than \(p^{1+\eta}\) comparable true vertices therefore has raw-resultant additive cancellation, including the *literal* four-corner resultant curl in its fourth Schatten moment. It does not give a prescribed multiplicative phase of the resultant or the missing old signed lower.

## 1. Complete diagonalization

Let \(p>3,\ \psi(z)=\exp(2\pi i z/p)\), and take \(\zeta\ne0\) in \(\mathbf F_p\). Use unrestricted coordinates \((s,v),(t,w)\in\mathbf F_p^2\); for a true pair, \(s=(x+u)/2,\ v=((x-u)/2)^2\), with the analogous definitions for \(a,b\). Write \(d=s-t\). Direct multiplication gives the **uncorrected** resultant itself:
\[
 R=(x-a)(x-b)(u-a)(u-b)
   =d^4-2d^2(v+w)+(v-w)^2 .
\]
Extending to all \(v,w\), including nonsquares and zero, is convenient; restricting the complete matrix to any actual source and target coordinates is a Hilbert-space compression.

The centre is translation-invariant. In a single additive centre frequency \(\xi\) the remaining kernel on gap squares is
\[
 L_\xi(v,w)=\sum_d \psi(\zeta(d^4-2d^2(v+w)+(v-w)^2)+\xi d).
\]
Use normalized Fourier transforms in the gap coordinate. For input character \(\psi(\eta w)\), completing the square in \(w\) gives the output frequency \(\nu=\eta-4\zeta d^2\), with coefficient
\[
 G_\zeta\,\psi\!\left(-{\eta\nu\over4\zeta}+\xi d\right),\qquad
 G_\zeta=\sum_w\psi(\zeta w^2),\quad |G_\zeta|=\sqrt p .
\]
In particular the whole \((\nu,\eta)\) entry is the sum over **all** such \(d\), not one arbitrarily chosen square root. The bilinear chirp separates exactly as
\[
 -{\eta\nu\over4\zeta}=-{\eta^2+\nu^2\over8\zeta}
                          +{(\eta-\nu)^2\over8\zeta}.
\]
The first term is a product of row and column unitary factors. The second term is \(2\zeta d^4\), so after removal of the gauges the matrix is a convolution in \(\eta-\nu\). Its scalar multipliers, up to the Gauss factor, are
\[
 \sum_{d\in\mathbf F_p}\psi(2\zeta d^4+\lambda d^2+\xi d),\qquad
 \lambda\in\mathbf F_p.
\]
The usual complete additive Weil bound for a polynomial of degree four (degree less than \(p\), leading coefficient nonzero) gives at most \(3\sqrt p\), uniformly even when \(\lambda=\xi=0\). Consequently
\[
 \boxed{\quad \|(\psi(\zeta R))_{(s,v),(t,w)}\|_{\ell^2\to\ell^2}\le 3p.\quad}       \tag{1}
\]
In fact the proof gives the exact singular values blockwise as the moduli of these sums times \(\sqrt p\). A second check: write the \(w,v\) kernel after stripping their quadratic chirps as a sum of \(D_{d^2}\mathcal F D_{d^2}\), where \(\mathcal F(v,w)=\psi(-2\zeta vw)\) and \(D_h(v)=\psi(-2\zeta hv)\). Then \(D_h\mathcal F D_h=D_hP_h\mathcal F\) where \(P_h f(v)=f(v+h)\), and \(D_hP_h=\psi(\zeta h^2)C^{-1}P_h C\), \(C(v)=\psi(-\zeta v^2)\). Thus the remaining linear combination of commuting translates has exactly the same quartic multipliers, while \(\|\mathcal F\|=\sqrt p\).

## 2. The actual old weights and the raw A02 observable

At fixed original large \(p\) and exact \(t\), use the genuinely \(p\)-injective input dictionary and the nonzero complementary exact score chart. A residue \((s,v)\) determines the unordered physical pair modulo \(p\), hence up to order over the original integers by that dictionary. Fixing the row then fixes the complementary exact binary score; its divisor bound costs \(D=n^{o(1)}\). As in the [corrected-moment folding proof](support-original-first-prime-corrected-discriminant-planar-convolution.md), define \(B_S=\max_m\sum_{i:m_i=m}b_i,\ W_S=\sum_i b_i\), and \(B_T,W_T\) on the other bank, where \(m=(s,v)\). Here \(B_S\le O(D\max_i b_i)\) and similarly for \(T\); no requirement that the tested pair scores agree modulo \(p\). With the actual old positive pads, the folded matrix \(A_{ij}=\sqrt{b_i b_j}\psi(\zeta R_{ij})\) obeys
\[
 \|A\|_{\rm op}\le3p\sqrt{B_SB_T},\qquad
 \|A\|_{S_4}^4\le9p^2 B_S B_T W_S W_T.                                  \tag{2}
\]
Use the new genuine \(s,v\) as the coordinate on each real binary side. The positive fourth trace is exactly the old vertex-weighted sum of \(\psi(\zeta(R_{00}-R_{01}-R_{10}+R_{11}))\) on the resulting Cartesian rectangles. No relabeling of \(R\) as \(K+hL/3\), no bound on \(hL\), and no freeze of the original increments is required: (1) is precisely for the naked \(R\). If a previous checkpoint uses the opposite rectangle orientation, this just conjugates the character. Repeated indices are included in this trace. Ordinary bounded-degree physical row/column conflicts can be subtracted in operator norm by their actual weighted maximum degree as before; an arbitrary later edge assignment cannot.

A further direct consequence for source-dependent *actual resultant* menus \(\mathcal S_i\), \(|\mathcal S_i|\le L\), is that **any** subsequently chosen phases or edge selectors supported on \(R_{ij}\bmod p\in\mathcal S_i\), with magnitudes bounded by \(\sqrt{b_i b_j}\), have operator norm at most
\[
 \sqrt{L\big(W_S W_T/p+9p^2 B_SB_T\big)} .                               \tag{3}
\]
Test on a vector and replace it by its entrywise modulus. For each source apply Cauchy in the at most \(L\) values, then additive Parseval in the true value \(R\): frequency zero costs \(W_SW_T/p\), all other frequencies use (2) before averaging. This is the raw analogue of the [corrected value-menu mechanism](support-original-first-prime-corrected-discriminant-planar-convolution.md). It only gives a power saving in the indicated menu range; it does not manufacture a short menu. On a dyadic thick population, \(N\gg p^{1+\eta}\), (2) is a fixed-power improvement over the corresponding unrestricted unsigned rectangle scale.

The A02/B09 integrator can use (2) where its existing Cartesian rectangle actually reads this single common nonprincipal additive frequency of the *same* four resultants. It is an upper; it is not evidence that an old lower for a different \(H,Q\), a multiplicative Jacobi word, a cell chosen after seeing the four entries, or a priori only the zero Fourier component lives on this character. The [true-gauge obstruction](support-corrected-moment-literal-q-gauge-obstruction.md) is not contradicted. The arbitrary-set scalar eighth moment remains open.

[Immutable-input regression](../experiments/check_support_raw_resultant_quartic_spectral_normal_form.js) verifies 24,768 double Fourier identities by equality in the cyclotomic group ring quotient; 8,256 complete quartic frequencies; 129,749 actual ordered four-root residue configurations; and 6,250 weighted four-corner comparisons from an original \(p=101,\ t=1999800\) root- and signed-score-injective true deck, on the two physical shores separately. These check normalization and orientation, not the asymptotic theorem.
