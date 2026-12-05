# A tilted shear decodes the old level as well as the eight actual roots

Follow-on to [the same-pair seven-direction decoder](https://github.com/Su-long-ai/math/blob/ce27672113ea41e2c80e1d0d3b6ab98751a87254/notes/support-native-direction-decode.md) and its shifted-line spectral supplier. An extra shear makes the decoder **injective up to exchanging the two rows, even without \(t\) as an input**. The generating roster is still at one actual nonzero \(t\); \(t\) defines that row's mark, but is not assumed known when interpreting the recorded name packet. The direction and test lists and all transformation constants are fixed before seeing the level or pair. This is a same-pair positive supplier and decoder, not a count of how many name packets occur.

## 1. Exact t-free response

Choose a global polynomial-height integer \(E_{\rm sh}\) greater than all possible \(|G-t|\) in the original box. Choose a polynomial-height integer \(D_{\rm sh}\) later, larger than all possible \(|K|\) and satisfying the separation in §2. In each direction \(c\) use
\[
 \widehat J=1/(J+c),\quad
 \widehat K=K+D_{\rm sh}c^3,\quad
 \widehat G=(G-t-E_{\rm sh}c t K)/(J+c).
\]
This is an invertible map of true rows for a fixed level \(t\) and unit denominator. The original lower boundary \(K=0,G=t\) becomes the full line \(\widehat K=D_{\rm sh}c^3,\widehat G=0\). Choose \(c\)'s in a fixed finite positive integer list. Exact \(J=-c\) costs \(M^{o(1)}n\) original rows per direction by choosing the head at that fixed gap, then reading the complementary nonzero score. \(\widehat K\ne0\) exactly; reductions losing a unit are averaged by integer divisor attachments, as before. The live transformed gap differences guarantee the two original gap differences are nonzero modulo the recorded prime. If the shear gives a live hit although \(\Delta G=0\) originally, remove those pairs at the end: at fixed true \(t\) equal upper score also means equal lower score, giving divisor-many original companions per row. No arbitrary spectral pair mask is imposed.

Given an actual pair with nonzero \(\Delta J,\Delta K,\Delta G\), write \(K=rJ+b,\ G-t=vJ+a\) on its two rows, \(r=\Delta K/\Delta J\ne0,\ v=\Delta G/\Delta J\ne0\). Put \(z=E_{\rm sh}t\ne0,\ u=(v+zb)/r,\ w=a/r\). Its literal transformed response is
\[
 \widehat H(c)
 =\frac{\Delta\widehat G\,\Delta(\widehat J\widehat K)}
             {\Delta\widehat J\,\Delta\widehat K}
 =\frac{(-z c^2+u c-w)(D_{\rm sh}c^3-r c+b)}
             {(c+J)(c+J')}.                                                \tag{1}
\]
Indeed \(\widehat G=(v-zcr)+(a-vc-zcb+zc^2r)/(J+c)\), \(\widehat J\widehat K=r+(b+D_{\rm sh}c^3-r c)/(J+c)\), and \(\Delta\widehat J/\Delta K=-1/[r(J+c)(J'+c)]\). Neither pole cancels: at \(c=-J\) the first factor times \(r\) is \(-(G-t)-E_{\rm sh}tJK\), nonzero by the choice of \(E_{\rm sh}\) and the nonzero integer \(tJK\); the second factor equals \(K+D_{\rm sh}(-J)^3\ne0\). Same at the other row.

Eight distinct finite exact values identify (1): cross-multiplication of two distinct rational candidates of numerator degree at most five and denominator degree at most two gives a polynomial of degree at most seven. Its monic denominator is exactly \((c+J)(c+J')\), so recover both raw upper gaps unordered. The normalized numerator coefficients obey
\[
 \begin{split}
 C_5&=-D_{\rm sh} z,\qquad C_4=D_{\rm sh}u,\\
 C_3&=-D_{\rm sh}w+z r,\qquad C_2=-u r-z b,\\
 C_1&=w r+u b,\qquad C_0=-w b .
 \end{split}                                                              \tag{2}
\]
In particular \(t=-C_5/(D_{\rm sh}E_{\rm sh})\) is recovered exactly **without \(t\) in the decoder input**.

## 2. Unique r from the lower two coefficients

From (2) write \(w=\lambda r+w_0,b=\mu r+b_0\), where \(\lambda=z/D_{\rm sh},\ \mu=-u/z,\ w_0=-C_3/D_{\rm sh},\ b_0=-C_2/z\). The observed combination \(C_0+\mu C_1\) has no quadratic-in-\(r\) term and is affine in \(r\) with coefficient
\[
                  -\lambda b_0+u\mu^2=C_2/D_{\rm sh}+u^3/z^2.              \tag{3}
\]
This is nonzero by the **preassigned** choice of \(D_{\rm sh}\). For \(u\ne0\), the exact expression
\[
          u=\frac{\Delta G+E_{\rm sh}t(K\Delta J-J\Delta K)}{\Delta K}
\]
gives a polynomial-height lower bound for \(|u|\) independent of \(D_{\rm sh}\). Also \(|C_2|=|u r+z b|=|v+2E_{\rm sh}t b|\) is at most polynomial in \(M,E_{\rm sh}\), independently of \(D_{\rm sh}\). After choosing \(E_{\rm sh}\), choose \(D_{\rm sh}\) a fixed integer power of the height bound with \(D_{\rm sh}|u|^3>|C_2|\,z^2\) throughout the physical box when \(u\ne0\). This uses no observed later coefficient. If \(u=0\), then \(C_2=-z b\ne0\), since \(u=b=0\) would force \(v=0\). Thus (3) gives exactly one \(r\), then \(b,w,a=rw,v=ru-zb\). Recover \(K,G\) at both raw gaps by the two original affine equations. The supplied exact gap and directed score recover each original chord uniquely on the one-sign chart. Both rows and their true level are now recovered up to exchange.

For contrast, the older seven-direction packets can also be read without \(t\) but with divisor-many multiplicity. They recover \(J,J',K,K'\) and the two lower scores \(G-t,G'-t\), hence \(\Delta G\). The true upper sums \(S,S'\) obey \(J S^2-J'S'^2=(4\Delta G-J^3+J'^3-4\kappa(J-J'))/3\). A nonzero right side gives a nonzero quadratic norm after multiplying by \(J\); square discriminant factors, and nonsquare discriminant gives polynomial-height many possible ideal divisors to exponent \(o(1)\), with \(O(\log M)\) units per real orbit and finitely many imaginary units. The zero right side globally costs \(M^{o(1)}n^4\): fix the first upper chord, the nonzero value \(J S^2=J'S'^2\) gives divisor-many second upper gaps and sums, then choose one lower chord and read the other from its nonzero exact score. The extra shear avoids both the old norm ambiguity and this extra case.

## 3. The same original weighted supplier gives eight directions

The old directional log-mark argument applies on the **same original product**, with eight successful directions instead of seven. Check first the new degree conditions. For a fixed bounded-degree original rational component \(F\), substitute back
\[
           F(J,K,t+E_{\rm sh}ctK+(J+c)\widehat G).
\]
For the degree in \(K\), its top combined homogeneous degree in \((K,G)\) is at least the original \(K\)-degree. Evaluating that nonzero leading form at top slope \(G/K=E_{\rm sh}ct\) leaves a nonzero polynomial in \(c\), since \(E_{\rm sh}t\ne0\). Outside a bounded menu of \(c\)'s the \(K\)-degree is therefore at least two. Translating \(K\) by the nominated \(D_{\rm sh}c^3\) does not alter it. The degree in \(J+c\) before inversion is at least the old \(J\)-degree: first perform the shift of \(G\) independent of \(J\), then expand in powers of \(J+c,G-t-E_{\rm sh}ctK\) and substitute \((J+c)\widehat G\); distinct powers of \(\widehat G\) distinguish the combined degrees. Inversion loses degree only if \(J+c\) divides the substituted polynomial, requiring
\[
                         F(-c,K,t+E_{\rm sh}ctK)\equiv0\quad\text{in }K .
\]
This fails for all but \(O_{D_0}(1)\) directions, because an identity in \(c,K\) would force the irreducible \(F\) to be the graph \(G=t-E_{\rm sh}tJK\), inconsistent with its original full line \(J=G=0\). The \(G\)-degree stays positive. Hence the prior shifted-line spectral lemma applies except for these bounded menus, with bounded degree and polynomial height again. Geometric good reduction and preserved degree cost at most divisor-many primes for each fixed component and direction.

In the early bank, deficiency for some fixed \((c,h)\) invokes the ambient first inverse on the transformed triple chart; an observed residue class there identifies the original residue triple injectively (use the given true \(t\) in the inverse shear). Thus the heavy sample is interpolated in the original exact integer coordinates, not reweighted or re-cut depending on directions. The same original surviving carrier and old product feeds every later direction. In the concentrated later branch use each assigned exact component product separately, with the original light norm transported injectively and \(O_D(q)\) possible removed cells per good direction/label. In the diffuse branch keep original component reduction supports disjoint and light before taking each transformed chart; the scaled Cayley spurious row degree \(O(q)\) is independent of the chart. The lower counts for the graph at each \((c,h,q)\) are counts on that original pair set. No bound requires the good opens across directions/labels to coincide or imposes an arbitrary extra mask on the paired edges.

Use the same log aggregate \(\Xi(E,F)=\sum_{c,h,q}\log q\) over genuine incidences on one original pair. In each direction the consecutive out-of-range test values give distinct \(q\)'s across labels. Reusing a prime for a different direction is fine: CRT is per direction. If fewer than eight directions exceed their independent over-height threshold \(A\log M\), then \(\Xi\le m A\log M+7 B L\log M\), where \(m\) directions, \(L\) labels, and \(B\log M\) bounds the log prime-factor mass per individual direction/label (one nonzero cleared numerator). In the early/diffuse case, or on each hard component product in the concentrated case, the mean lower is \(c_1 m L\log M\). Fix the arithmetic excess, degree bounds, polynomial scale exponents and height envelopes first, then choose \(m\gg B/c_1\) and \(L\gg A/c_1\) (and larger than the bounded exceptional menus). These choices do not feed back into the polynomial scales, nor does a CRT modulus enter a heavy-cell threshold. The maximal possible \(\Xi\le mBL\log M\) and the bad-case bound imply a fixed positive fraction with eight over-height directions on the **same original pairs**. Concentrated components sum disjointly, losing at most \(\log^4 M\). Each direction's finite labels and actual distinct prime names reconstruct its rational value, then (1)--(3) reconstruct the original level and both rows. All h-tests are preassigned out of range with polynomial height, uniformly across actual levels; their exact nonequality is what bounded the per-label prime attachment.

[Exact t-free eight-root regression](../experiments/check_support_native_direction_tfree.js) uses genuine private pure-cubic data, constructs actual prime/test packets in eight directions, CRT-recovers each response, then independently recovers the exact level from \(C_5\) and all eight roots by (3). This does not bound the number of record-dependent names; neither extra labels nor the height product are a cost upper bound.
