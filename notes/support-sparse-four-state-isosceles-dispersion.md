# A01: sparse genuine four-state blocks from finite-field isosceles incidence

This is a weighted upper on the original signed input, complementary to the [dense Cartesian majorant](support-dense-high-ratio-product-differences.md). It treats a dyadic **state** block, not a pair-potential Cartesian completion. It does not close the whole four-state operator.

Use the [signed four-state notation and physical output](support-signed-four-state-alternate-occupancy.md) at a good prime \(p=n^{2-o(1)}\), with injective actual root residues. Restrict the actual states to one dyadic block: \(d_C\asymp D\), \(N_g\asymp G\), and between \(s\) and \(2s\) retained true ordered states on each occupied \(C\). Put \(\rho=s/D^2\) (harmless absolute constants in this notation). Keep every original coefficient, including any signed modulation or deletion \(|\zeta_e|\le1\). Then the **genuine squared output norm** is
\[
 \sum_{\tau,c\ne0}|N^\times_{\tau,c}|^2
 \ll \frac{s^{1/3}}{n^2 G}+O(p^{-1})
 =\frac{\rho^{1/3}D^{2/3}}{n^2G}+O(p^{-1}).
\]
This targets sparse high-ratio sections: sparsity reduces, rather than increases, its cost. It pays this block as soon as \(s\le G^3 n^{o(1)}\), even if \(D/G\) is a power of \(n\). It is valid with any further true restrictions such as exact nonzero scalar level or a fixed exact level palette, provided the state count refers to the surviving original records.

## The direct pinned-distance estimate on genuine code supports

Let \(Z_C\subset\mathbb F_p^2\) be the support of \((\Phi(U),\Phi(V))\) for the retained states. Each code lifts to at most 36 actual ordered states by the simultaneous binary cubic score and quadratic potential fibre, so \(|Z_C|\asymp s\). Write the split distance of two points \(z,z'\) as \(Q(z-z')\) for \(Q(a,b)=ab\). Over \(\overline{\mathbb F}_p\), the invertible linear map
\[
 (a,b)\longmapsto ((a+b)/2,\ (a-b)/(2i)),\qquad i^2=-1
\]
converts it into the ordinary sum-of-squares form. This uses the characteristic-\(p\) theorem over an arbitrary field, not an anisotropic \(\mathbb F_p\) statement falsely applied to a split form.

