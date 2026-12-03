# A four-state power saving uniform over every critical good prime

This companion to the [typical-prime 20/13 estimate](support-four-state-products-of-differences.md) removes its typicality/prime-selection proviso at the cost of a weaker exponent. On every good prime \(p=n^{2+o(1)}\) with the usual subpower-lift core, **irrespective of the true pair-score second moment**, one has
\[
 \boxed{\sum_{\tau\ne0,\ c\ne0}|\mathcal N_{\tau,c}(f)|^2\ll n^{-14/13+o(1)}}.
\]
Here \(\mathcal N\) is the genuine four-state energy after squaring the native \((\Delta C,\Delta\Phi_U\Delta\Phi_V)\) correlation, with the actual scores and the original \((n^2N_g)^{-1}\) weights. In particular an adversarially chosen prime at this scale cannot restore the crude \(n^{-1}\) obstruction. The needed unrestricted target is \(n^{-2+o(1)}\), not reached here.

### Price the actual number of states per score, not the number of their pair endpoints

Fix one original row-denominator bin \(N_g\asymp G\). In a score plane \(C\) let \(U_C\) count its eligible actual four-root states in this bin before any phases; masks can be retained. There are at most \(O(n^2G)\) such states over all \(C\) because each physical first chord has at most \(2G\) original-row partners. For a dyadic \(U_C\asymp U\), write \(u=U/G\). The number \(L_u\) of planes is \(\ll n^2/u\). For an independently chosen partner row and plane dyadic use \(G',V,v=V/G'\), and \(L_v\ll n^2/v\). Relabel the two endpoint types so \(u\ge v\); changing sign of the shift does not change the squared-norm argument. This ordering is by normalized **true state** population; it need not be the ordering of the two alternate pair-score populations.

Fix \(C,D\) in the two bins. Write \(I_{C,D}(c)\) for the unweighted number of actual state pairs whose product of potential differences is \(c\ne0\). There are \(O(U)\) and \(O(V)\) potential points, each with at most \(n^{o(1)}\) multiplicity by the true-cubic three-code. A fixed point of \(D\) describes a translated hyperbola in the \(C\)-plane at nonzero \(c\); two distinct such hyperbolas have at most two common points. Thus by the ordinary point–curve Cauchy count, **including the linear term**,
\[
 I_{C,D}(c)\ll n^{o(1)}(U+\sqrt U\,V).
\]
Indeed after stripping bounded multiplicities, \(\sum_{\rm point} k^2\le I+2V^2\) and \(I^2\le U\sum k^2\). Also \(\sum_{c\ne0} I_{C,D}(c)\le UV\), so the unweighted squared energy on fixed score planes is
\[
 \ll n^{o(1)}UV(U+\sqrt U\,V).
\]
Independently the potential coordinates of these two planes come from univariate sets of size \(O(n^{1+o(1)})\) (one root and a true-score cubic companion). The same [Macourt–Petridis–Shkredov–Shparlinski Theorem 4.3](https://arxiv.org/pdf/2003.03493#page=8) as in the companion note gives an alternative bound \(n^{84/13+o(1)}\) on the fixed-plane squared energy, even for these non-Cartesian state subsets, by a Cartesian positive majorant. Partition each variable independently into subpower-many pieces to ensure the literal \(\sqrt p\) union bound. All physical masks and complex phases remain dominated.

### Balance the two estimates after shift aggregation

Four genuine state weights cost \(\ll n^{-8}(GG')^{-2}\). The Cauchy factor for fixed \(\tau=D-C\), times the total number of score-plane pairs, is at most
\[
 \min(L_u,L_v)L_uL_v\ll n^6/(u^2v).
\]
It is essential to use true state counts in this factor. Combining with the two preceding alternatives shows that this full dyadic contribution is at most
\[
 n^{-2+o(1)}
 \min\left\{
 \frac1{G'}+\frac{v}{\sqrt{uG}},
 \frac{n^{84/13}}{u^2v G^2(G')^2}
 \right\}
 \ \le\ n^{-2+o(1)}\min\{1+\sqrt v,\ n^{84/13}/v^3\}.
\]
For \(v\le n^{24/13}\) use the first bound, and for \(v>n^{24/13}\) use the second. Either is \(\ll n^{-2+12/13+o(1)}\). Dyadic summation is subpower. No prime average, independence of row classes, new Fourier projector or cancellation between signs enters the estimate. If either normalized state load \(U/G,V/G'\) is subpower, the incidence term already reaches the desired \(n^{-2+o(1)}\). Where \(V_p=\sum_C d_C^2\) is small, the different bookkeeping in the companion note is stronger. The next missing work is control of coherent reductions of genuinely large state planes, not solving the two-state simple Gram again.

The [four-state regression](../experiments/check_support_four_state_difference_energy.js) tests the physical arrays, Cartesian envelope and fixed-shift aggregation on finite cubics. The displayed uniform exponents follow analytically; no small-data estimate is substituted for the external theorem.