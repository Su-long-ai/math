# One more real moment digit turns the native voltage into a cubic convolution

**Proved:** a cubic convolution with complete square-root spectrum on one more synchronized moment digit; at \(r\equiv1\bmod3\), a true small-prime centered lower on the same positive weights, conditional only on the nonsynchronous mass of that tagged source. No lower on an old \(p\)- or \(q\)-character and no unrestricted scalar-eighth bound is claimed.

## 1. Extra tagging, not an extra unearned projector

Keep the original \(p,q,t,J\) choices from [the true third-jet setup](support-literal-voltage-barycentric-third-jet.md). At a new prime \(r>3\), put \(R=r^m\). Preserve the same four root residues modulo \(R\), but tag their signed first and second moments modulo \(r^{2m+1}\), rather than only modulo \(R^2\). The fixed exact cubic level and a unit leading coefficient then give equality of the signed third moment modulo \(r^{2m+1}\) too. The additional digit in each moment costs at most \(r^2\) by Jensen; including the three free root residues and the earlier two sets of high digits the total number of new bins at a fixed true \((p,q,t,J)\) is at most \(3R^5r^2\). This is a refinement of the original positive same-carry clique, not an assumption that an arbitrary pre-deleted pair set remains a clique. For \(m=1\) this is the \(3r^7\) refinement.

Choose a true base vertex \(X_0\), and the common barycentric direction \(k\) as the **exact rational** inverse Vandermonde vector \(\varepsilon_i/\prod_{j\ne i}(X_{0,i}-X_{0,j})\), so the \(3\times4\) first derivative matrix of \(\mathbf F=(F_1,F_2,F_3)\) at \(X_0\) annihilates \(k\) exactly. Its denominators are units. Write \(X_i=X_0+R s_i k+R^2v_i\) in the \(r\)-adic integers. In the formulas modulo \(r\) one may choose the exact \(s_i=(X_{i,1}-X_{0,1})/(Rk_1)\), so \(v_{i,1}=0\), or choose any consistent lift of the \(s_i\bmod R\) that gives the stated expression. At the new matching moment digit, Taylor gives
\[
 D\mathbf F_{X_0}v_i+\tfrac12D^2\mathbf F_{X_0}(k,k)s_i^2=0\bmod r .
\]
Hence there is one vector \(W\) with \(D\mathbf F_{X_0}W=-\frac12D^2\mathbf F_{X_0}(k,k)\bmod r\), and
\[
 v_i=W s_i^2+\rho_i k\bmod r.                              \tag{1}
\]
The rank is three by the actual distinct root residues, so (1) is valid on the entire tag and uses no independent point or direction.

## 2. The exact third digit

Use \(G,{\cal T},a,\tau,\Psi,\Phi_i\) from the preceding voltage note, and put \(B=DG_{X_0}W+\frac12D^2G_{X_0}(k,k)\). The degree-zero homogeneity identities for \({\cal T}\) give
\[
 \tau(k)=0,\quad \Psi(k,k)=0,\quad \Psi(W,k)=-\tau(W).
\]
Consequently \(b_i=B s_i^2+a\rho_i\); inserting (1) into the true edge formula (2) of that note makes all \(\rho_j-\rho_i\) terms cancel. With
\[
 C=B\,\tau(W)+\tfrac12 a\,\Psi(W,W),
\]
one gets the real voltage expansion, when \(s_i-s_j\) is a unit,
\[
 H_{ij}=\Phi_i-\Phi_j-R^3C(s_j-s_i)(s_i+s_j)^2
                       \pmod{R^3r}.                         \tag{2}
\]
Here changing \(W\) by a multiple of \(k\) leaves the stated \(C\) unchanged by the same cancellation. The elementary expansion
\[
 (s_j-s_i)(s_i+s_j)^2=\tfrac13(s_i-s_j)^3+\tfrac43(s_j^3-s_i^3)
\]
shows that after one more **vertex-only** gauge change \(\widetilde\Phi_i=\Phi_i+\frac43R^3 C s_i^3\), the actual edge digit is
\[
 Z_{ij}=(H_{ij}-\widetilde\Phi_i+\widetilde\Phi_j)/R^3
           =-C(s_i-s_j)^3/3\bmod r.                         \tag{3}
\]
A fixed \(r\)-integral lift of \(C\) suffices. One can choose the gauge itself as a rational vertex function of \(X_i\) and fixed true anchor \(X_0\), without a phase depending on both ends: indeed \(R^2v_i=X_i-X_0-Rs_i k\) and \(\tau(k)=0\), while \(R^3s_i^3=(X_{i,1}-X_{0,1})^3/k_1^3\) for the exact choice above.