[Murphy–Petridis–Pham–Rudnev–Stevens, Theorem 11](https://arxiv.org/pdf/2003.00510#page=13) bounds nondegenerate isosceles triples of a set \(Z\) over a field of characteristic \(p\) by \(O(|Z|^{7/3})\) when \(|Z|\le p^{4/3}\). In the application \(Z=Z_C\cup Z_{C'}\), after that linear map, has size \(O(s)\le O(n^2)\ll p^{4/3}\); the condition is unaffected by the extension field. In the count with \(Q(z-z')=Q(z-z'')\ne0\), excluded triangles whose base has zero norm contribute \(O(|Z|^2)\): for each \(z,z'\), \(z''\) belongs to the fixed nonzero circle about \(z\) and one of the two isotropic lines through \(z'\), each giving at most one intersection. Equal endpoints are also harmless in this bound.

Thus, for \(r_{C,C'}(c)=\#\{(z,z')\in Z_C\times Z_{C'}:Q(z-z')=c\}\), Cauchy–Schwarz over the first true code gives
\[
 \sum_{c\ne0} r_{C,C'}(c)^2
 \le |Z_C|\sum_{z\in Z_C}\#\{z',z''\in Z_{C'}:
       Q(z-z')=Q(z-z'')\ne0\}\ll s^{10/3}.
\]
This uses no signed or Cartesian independence assumption; it estimates a pair of actual physical slices after the signed kernel has been defined.

Put \(m_C=(\#\text{ true retained states on }C)/(n^2G)\). Because the true normalizing row size is comparable to \(G\), \(\sum_Cm_C\ll1\) and \(m_C\asymp s/(n^2G)\). With all complex weight magnitudes still bounded by their original reciprocals, the \(\ell_c^2\) norm of the contribution of \(C,C'\) is \(O(m_Cm_{C'}s^{-1/3})\). This absorbs the per-code multiplicity 36 and follows by pointwise absolute upper and the preceding \(\ell^2\) estimate. Minkowski on \(C'-C=\tau\), then Young in \(\tau\), shows that the raw squared norm is
\[
  \ll s^{-2/3}\|m*\tilde m\|_2^2
  \le s^{-2/3}\|m\|_{4/3}^4
  \le s^{-2/3}\|m\|_1^3\|m\|_\infty
  \ll s^{1/3}/(n^2G).
\]
The exact projected difference is the same already-proved \(O(p^{-1})\) in squared norm from the physical-axis averages. In particular there is no deletion of a frequency coordinate before taking the genuine four-state autocorrelation. A simultaneous physical exclusion \(\tau=0\) can be made after the estimate.

For a true exact level palette containing \(K_p\) admissible levels divisible by this \(p\), each actual \(U\) on \(C\) allows at most \(M^\epsilon K_p\) opposite \(V\)'s by the integer binary sum divisor bound on the positive monotone tail, so \(s\ll M^\epsilon D K_p\). The sparse bound is at most \(n^{-2}M^\epsilon(DK_p)^{1/3}/G\) there. This only suffices in its stated numerical regime, and does not assume arbitrary genuine supplies are regular across dyadic blocks.

## A self-to-mixed criterion with the exact dual rank subtraction retained

Write \(W_C(z)=|f(C,z)|\), \(\mu(z)=\sum_C W_C(z)\), and \(R_\tau=\sum_{C,z}W_C(z)W_{C-\tau}(z)\). For a single dyadic block the rank term subtracted in A01 (18) is at most \((p+1)\sum_\tau R_\tau^2\). To see this, enlarge the dual sum inside each rank term to the nonnegative sum over all \((r,s)\), then apply Parseval in \((r,s)\) followed by Parseval in \(\gamma\). More explicitly the full-axis squared sum is \(p^5\sum_\tau|\sum_{C,z} f(C,z)\overline{f(C-\tau,z)}|^2\). Therefore the magnitude upper follows without a positivity assumption on \(f\). Given one actual state and \(\tau\), at most 36 actual target states have the same two potentials at the prescribed other \(C\), so \(R_\tau\ll(n^2G)^{-1}\), while \(\sum_\tau R_\tau=\|\mu\|_2^2\ll s^{-1}\). The latter uses that there are \(O(n^2G/s)\) occupied \(C\), each contributing at most \(36/(n^2G)\) to a fixed \(z\). Hence the rank term is \(\ll p/(n^2Gs)\).

If a block both pays the centered self estimate and satisfies \(p/(n^2Gs)\ll n^{-2+o(1)}\), it also pays the **unsubtracted** diagonal multiplicative-class norm in (18). Two such blocks pay their mixed projected output by Cauchy–Schwarz, first within each frequency class \((\gamma,rs)\), then over classes; deleting the negative rank term is safe only after making this check. This is one sufficient interface for mixed sparse blocks, not an automatic conclusion from a small centered self norm.

## Why a bound using only one true cubic potential set cannot bypass the sharp product-energy problem

There is a separate reduction in the other direction. Let \(p\equiv2\bmod3\), \(P=x^3\), and \(X\subset\mathbb F_p\), \(|X|\le \sqrt p\). Translate \(X\) so \(0\notin X\), which does not change its product-of-differences energy. For each \(\phi\in X\), the conic \(3(x^2+y^2)=\phi\) has \(p-1\) or \(p+1\) points. Excluding \(xy=0\) and \(x^3+y^3=0\) removes only \(O(1)\) points: the latter is \(y=-x\) as cubing is a permutation. At a fixed remaining score \(C=x^3+y^3\ne0\) there are at most six lifts. Thus each \(\phi\) is admissible on at least \(cp\) nonzero \(C\)'s for an absolute \(c>0\). Greedily choose a \(C\) admitting a constant fraction of the remaining \(X\), and repeat, producing \(O(\log p)\) parts. A part is contained in a genuine \(X_C\) by choosing actual roots \(1,\ldots,p-1\) realizing one pair for each potential. To put the input at critical height, pad each chosen root set to \(\lfloor 2\sqrt p\rfloor+O(1)\) distinct roots if needed; containment persists and \(d_C\ll\sqrt p\). Root sets need not be the same for different parts.

If every individual such genuine \(X_C\) had \(D^\times(X_C)\le p^{3+o(1)}\), then **all** \(X\subset\mathbb F_p\) of size at most \(\sqrt p\) would have \(D^\times(X)\le p^{3+o(1)}\) at these primes. Indeed for a term coloured by the eight parts, take Cauchy–Schwarz at each common nonzero product and then [Murphy–Petridis, Lemma 14](https://arxiv.org/pdf/1705.06581) on each four-colour norm. Its bound is the geometric mean of the eight monochromatic energies, and the number of terms is polylogarithmic. Zero-product terms if included already cost \(O(|X|^6)\). This is a reduction at square-root scale, neither a counterexample to that general estimate nor an obstruction to exploiting a single common \(A\), old weights and exact lifts across different \(C\). It explains why merely recognizing the arithmetic source of one unrestricted \(X_C\) adds no leverage at the sharp general endpoint.

The unrestricted signed high/high output and main theorem remain open.
