# Mellin-only incidence pays the entire zero-additive-frequency CP word slice

On one original common \(K\)-record synchronized strip, let \(h_e\) be the largest multiplicative-only atom size of one actual one-port relative label for center pair \(e=(r,r')\). With the old signed-root and score privacy,
\[
       \sum_e h_e\ll L K^{5/2},\qquad
       \sum_e\sum_v n_e(v)^2\ll L K^{7/2},
 \tag{1}
\]
where \(n_e(v)\) counts genuine role leaves at actual Mellin coordinate \(v\). This is a global all-center-pair upper, not an assertion that a single local one-port slice is Sidon. With the original word weights and same-\(\tau\) syntheses it implies
\[
\boxed{\quad
 \frac{1}{q(q-1)}\sum_{\tau}
   \sum_{\xi\in\Xi_\tau}\sum_\chi
     \big|\widehat\Sigma_\tau(\xi,\chi)\big|^2
 \ \ll\  L\,\frac{J}{q} K^{13/2} G^{-16},
 \qquad |\Xi_\tau|\le J .
 \quad}
 \tag{2}
\]
In particular the **whole \(\xi=0\)** slice, including all multiplicative characters, is \(O(L K^{11/2} G^{-16})\) since the true \(q\)-columns are distinct and \(q\ge K\). This pays one spectral slice of the existing word transform; it does not give the missing nonzero-additive bound on the full family or an original scalar lower. The main theorem stays open.

## 1. A reverse rule for any rich actual target curve

Use the literal CP word \(\varphi(E,d)=U_dN_d/B_d\) in the source and target port chords, as in the [global word normalization](https://github.com/Su-long-ai/math/blob/1630c9702821d85c41fe9f9accf6a4299700d0f6/notes/support-cp102-global-exact-translation-dispersion.md) and the [original C04 explicit relative phase, §5](https://github.com/Su-long-ai/math/blob/6368273a632b40fa7e0d2f5f3cff42ca0fd43214/notes/c04-same-gap-two-source-relative-label-fibre.md#5-exact-quotient-phase-formula). Under exchange of the two complete port chords, the three factors \(U,N,B\) each change sign. Thus
\[
                         \varphi(d,E)=-\varphi(E,d)
 \tag{3}
\]
exactly, even for the non-pure depression. The actual \(\nu=\varphi/G(E)\) only adds a known center factor. Finite fixed-role refinements use the same designated physical target chord in the two center evaluations and lose an absolute factor.

Let \(\Gamma\) be a fixed bounded-degree irreducible geometric curve in the two raw **target** coordinates, with nonconstant head. The [own-zero lemma](https://github.com/Su-long-ai/math/blob/a8c86612aabe3d081166b8199a293b9d1232d31e/notes/support-cp102-abundant-flat-rectangles.md#2-every-usable-outer-chord-has-an-individual-zero-on-the-curve) applies by (3) with roles exchanged. In particular, for every usable true source chord \(E\) except \(O_D(1)\) exceptional actual heads, it gives a point on the normalization of \(\Gamma\) where \(\varphi(E,\cdot)\) has positive order and whose target head has the native score of the real source head. Distinct source head scores give disjoint witness points. If a source factor is identically zero or not generically live on \(\Gamma\) it cannot support the original positive-weight relative phase on \(\Gamma\), so those cases never enter the statement. A vertical target curve contains at most one actual leaf in the fixed-role source strip by head privacy.

Fix a true first center \(E_0\) whose designated \(\varphi\)-function on \(\Gamma\) is generically live. It has only \(O_D(1)\) zero points on the normalization. If a second center \(E_1\) gives a nonzero constant \(\varphi(E_1,\cdot)/\varphi(E_0,\cdot)\) on \(\Gamma\), the entire zero divisor from a usable \(E_1\) must be shared with \(E_0\), in particular its own-zero witness point. Distinct possible \(E_1\)'s give distinct points by old global score injectivity and at most one physical record per actual native source head on the strip. Add the \(O_D(1)\) exceptional heads from the own-zero lemma. Thus, for every fixed \(\Gamma\) and first center, at most \(O_D(1)\) original second centers can have this phase constant on \(\Gamma\). This pays \(O_D(K)\) ordered center pairs in total on a given rich curve. No common first center is assumed over the whole word sum.

## 2. Original multiplicative fibres and saving on large atoms

For each genuine distinct center pair, the relative Mellin function \(M_e(a,c)\) is nonconstant on the unrestricted raw target plane. Indeed the heads of its two source chords have distinct actual native scores; at least one head score has a geometric conjugate other than that head. On that target-head line the corresponding \(\varphi\) has an actual head-score zero with nonzero secant/cofactor polynomials in the moving target tail, while the other center factor is generically a unit. This is the same unilateral-divisor check as in the [reverse two-rectangle proof](https://github.com/Su-long-ai/math/blob/bc808c5e424665427a7d41dffacf27808ef4006e/notes/support-cp94-reverse-two-rectangles.md#2-two-disjoint-outer-rectangles-determine-the-reverse-center-generically), with only two distinct scores. Thus prescribing \(M_e=v\) places the actual target leaves on a bounded-degree plane curve. If it accounts for \(h\) leaves, some live geometric component accounts for \(\gg h\) of them. Because the target roster is globally root-private, these are genuinely distinct raw target points.

At any dyadic threshold \(h\gg\sqrt K\), there are \(O(K/h)\) distinct bounded-degree components carrying \(\gg h\) physical target points on the one common strip. To see this, if there are \(N\) of them on one occupancy dyad, their intersections have \(O(1)\) points. Cauchy on their indicator sum over the \(K\) true points gives
\[
                   N^2 h^2\ll K(Nh+N^2).
\]
This yields \(N\ll K/h\) once \(h^2\) exceeds a sufficiently large constant times \(K\). Summing larger occupancy dyads preserves \(O(K/h)\). Every such curve is a literal Mellin constant curve for only \(O(K)\) true center pairs by §1. Therefore
\[
                         \#\{e:h_e\ge h\}\ll L K^2/h
                         \qquad(h\gg\sqrt K).
 \tag{4}
\]
Summing (4) and using the trivial \(K^2\) center-pair count below that threshold gives the first assertion of (1), as logarithms are absorbed by \(L\). Since \(\sum_v n_e(v)^2\le K h_e\), the second assertion follows. Also, center pairs with \(h_e\ge K^{1-\delta}\), for fixed \(0<\delta<1/2\), are only \(O(LK^{1+\delta})\). Any part of the **old full two-port word collision** involving one such pair costs \(L K^{5+\delta}G^{-16}\): at most \(K\) other center partners in its matching and the old \(L K^3G^{-16}\) pointwise cross cap, including a partner without a large atom. The same argument applies to the actual other shore, without intersecting independent BSG subsets.

## 3. Original word Haar slice

For each center pair the actual word's multiplicative marginal is dominated entrywise by the convolution of the two original one-port multiplicative marginals; the cross-code and endpoint masks only remove terms. Young, the first shore of (1), and the true per-word cap \(L G^{-8}\) give
\[
 \|\sigma_e^\times\|_2^2
      \ll L G^{-16} K^2\, (K h_e).
\]
Cauchy in each original \(\tau\)-matching (size at most \(K\)) followed by (1) gives
\[
                 \sum_\tau\|\Sigma_\tau^\times\|_2^2
                    \ll L K^{13/2}G^{-16}.
\]
For fixed additive \(\xi\), normalized exact multiplicative Plancherel says
\[
  \frac1{q-1}\sum_\chi|\widehat\Sigma_\tau(\xi,\chi)|^2
     =\sum_\nu\left|\sum_H\Sigma_{\tau,H,\nu}e_q(\xi H)\right|^2
     \le \|\Sigma_\tau^\times\|_2^2.
\]
The signed sum uses the old word-relative \(H\); the last inequality is just domination by the true positive marginal. Summing a menu \(\Xi_\tau\) selected per existing \(\tau\), then dividing by \(q\), proves (2). This is an upper on an actual piece of the existing double Fourier average, not a claim that the original scalar lower gives a menu of additive frequencies.

If a future argument instead finds a single bounded-degree raw target curve on exponent-dominant mass, both coordinates varying on it give an additional local joint-Sidon estimate by Bézout under translations in \(\mathbb G_a\times\mathbb G_m\). Specifically any nonconstant irreducible image curve with both projections nonconstant has only a bounded number of translates which coincide with it: its stabilizer is a bounded-complexity algebraic subgroup, and a positive-dimensional stabilizer would force a coset of \(\mathbb G_a\) or \(\mathbb G_m\) (there is no nontrivial algebraic homomorphism between them). All other translates intersect it in boundedly many points, so with the actual point-fibre cap the joint difference energy is \(O(LK^2)\). Mere small Mellin or additive image in a sparse strip does not itself guarantee such a joint curve without the richness hypotheses above.

In particular an additive-constant phase lane is genuinely different. In the literal \(r/(j-r)\) additive chart, if target gap \(r\) varies and the two original source gaps differ, the additive-flat relation gives \(g(r)=\alpha r+\beta+\gamma/r\) with \(g(j_i)\) the two source scores. On a common supplied curve of this form, \(\zeta_i=\alpha r-\gamma/j_i\) is the exact identity, so the relative additive part is constant across that curve for every such source pair. Same-gap constant-\(r\) lanes are separate. We do not derive a near-linear characteristic-zero carrier or a contradiction for those lanes from (1).

[Regression](../experiments/check_support_cp_word_mellin_slice.py) verifies exact anti-symmetry, the unilateral head-score zero and the old normalized \(\xi=0\) marginal identity on a true \(q=503\), exact-level, mask-retaining fixture. The fixture is not a claim of sustained near-critical Fourier mass.
