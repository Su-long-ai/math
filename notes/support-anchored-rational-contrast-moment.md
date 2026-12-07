# Polynomial and rational anchored contrasts via a true two-tag moment

**Unrestricted scalar theorem OPEN.** This extends the [actual affine plane moment](https://github.com/Su-long-ai/math/blob/6d0c765fe685b6e3675e3262051502d94148b4cd/notes/support-anchored-true-matching-second-moment.md) beyond linear directions. In particular diagonal quadrics with arbitrary linear terms, including smooth positive-genus degree-six sections on the nonpure rank-one cubic surface, are payable when their *contrast* is in an early short menu; its realized level may be chosen after the exact four-root score. There is no supplied early menu for arbitrary mixed quadrics, and no claim about a previously conditioned signed phase.

Let \(f(z)=z^3+\kappa z\), \(\kappa\) fixed, and let \(A_i\) be the relevant signed copies of the original \(A\subset[1,M]\), \(|A|=n\). On the three unexposed actual roots put \(K=\sum_i f(z_i)\). For a rational contrast \(\Gamma(\mathbf z)\) on its actual finite-value chart, write \(N_{K,h}(\Gamma)\) for the number of true triples at \((K,\Gamma)=(K,h)\), where \(h\) is an exact rational number. Throughout \(L=M^{o(1)}\), uniform for fixed degree and polynomial-height margins. The following two types have the bound
\[
                        \sum_{K,h} N_{K,h}(\Gamma)^2\ll L n^3.     \tag{1}
\]
* Separable: \(\Gamma=g_1(z_1)+g_2(z_2)+g_3(z_3)\), with each \(g_i\) a rational function of fixed bounded degree and polynomial coefficient height, not all of the form \(g_i=a f+b_i\) for the *same* \(a\). For polynomials of fixed bounded degree there is no coefficient-height restriction.
* One two-coordinate block plus an affine score: \(\Gamma=\Phi(z_1,z_2)+a f(z_3)+b\), with \(\Phi\) rational of fixed bounded degree (no coefficient-height condition here), provided \(\Phi-a(f(z_1)+f(z_2))\) is nonconstant. Any zeros of original denominators are excluded from the contrast-level conditions.

## 1. The one-variable weighted input, including uniform height

For any rational function \(g\) of bounded degree with polynomial-height coefficients, \(g\notin\mathbb Q f+\mathbb Q\), the true weighted sixth moment of the pair \((f,g)\) on \(A_i\) is \(\ll L n^3\). More precisely, count collisions of three actual pairs of evaluations, with equality of both exact sums. As usual one may introduce an integer \(D_*\ne0\) clearing all of the finitely many attained values of \(g\) for a torus-integral representation. There is **no height estimate on this common denominator**: never apply a coefficient-dependent theorem to \(D_*g\). Count its exact collisions using the small denominators of the original rational \(g\) individually.

Here is the uniformization of the primary estimate. In [Wooley, *Nested efficient congruencing and relatives of Vinogradov's mean value theorem*, Theorem 11.1 and its use in §12](https://arxiv.org/pdf/1708.01220#page=42), use \(k=2,s=3\) and the rational functions \((f,g)\). Their Wronskian \(f'g''-g'f''\) is nonzero: identically zero would make \(g'/f'\) constant. Remove the finitely many actual zeros of the Wronskian and use \((u+v)^6\ll u^6+v^6\) for the corresponding exact moment loss; poles were excluded from the outset. For each true collision of the remaining six variables, the product of the nonzero Wronskian numerators and all relevant integer denominator factors is a nonzero integer of polynomial height. Thus some prime
\[
                    (\log M)^2<p\le3(\log M)^2
\]
misses it, by the prime number theorem, uniformly in the polynomial-height coefficient envelope. Taking the union over these \(O((\log M)^2)\) primes costs only a subpower. At a chosen \(p\) every actual variable left passes the nonvanishing conditions (11.2), the exact rational score equalities imply their congruence analogues, and orthogonality bounds the exact moment by the nonnegative congruence count of Theorem 11.1. Take \(B=\lceil 2\log(2M+1)/\log p\rceil\). Then \(p^{B/2}\ge2M+1\), \(B\to\infty\), and the bound on the congruence moment is \(O(p^{B\epsilon}n^3)\) for each \(\epsilon>0\). This use of (11.3) is uniform in the actual sizes of the Taylor coefficients: §11 works after reducing denominators prime to \(p\), inverting the Wronskian matrix on the good residues, and applying Corollary 3.2 to the resulting \(p^c\)-spaced polynomials. The coefficient dependence in the introductory exact-value theorem's default statement is not being used as a uniform bound. The only added exact-value check in §12 is the nonzero product just bounded. This proves the required subpower estimate.

For an arbitrary **polynomial** \(g\) of bounded degree \(d_1\), even of extremely large coefficients, there is a polynomial-height \(g_0\notin\mathbb Q f+\mathbb Q\) whose moment dominates that of \(g\). Indeed, let \(\mathcal V\) be the span over \(\mathbb Q\) of the integral vectors
\[
             \left(\sum_{i=1}^3 (z_i^j-z_i'^j)\right)_{j=1}^{D},
             \quad D=\max(3,d_1),
\]
arising from actual collisions of \(f,g\) on the designated physical slot. The entries have polynomial height. The annihilator of this span contains the coefficient vector of \(g\) (modulo the irrelevant constant), not on the line of \(f\). Its integer kernel has a basis of polynomial height from a maximal independent subset and bounded minors. Some basis vector is not on the line of \(f\); its polynomial \(g_0\) suffices, because every collision of \(f,g\) is also one of \(f,g_0\). One does not assert equality of the attained labels or use this substitution in any signed word.

## 2. The exact two-tag bound

In the separable case with each \(g_i\notin\mathbb Q f+\mathbb Q\), apply Parseval to the two exact sums, with an arbitrary common clearing factor for the attained \(g_i\)-values, and Hölder to the three factors
\[
             \left|\sum_{z\in A_i}e(\alpha f(z)+\beta D_* g_i(z))\right|^2.
\]
The three sixth moments just proved give (1), for the actual chosen signed slots. No artificial weighted independence of \(K\) and a contrast value is assumed.

If any \(g_i=a f+b_i\), this is the second scope, with the other two functions combined in a single pair block. Write
\[
                \Lambda(z_1,z_2)=\Phi(z_1,z_2)-a(f(z_1)+f(z_2)).
\]
Since \(h=\Lambda+aK+b\), replacing \(h\) by \(\lambda=\Lambda\) is a bijective reindexing at a fixed **true** \(K\). Let \(r_\lambda\) count physical pairs at \(\lambda\), and \(r_{\lambda,u}\) count those with the additional actual binary cubic score \(u=f(z_1)+f(z_2)\). Nonconstancy of \(\Lambda\) means every level equation \(\Lambda=\lambda\) is a genuine nonzero plane polynomial after clearing its denominator. Slice by one actual coordinate and pay any vertical components separately, so \(r_\lambda\ll_D n\), with no coefficient-height restriction. Thus \(\sum_\lambda r_\lambda^2\ll_D n^3\). Also, without assuming distinct pair scores anywhere at fixed \(\lambda\),
\[
                  \sum_{\lambda,u} r_{\lambda,u}^2
                       \le\sum_u r_u^2\ll L n^2,
\]
where \(r_u\) is the whole actual binary-score count. Indeed all nonzero signed binary cubic sums are divisor-thin, and the zero sum has at most \(3n\) ordered pairs. Finally the same exact expansion as the matching moment gives
\[
              \sum_{K,\lambda} N_{K,\lambda}^2
                    \ll L\sum_\lambda r_\lambda^2
                               +3n\sum_{\lambda,u} r_{\lambda,u}^2.
\]
For unequal \(u,u'\) the actual two singleton scores have prescribed nonzero difference, costing \(L\); for equal \(u,u'\) their equal score costs at most \(3n\). This proves (1) and also handles any pair cross terms when the third coordinate only enters through its f-score.

## 3. Original outer weights, and the limit of the result

For each **actual head** \(x\), let \(\mathcal D_x\) be any early dictionary of \(D_x\) such contrasts. At exact scalar \(C\) and this \(x\), choose an arbitrary menu of at most \(J\) actual pairs (contrast,exact rational level) from that dictionary. Neither \(C\) nor the target level is used to form the dictionary. If \(m_C\) is the original row mass and \(T=\sum_Cm_C^2\), the mass of the resulting unary condition against the true other shore is at most
\[
              I\ll L\sqrt J\, n^{3/2}\sqrt T\sum_x\sqrt{D_x}.       \tag{2}
\]
Indeed let \(U_x(K)^2=\sum_{\Gamma\in\mathcal D_x,h}N_{K,h}(\Gamma)^2\). Cauchy on the actual menu gives \(\sqrt J\,U_x(C-f(x))\) and its norm over \(C\) is \(\sqrt J\,\|U_x\|_2\). Sum these norms by Minkowski over the actual \(x\), and apply Cauchy against unchanged \(m_C\). Fixed sign flips act by translation and reflection on the \(K\)-sum and cause no loss. Analogous original weights bounded by one are dominated by the unsigned counts while the original opposite \(m_C\) is kept.

For \(T\ge n^{5+\delta}\) and \(J\max D_x\le n^{\delta-\eta}\) this is power-small. It covers genuinely positive-genus degree-six diagonal-quadric cuts for nonpure \(\kappa\), not just integral rational curves. It also covers every bounded-degree projected two-coordinate shape with an early small menu, including mixed quadrics not involving the third slot except through its f-score; the exact rational intercept may vary completely with \(C,x\). General \(C,x\)-adaptive projected interpolation does not give the relevant early directions at present, and a quadric mixing all three raw coordinates is not a separable contrast. The main scalar or alternate signed gate remains open.

[Regression](../experiments/check_anchored_rational_contrast_moment.js) checks the two actual count expansions and the same-weight adaptive menu against true integer triples, including finite rational charts, the affine-score reindex, and mixed bivariate levels. The primary analytic estimate is not a consequence of the finite computation.
