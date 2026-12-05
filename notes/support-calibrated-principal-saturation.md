# Principal saturation of the original calibrated scalar phase, including all fixed native characters

**Scope.** On the literal full original cubic scalar product, the very global offset choice used to obtain the positive order-\(P\) progression can be made to suppress *every* nonprincipal character, at *every* \(q\) in the selected progression. Moreover the entire normalized nonprincipal part of the weak \(\mu_P\) projector is power-small compared to the unmodified scalar mass \(T\). The positive exact-order-\(P\) supply is therefore compatible with essentially pure principal mass. This is an obstruction to deducing a matching-size signed lower merely from that calibrated supply. It is not a bound for the old unaugmented one-offset phase, a fresh B09 phase, a sign or geometry mask chosen after the random offsets, or the nonprincipal transfer on those different operators.

Fix a one-sign injective cubic chart and \(M\le n^C\), with \(L=n^{o(1)}\) the true two-root divisor bound. Let \(T=E_8(A)\gg n^5\). The arguments below would apply, in particular, under a claimed power-excess hypothesis on this chart; they do not disprove such an excess. Use the fixed actual four-chord grouping \(a+e=c+d\), and the same one global \(K_0,K_1,\ldots,K_r\) of the [70-cut calibration](https://github.com/Su-long-ai/math/blob/ec6b54614aaade4d4c6b2fc7b509563c360ad8fc/notes/original-simultaneous-five-raw-chord-phase-calibration.md). In particular
\[
 U(g)=\prod_{j=0}^{r}(K_j+g)/(K_j-g),\qquad
 V_E=U(a)U(e)/(U(c)U(d)).
\]
The old far \(K_0\) is fixed; the other offsets are mutually independent draws from disjoint far integer intervals of fixed polynomial length. The intervals can be made larger to meet the original exact rounding and high-moment calibration requirements. All finite-field characters below use the zero extension at a unit-gate failure.

## 1. A variance bound with arbitrary pre-frozen actual weights

Fix a native prime \(q\asymp Q\) with \(Q=n^{1.01}\). Start with the actual raw \(q\)-score-isolated stock, discarding zero exact scores and requiring that the four residual score classes are nonzero and distinct **up to sign**. This gate and any exclusion of old \(K_0\) singularities are imposed before the independent \(K_j\) are drawn. For any pre-frozen complex coefficients \(b_E\) on these actual ordered eight-root records and any nonprincipal \(\chi\bmod q\), put
\[
 Z_{\chi,q}=\sum_E b_E\chi(V_E).
\]
Then, writing \(B_1=\sum_E|b_E|,\ B_2=\sum_E|b_E|^2\),
\[
 \mathbb E_K |Z_{\chi,q}|^2
  \ \ll\ L n^3 B_2+\left((C_*q^{-1/2})^r+O_r(q/n^{B_0})\right)B_1^2, \tag{1}
\]
where each independent interval has length at least \(n^{B_0}\). There is no replacement of the actual weighted catalogue with an unweighted ambient finite-field plane.

Indeed, partition actual records by the unordered set \(\{\pm a,\pm e,\pm c,\pm d\}\) in \(\mathbb F_q^*/\{\pm1\}\). When two records lie in different parts, at least one of their unsigned support points occurs just once in the rational quotient of their two \(K\)-responses. The corresponding simple divisor excludes every nontrivial Kummer power for any nonprincipal \(\chi\). One-variable multiplicative Weil bounds one independently averaged \(K_j\) factor by \(C_*q^{-1/2}\). The same bound remains valid after imposing the unit condition on all rational factors from the two records, even if a cancelled numerator/denominator would have made the quotient itself defined at more points: only \(O(1)\) points are removed. Independence and proximity of interval reductions to uniform give the second term in (1).

An unsigned support part has \(\ll Ln^3\) **actual** records. There are only constantly many possible assignments and signs of its four residues. For the first three chords, each fixed residue has at most \(n\) true lifts: choosing one actual endpoint, uniqueness of the other endpoint's actual score residue determines it. The scalar equality then gives the fourth exact score, whose actual nonzero-score chord has \(L\) lifts. Consequently a static weight's exceptional pairs cost \(\sum_{\rm parts}(\sum_{E\text{ in part}}|b_E|)^2\ll Ln^3 B_2\). This is (1). The bound does not require \(b_E\) to factor across the two true shores. In particular an original old cut already fixed before drawing the offsets is admissible, provided its own effective \(B_1^2/B_2\) pays the variance bound. The claim below about total mass uses unit weights; it does not assert a relative cancellation for highly sparse or spiky weights.

## 2. All nonprincipal original modes on one actual bank

Use [the shifted-prime construction](https://github.com/Su-long-ai/math/blob/2e11cdc6693f4903b2235c7a618839060a48489b/notes/original-large-order-hereditary-field-dispersion.md): average over the full dyadic prime \(P\)-interval \(P\asymp H\gg Q^{0.60}\), with actual \(\mathcal Q_P=\{q\asymp Q:q\equiv1\bmod P\}\) in the construction. Then \(|\mathcal Q_P|\ll1+Q/H\), \(\sum_{q\in\mathcal Q_P}P/(q-1)\ll1\) always and that sum has an inverse-polylog positive average. No data-dependent midcourse selection of the per-prime offsets is made.

For unit weights in (1), \(B_1,B_2\le T\). At fixed \(P\), union over every \(q\) in its bank and every nonprincipal \(\chi\bmod q\) costs \(O(Q^2/H)\ll Q^{1.4}\) events. For \(r,B_0\) large, the probability of any \(|Z_{\chi,q}|>Tn^{-0.29}\) is
\[
 \ll n^{0.58+o(1)}\, Q^{1.4}\,n^3/T=o(n^{-0.005}).
\]
This estimate is for every character, not just those used by the subgroup projector, and its roots, selection order, unit masks, and scalar pairing are all literal.

For distribution among the primes, write \(B_q^{\rm alias}\) for the true full records with a nonexact modular \(\pm\)-score alias (zero scores already excluded). Since each nonzero signed score difference has fixed polynomial height, it attaches to only \(O(1)\) primes \(q\asymp Q\). Thus \(\sum_{q\asymp Q} B_q^{\rm alias}\ll T\), and
\(\mathbb E_P\sum_{q\in\mathcal Q_P}B_q^{\rm alias}\ll T\log H/H\). Exact signed aliases cost \(Ln^4\) unweighted true records, by choosing one of the aliased actual chords and another independent chord, then reading the two other nonzero scores. On a typical \(P\), the sum of all its nonexact aliases is at most \(Tn^{-0.59}\) by Markov. Together this allows (1)'s unit-weight pointwise bound to be restored to the full unary-gated original product, with these two additive error terms. For \(\sum_{q,\chi}\) estimates one must **not** multiply this pointwise \(n^{-0.29}\) cap by \(|\mathcal Q_P|\) and infer a saving; use the next direct aggregate calculation.

## 3. Actual subgroup projection and its dominant principal term

At each fixed \(q,K\), let \(r_q(g)\) count the actual ordered nonzero chords with both endpoints \(q\)-score-isolated, and all \(K_j\pm g\) units. These are static unary conditions of the same form on both shores of the literal scalar equation. For any \(\chi\bmod q\), the complete signed sample on those shores is exactly
\[
 \mathcal T_{\chi,q}
 =\int_0^1\left|\sum_g r_q(g)\,\chi(U(g))\,e(\alpha g)\right|^4\,d\alpha\ \ge0. \tag{2}
\]
This positivity is not presumed for the weighted or score-private restriction in (1). For (2), it is simply the same actual Fourier generating function and its conjugate on the genuine two shores. In particular, writing
\[
 {\cal W}_P=\sum_{q\in\mathcal Q_P}\#\{E:\ V_E\in\mu_P\bmod q\},\qquad
 {\cal L}_P=\sum_{q\in\mathcal Q_P}\frac P{q-1}\mathcal T_{1,q},
\]
with the unary gates just specified, the exact group projector gives
\[
 {\cal W}_P-{\cal L}_P
 =\sum_{q\in\mathcal Q_P}\frac P{q-1}
       \sum_{\substack{\chi\in\mu_P^\perp\\\chi\ne1}}\mathcal T_{\chi,q}\ \ge0. \tag{3}
\]

For each nonprincipal \(\chi\) on all the genuine score-private records, the first moment is already bounded by \(T((C_*q^{-1/2})^r+O_r(q/n^{B_0}))\), directly by the simple divisors of one \(K\)-response. No absolute signed upper on the realized random phase is inferred solely from this first moment. Restore the exact and nonexact aliases as in §2. Positivity (2), or Cauchy on (1) followed by the same aliases with a slightly weaker statement for arbitrary signed coefficients, now permits a direct aggregate. In (3), its projector coefficient \(P/(q-1)\) times the number of its characters is exactly one (including the principal). Thus
\[
 \mathbb E_{P,K}({\cal W}_P-{\cal L}_P)
 \ll Ln^4(1+Q/H)+T\log H/H
        +T(1+Q/H)\big((C_*Q^{-1/2})^r+O_r(Q/n^{B_0})\big)
 \ll T n^{-0.596+o(1)}. \tag{4}
\]
The exponents use \(T\gg n^5,\ Q=n^{1.01}\); the exact aliases give \(1-0.40(1.01)=0.596\), and nonexact aliases are smaller. The second route via (1) instead gives \(O((1+Q/H)\sqrt{Ln^3T})\) for the score-private part with unit weights, the same \(0.596\) exponent at fifth scale.

## 4. The same choice still supplies actual order-\(P\) incidence

The principal mass satisfies \(\mathbb E_{P,K}\mathcal L_P\gg T/(\log n)^{O(1)}\). To see this, start with the full original true product, use the prime average, and pay removals before calculating this principal mass. Zero-score chord losses are \(\ll n E_6\ll L n^2\sqrt T=o(T)\) by \(E_4\ll Ln^2\) and log-convexity. For each surviving physical octet at most \(O(n)\) of the broad primes violate endpoint isolation, and at most \(O(1)\) violate another unit gate, uniformly for every individual offset draw of fixed polynomial height. Since \(\mathbb E_P[P\,1_{\{q\in\mathcal Q_P\}}]\ll\log n\), the weighted exceptional cost is \(O(Tn\log n/Q)\), negligible on the principal scale. Finally \(\mathcal L_P\ll T\) always.

The uniform bounds of §2 fail with polynomially small probability, and (4) allows \({\cal W}_P-{\cal L}_P\le T n^{-0.58}\) also with this failure probability. On score-private pairs the identity phase \(V_E=1\) has expected probability \(O(1/q+(C_*q^{-1/2})^r+q/n^{B_0})\) by the same character calculation; adding aliases and summing over banks yields a negligible power-small loss. Repeated actual raw roots cost \(\ll (1+Q/H)nE_6\ll T n^{-0.096+o(1)}\) in marked incidences, also negligible; the factor counts the eligible bank, not all primes. The same-sign repeat estimate uses the absolute bound \(|F(2\alpha)|\le n\) in the other six factors' integral, while an opposite-sign repeat cancels the two scores. Thus one joint choice of \(P\) and all the offsets keeps the principal lower, the variance-based uniform bound, the aggregate power-small defect, and actual private exact-order-\(P\) incidence. The separate five-root calibration and prime-name-cap events, when desired, can also be required since their failure probabilities can be made arbitrarily small fixed-polynomial powers.

The saturation identity (3) is specifically for the **original full unary-gated product prior to adaptive pair erasures**, and the arbitrary signed upper (1) is for **pre-frozen** weights. The final projection onto the marked stock is not an input on which (1) can be applied with the same independence: choosing coefficients using these same offsets can restore any chosen sign by construction. Nothing here forbids an argument using a different independently justified signed lower. It rules out assuming that the positive progression/70-cut data alone give a \(\gg T/(\log n)^A\) literal nonprincipal sample: the same admissible calibration is compatible with all of those uncut native modes being polynomially smaller.

The [integer/Fourier test](../experiments/support-calibrated-principal-saturation.js) checks (2) by both a direct phase histogram and exact-score bins, all 46 characters at \(q=47\), the unsigned-support class bound, and the subgroup projector. Floating-point checks concern only the Fourier realization of exact integer counts; no exponent is inferred from this finite example.


## 5. Centering the actual exact-order projector with fixed old weights

A stronger direct estimate retains the **actual mark itself** in front of an arbitrary pre-frozen old signed input. At fixed \(q,P\) let \(p_*=(P-1)/(q-1)\), \(U_E^{\rm live}\) be the unit indicator for all offsets, and \(I_E\) the actual exact-order-\(P\) indicator including that unit gate. On the same score-private universe as (1), for any pre-frozen \(b_E\),
\[
 \mathbb E_K\left|\sum_E b_E\big(I_E-p_*U_E^{\rm live}\big)\right|^2
  \ll p_* Ln^3 B_2
   +\big((C_*q^{-1/2})^r+O_r(q/n^{B_0})\big)B_1^2. \tag{5}
\]
In the exact centered finite-field expansion of \(\mu_P-\{1\}\), the principal term is \(p_*U_E^{\rm live}\), not a constant \(p_*\) at singular pairs. The centered expansion therefore has only nonprincipal factors, with absolute coefficient sum at most two. For two **different** unsigned support sets, each has a simple private divisor because the sets have the same size. For every product of two nonprincipal factors, including when their orders differ, use a single generating character of \(\mathbb F_q^*\); the valuation at a private divisor is the nonzero exponent of its own factor. The Weil bound and independence apply after both unit gates, as before. For the **same** support set, the single-row expansion gives \(\mathbb E I_E\ll p_*\), hence \(\mathbb E|I_E-p_*U_E^{\rm live}|^2\ll p_*\), and Cauchy gives the same bound for every exceptional pair. Use the \(\ll Ln^3\) actual class size. This proves (5). The same statement for the weak subgroup uses \(P/(q-1)\) and absolute coefficient sum at most one.

In particular, for unit or bounded moduli of old weights with \(B_2(q)\le T\), the expected **sum of absolute centered errors**, over a fixed \(P\)-bank and on the score-private stock, is
\[
 \ll \sqrt{Ln^3 T}\sum_{q\in\mathcal Q_P}\sqrt{p_*(q)}
 \ll \sqrt{Ln^3 T}\sqrt{1+Q/H}
 \ll T n^{-0.798+o(1)}. \tag{6}
\]
The tiny uniform errors have been absorbed by choosing the fixed \(r,B_0\) large. The last exponent uses \(T\gg n^5\) and \(Q=n^{1.01}\). Exact or nonexact score aliases must still be separately paid if restoring the uncut product; (6) does not waive that payment. Unlike assuming a signed lower from positive mass, (5) says the new exact-order sampling reproduces an **already-present, pre-frozen** weighted old sum times its own sampling density, with explicitly small discrepancy whenever its effective size pays \(Ln^3\). This can include a literal B09 signed edge factor fixed before drawing the calibration, but neither the estimate nor the gate manufactures a large old signed input. It also does not assert that an old factor defined *from those same new offsets* is pre-frozen.