The coefficient \(C\) is not a generically zero polynomial fraction. On the pure cubic at \(r=13,\ X_0=(1,2,4,7)\), the ordered values \(k=(5,4,8,1)\), \(W=(10,5,2,0)\) give \(C=9\bmod13\). There are no zero denominators at this point. In generic source coordinates, express \(W\) by fixing one coordinate to zero and solving the invertible Vandermonde minor over \(\mathbf Q\). The leading homogeneous terms under common root scaling are those for the cubic leading term: \(k,W\) are homogeneous of degrees \(-3,-7\), and the terms of \(C\) involving the cubic part of \(G\) have degree \(-9\), with lower terms from the quadratic and linear parts. Thus the cleared numerator is nonzero for each fixed \(P\) and can be included in the finite unit-exception menu of the first-jet note. Its exact-zero quadruples cost \(n^{3+o(1)}\) before partners, and its nonzero integer values each permit only subpower many bad \(r\)'s. This does not price a separately chosen coefficient depending freely on each edge: the coefficient is the specified rational function of one true residue anchor.

## 3. Spectral upper and centered lower are both in the small-prime digit

Fix a nonzero \(\xi\bmod r\) and assume \(C\ne0\bmod r\). On all pairs with distinct \(s_i,s_j\bmod r\) in the tag, (3) gives a complete cubic convolution (up to diagonal unitaries). Its \(r\times r\) complete matrix has Fourier eigenvalues
\[
 \sum_{\ell\bmod r}e_r(-\xi C\ell^3/3+a\ell),\qquad a\bmod r.
\]
Each has magnitude at most \(2\sqrt r\) by [Weil's complete polynomial exponential-sum bound](https://pmc.ncbi.nlm.nih.gov/articles/PMC1079093/) (degree three, nonzero leading coefficient, \(r>3\)). Removing the equal-parameter diagonal costs at most one in operator norm. For the physical kernel with square-root atom weights \(\sqrt{b_i b_j}\), compress by the true parameter classes: the map \(B_{s,i}=\sqrt{b_i}\,1_{\{s_i=s\}}\) has \(\|B\|^2=\max_s\sum_{i:s_i=s}b_i\). Thus the genuine weighted convolution operator norm is at most
\[
 (2\sqrt r+1)\max_{s\bmod r}\sum_{i:s_i=s}b_i.                \tag{4}
\]
This is an estimate for the whole block or for restrictions on the two vertex sets; arbitrary edge deletions need independent pricing and are not assumed to preserve this norm.

A separate, positive implication does survive any further physical edge deletions. Take \(r\equiv1\bmod3\) and let \(L\) be the actual original positive weight of the **nonsynchronous** comparisons retained in this block. Let \(B_z\) be that positive weight at the nonzero digit \(z=Z_{ij}\) of (3), with \(B_0=0\). Equation (3) confines \(B\) to a single nonzero cubic coset, cardinality \((r-1)/3\), so the centered additive Plancherel mass obeys
\[
 \frac1r\sum_{\xi\ne0}\left|\sum_z B_z e_r(\xi z)\right|^2
   =\sum_zB_z^2-\frac{L^2}{r}
   \ge\left(\frac{3}{r-1}-\frac1r\right)L^2
   \ge \frac{2L^2}{r}.                                      \tag{5}
\]
Equivalently the nonprincipal cubic multiplicative character of \(Z_{ij}/(-C/3)\) equals one there. This is a true nonprincipal lower for the **new** geometric voltage digit, unlike the original coherent same-carry sum over all labels; the three elementary moment congruences are its actual source. For the comparison across a complete uniform parameter block, (4) permits squared scalars of order \(L^2/r\), so (5) by itself does not furnish a contradiction or remove the overall loss of co-binning. No claim is made that \(L\) must be large after the extra digit sorting; comparisons whose parameters agree modulo \(r\) are outside this conclusion. Nor has either original independent root-scale \(p\) or \(q\) Fourier frequency been identified with \(\xi\).

[Exact regression](../experiments/check_support_native_voltage_barycentric_cubic_convolution.js) constructs an actual fixed integer cubic and twelve private true endpoints on one fixed \((p,q,t,J)\) tag with \(p=101,q=107,r=13\), all three signed moments matched modulo \(13^3\), and true nonzero third-order curl digit 1. The chart conditions at both original primes are tested. It also checks the complete finite additive spectral estimate over seven primes \(r\equiv1\bmod3\); this finite sweep is not the proof of Weil's bound.

**Next interface:** either price or physically supply nonsynchronous mass at one of the controlled depths, and transfer the already-centered signal (5) to an existing original-prime off-diagonal estimate on the **same** weights. A separate upper confined to the small cubic digit, or a claim of a free original-prime character/voltage, cannot finish that step.
