# A true native-prime raw-residue anti-menu

**PROVED for the original scalar stock, with no near-six or small-doubling hypothesis for the small-menu conclusion.** A raw residue modulo \(p\asymp n\) normally conceals \(n\)-scale many different integer lifts at the critical height. Nevertheless, the genuine scalar excess cannot concentrate on a small menu of such residues, even when the menu reads *all four true source roots and the prime*. In particular this prices an early menu of two secant readings whenever the existing native residue decoder applies. There is no assertion that this captures the whole scalar stock. The unrestricted eighth estimate remains **OPEN**.

Let \(f\) be a fixed integral cubic, \(X\subset[-M,M]\cap\mathbb Z\), \(n=|X|\), \(T=\int_{\mathbb T}|\sum_{x\in X}e(\theta f(x))|^8\). Set \(A_c(s)\) equal to the number of ordered genuine four-root shores with true score sum \(c\) and true raw sum \(s\), and define
\[
 q_c=\sum_s A_c(s),\qquad T=\sum_c q_c^2,\qquad
 J_2=\sum_{c,s}A_c(s)^2 .
\]
Balanced signed shores work by reversing the roles of the corresponding variables, or by using the same Fourier absolute-value identities below. The [critical-height Lai–Wu v2 specialization](https://github.com/Su-long-ai/math/blob/c7797c6bf9a43aa39f5c95e97d3150c83da9bbf1/checkpoints/original-lai-wu-v2-critical-menu-and-denominator-energy.md#1-an-indicator-bound-at-the-projects-critical-density) gives \(J_2\le n^{49/10+o(1)}\) for \(M=n^{2+o(1)}\). We do not use that estimate before the modular argument.

## 1. Apply the large sieve to the true score fibres

For a prime \(p\), write \(v_{c,r}=\sum_{s\equiv r\bmod p}A_c(s)\) and
\[
 V_p=\sum_c\sum_{r\bmod p}(v_{c,r}-q_c/p)^2
     =\frac1p\sum_{a=1}^{p-1}\sum_c\left|\sum_s A_c(s)e(as/p)\right|^2.       \tag{1}
\]
This is Parseval on the raw residue, preserving exact equality of the score \(c\) and every true physical lift. For primes \(p\asymp P\), the reduced fractions \(a/p\) are separated on \(\mathbb T\) by \(\gg P^{-2}\). Apply the [Montgomery–Vaughan large sieve, Theorem 1](https://personal.science.psu.edu/rcv4/personal/Publications/large_sieve.pdf) separately at each \(c\) on the actual support \(|s|\le4M\), and sum. We get
\[
 \sum_{p\asymp P}\sum_{a\ne0\bmod p}\sum_c|\widehat A_c(a/p)|^2
       \ll (M+P^2)J_2 .
\]
Thus for almost every prime in a fixed polynomial-size dyad \(P\asymp n^\beta\) with \(\beta>0\),
\[
                         V_p\le n^{o(1)}(M+P^2)J_2/P^2 .                  \tag{2}
\]
For example one can use a fixed extra power of \(\log n\) for the Markov threshold. All assertions about a typical prime bank below allow that exceptional set. There is no assumption that sources and targets are independent *before* conditioning on their actual common score.

The same proof works at \(p^h\) with \(M+P^{2h}\) and denominator \(P^{h+1}\) in (2), since every nonzero \(a/p^h\) reduces to one of the \(h\) primitive levels. The exponent-optimal use of the prime-level estimate at this raw height is \(P\asymp n\); the prime-power variant is not an improvement there.

## 2. The early adaptive menu and two native secants

For each actual source shore \(x\), allow an entirely arbitrary set \(\mathcal R_{x,p}\subset\mathbb F_p\) of at most \(J\) target raw residues, chosen after reading all four source roots and \(p\), but not the target itself. Conditioned on true score \(c\), the target is uniformly distributed over the \(q_c\) shores. Thus the average contribution of these menus is at most
\[
 \boxed{\quad \#\{\text{captured genuine octets}\}
         \le (J/p)T+\sqrt{J T V_p}.\quad}                                  \tag{3}
\]
Indeed, for each source of score \(c\) the number of targets in the menu is at most \(Jq_c/p+\sqrt{J}\,\|(v_{c,r}-q_c/p)_r\|_2\). Sum over the \(q_c\) sources of that score and use Cauchy in \(c\). This does not need independence of the menu from the prime. It even permits the menu to vary between two equal-score source shores with the same own raw residue.

At critical height and at an original prime \(p\asymp n\), if \(T\ge n^{5+\delta-o(1)}\) with fixed \(\delta\ge0\), the captured fraction is at most
\[
                     J/p + \sqrt J\, n^{-1/20-\delta/2+o(1)} .             \tag{4}
\]
In particular the share is power-small for \(J\le n^{\min(1,\delta+1/10)-\epsilon}\) with fixed slack. It also prices any positive subroster by the same absolute bound; if its mass is \(T n^{-o(1)}\), the relative saving persists. This is stronger than just pricing a menu of *exact integer raw sums*, because one modular residue can include many genuine integer lifts.

For the [same-native two-secant decoder](https://github.com/Su-long-ai/math/blob/9f58291f/checkpoints/original-two-true-secant-readings-fifth-scale-decoder.md), on its already validated gate after fixing the source and the two genuine labels there are at most 36 target **residue** quadruples. Any early menu of \(J\) such ordered label pairs therefore predicts at most \(36J\) target raw residues in (3). This implication requires neither uniqueness of lifting to integers nor that the two labels differ numerically; it applies only on the branch where the decoder’s stated hypotheses hold. In particular no \(n^{o(1)}\)-sized early menu of paired labels can account for a subpower share of the complete original \(n^{5+\delta}\) stock on almost any native prime at this scale. It does not show that the hypothetical excess *would have to admit* such a menu, and does not cover a marked stock whose mass is already power-small relative to \(T\). No use is made of independently resampled secants. In the native single-binary-match construction a fixed prime often supplies only \(W_*\asymp T/p\) accepted records. Bound (3) on the complete stock is not a power-saving relative to such a \(W_*\); the matched strengthening in §4 below handles this extra conditioning only for some of the near-sixth range.

For fixed integer coefficients \(\lambda_1,\ldots,\lambda_4\) the same conclusion holds for the target label \(s=\sum_i \lambda_i y_i\), with \(J_2\) in (2) replaced by
\[
 J_\lambda\le J_2^{k/4}T^{1-k/4},\qquad
             k=\#\{i:\lambda_i\ne0\}.
\]
In fact this joint energy is the integral of \(\prod_i |F(\theta,\lambda_i\phi)|^2\) on \(\mathbb T^2\), where \(F(\theta,\phi)=\sum_x e(\theta f(x)+\phi x)\). Apply four-factor Hölder; each nonzero integer dilation preserves Haar on the second torus, and each zero term uses \(T\). The true range remains \(O_\lambda(M)\), and finitely many such fixed coefficient vectors are simultaneous. There is no claim for a prime- and source-dependent **direction** \(\lambda\), only for a source-dependent menu of residues of a fixed direction.

## 3. Absolute mixing and the proper stock

For raw sum **difference** residue \(\ell\), positivity before taking Fourier coefficients gives the exact uniform estimate
\[
 \left|\#\{\text{genuine octets with raw difference }\ell\bmod p\}-T/p\right|
              \le V_p,\qquad\ell\in\mathbb F_p .                           \tag{5}
\]
This follows by expanding (1) with \(e(-a\ell/p)\). Also, with the actual source-score law \(q_c^2/T\), the squared \(\ell^2\)-distance of the normalized target histogram from uniform averages to exactly \(V_p/T\). Its average total variation is at most \(\tfrac12\sqrt{pV_p/T}\). Thus in the near-six range \(T\ge n^{59/10+\eta}\), at \(p\asymp n\) the pointwise error relative to \(T/p\) and the average total variation are both power-small. Only this stronger full-mixing version has the near-six threshold.

For completeness (5) with the same typical-prime error and \(T_{\rm proper}\) in place of \(T\) is also true for the stock of eight mutually distinct actual roots. Assign each root independently a uniform colour in \(\{1,\ldots,8\}\); count only occurrences matching their specified position colours. Each proper octet survives with probability \(8^{-8}\), no repeated root survives, and the surviving true common score \(c\) still pairs one actual source with one actual target shore. For each fixed colouring use separate Fourier polynomials \(A_c,B_c\) for the shores. The total absolute nonzero frequency mass summed over \(p,a,c\) is bounded by Cauchy by \(\ll (M+P^2)J_2\), since each shore uses a subset of the original genuine words. Average this inequality over the colours and multiply by \(8^8\); the resulting estimate holds at the same absolute scale for all but a vanishing fraction of \(p\). This step is needed because merely subtracting the entire \(O(n^{5+o(1)})\) repeated stock would not give a uniform relative error on one raw residue.

The same mixed-shore proof applies to pre-prime fixed shore filters or signed/complex product weights of modulus at most one, using their actual joint raw-score fibre energies on the two shores in the Cauchy bound. If a different prior prime was used to fix the two shore filters, the method may choose a new prime afterwards; it does not justify adapting those filters separately at every prime of the large-sieve sum.

[Finite regression](../experiments/astra63_conservative_native_scatter.py) exercises the exact residue variance, truly proper raw-difference histogram, arbitrary owner-adaptive residue menus and zero/nonzero coefficients in the weighted direction. It checks algebraic identities and the bounds on the genuine finite stock, not the asymptotic large sieve.

## 4. Keep the old binary-score match itself, at near-sixth mass

For a fixed partition of the four slots into two two-root blocks, group the same physical shores further by \(v=f(x_1)+f(x_2)\bmod p\). Let \(A_{c,v}(s)\) and \(q_{c,v}\) be the resulting integer ledger and its mass, and set
\[
 W_p=\sum_{c,v}q_{c,v}^2,\qquad
 V_p^{\rm match}
   =\sum_{c,v,r}(A_{c,v}(r\bmod p)-q_{c,v}/p)^2.
\]
Thus \(W_p\) counts the genuine original score octets on this **same** prime's binary-score match, and includes any signs arising by simultaneous sign changes of the corresponding raw and score coordinates. The old prime is not replaced by a second prime.

A pointwise inequality in the raw dual variable \(\alpha\) resolves the covariance with the prime-dependent block group. With \(F(\theta,\alpha)=\sum_x e(\theta f(x)+\alpha x)\), double orthogonality in the actual score \(c\) and in \(v\) gives exactly
\[
 \begin{split}
  \sum_{c,v}|\widehat A_{c,v}(\alpha)|^2
     &=\frac{1}{p}\sum_{b\bmod p}\int_{\mathbb T}
             |F(\theta,\alpha)|^4|F(\theta+b/p,\alpha)|^4\,d\theta\\
     &\le\int_{\mathbb T}|F(\theta,\alpha)|^8\,d\theta
      =\sum_c|\widehat A_c(\alpha)|^2 .
 \end{split}
\]
The inequality is Cauchy in the continuous \(\theta\) with the **same** raw angle \(\alpha\) on both factors. Apply it at every nonzero \(\alpha=a/p\) and use (1)–(2). This proves
\[
                              V_p^{\rm match}\le V_p.                    \tag{6}
\]
For a fixed four-slot integer direction \(\lambda\), the same argument uses four-factor Hölder instead of the displayed Cauchy. Nonzero \(\lambda_i\bmod p\) permute the nonzero \(a\)'s, so the bound is \(V_p^{k/4}T^{1-k/4}\) with \(k\) nonzero coefficients; finite fixed coefficients allow excluding their prime divisors.

On positive roots (or with each binary block's exact central level already excluded) \(T/p\le W_p\le n^{o(1)}T/p\) for almost all \(p\asymp n\) when \(T\ge n^{5-o(1)}\). The lower bound is Cauchy on the \(p\) bins at each \(c\). For the upper bound, a nonzero true binary block difference has only \(O_f(1)\) prime divisors in a balanced window at polynomial height. At zero block difference both binary true scores agree exactly, giving at most \(n^{4+o(1)}\) original records by two applications of the usual binary cubic divisor estimate (positive roots pay even the exact central level). Apply Markov to the resulting prime sum. The \(n^{5+o(1)}\) repeated-root stock on the positive side, charged by the same nonzero divisors or by the \(n^{4+o(1)}\) zero block difference stock, is \(n^{4+o(1)}\) for almost every prime. Thus in the positive-excess range proper and all matched stocks have the same exponent. More generally only the separate lower and upper bounds assumed/proved for a chosen old matched stock should be used.

Apply (3) on \(c,v\) instead of \(c\). In particular on the same typical \(p\asymp n\), if \(M=n^{2+o(1)}\) and \(T\ge n^{5+\delta-o(1)}\) for fixed \(\delta>9/10\), an owner-adaptive menu of \(J\) raw target residues catches at most the following fraction of \(W_p\):
\[
                   J/p+\sqrt J\,n^{-(\delta-9/10)/2+o(1)} .               \tag{7}
\]
This applies to the two native secants on the existing geometric gate, with \(36J\) raw residues accounting for \(J\) label pairs. It is valid relative to a gate stock of size at least \(W_p n^{-o(1)}\), as is understood whenever a comparable witnessed physical signal has been supplied. There is no need for unique integer lifts. It **does not** retain a power saving relative to \(W_p\) for \(\delta\le9/10\), and at \(\delta\) close to one the \(J\)-range is still only \(J<n^{1/10}\) with appropriate slack. Beyond this statement, one needs a genuinely stronger estimate of the old matched variance, not a new choice of unrelated moduli.

## 5. The same-prime projector at arbitrary excess, with a freely chosen direction

This is a separate exact finite-field variance identity, not an improvement of (6) for the *fixed* total raw sum direction. Work at the same old \(p\), on an alphabet with raw residue cap \(B\) and on symmetric same-\((c,v)\) rows where **both** binary score residues above the fixed cubic offsets are noncentral. Thus the old \(p\) still makes the same two true binary scores match separately modulo \(p\). These are ordinary conditions of the [native geometry gate](https://github.com/Su-long-ai/math/blob/9f58291f/checkpoints/original-two-true-secant-readings-fifth-scale-decoder.md); for this paragraph no secant reading itself is required. Our claims are relative to this supplied old stock, or an arbitrary comparable subroster, not a promise that the stock has any given minimum size.

For a genuine target shore let \(r=(r_1,r_2)\in\mathbb F_p^2\) be the two **separate** binary raw sums. Fixing \(c,v,r\) fixes each pair's binary score and binary raw sum in the field. After the fixed integral affine depression, the binary cubic has sum
\[
                 s\big((s^2+3u^2)/4+\kappa\big)
\]
where \(s\) is the sum of the two transformed roots and \(u\) is their difference. For \(p\nmid6a\) the noncentral condition forces \(s\ne0\) and enables recovery of \(u^2\), hence at most two ordered residue pairs per block. In particular the physical number of target shores at every \((c,v,r)\) is at most \(4B^4\). Alternatively choose the first binary pair in at most \(2B^2\) ways, then the second pair has a fixed **true** binary sum of scores, necessarily noncentral over the integers because its residue is noncentral. The binary divisor estimate bounds its completions by \(O(M^\epsilon)\), improving the cap to \(M^{o(1)}B^2\) even with signed raw inputs. Let \(a_{c,v}(r)\) be this finite histogram, \(W=\sum_{c,v}q_{c,v}^2\) the old true matched mass, and put
\[
             E_\square=\sum_{c,v,r}a_{c,v}(r)^2\le 4n^4 B^4.               \tag{8}
\]
For each \(\lambda\in\mathbb F_p^2\), project the two sums by \(r\mapsto\lambda\cdot r\). Let \(V_\lambda\) be the raw residue variance from (1) on these projected \((c,v)\) histograms. Exactly,
\[
                   \mathbb E_{\lambda\in\mathbb F_p^2}V_\lambda
                                      =(1-1/p)E_\square.                 \tag{9}
\]
In fact the collision weight minus \(1/p\) is \(1-1/p\) at equal vectors and averages to zero at every nonzero difference vector, because one out of \(p\) linear forms kills it. The zero direction occurs in this average with weight \(p^{-2}\) and does not affect the existence or density-one conclusion.

If \(W\ge n^{4+\delta-o(1)}\), \(B=n^{o(1)}\), for a fixed \(\delta>0\), then for all but a vanishing fraction of directions \(\lambda\) at this same **fixed old prime**, \(V_\lambda\le n^{4+o(1)}\). Choose such a direction before observing the actual sources and targets. For any menu of \(J\) projected residues observed after all four actual source roots, the captured share is at most
\[
                      J/p+\sqrt J\,n^{-\delta/2+o(1)}.                   \tag{10}
\]
In particular \(J<n^\delta\) with a fixed power of slack is genuinely paid relative to this old stock. It also applies to two native secant labels once their validated gate delivers at most 36 target residue quadruples for each pair of label values. The existing two-parameter decoder may give a stronger numeric charge when it applies. The useful distinction here is that (10) prices a **single** selected raw linear projection's early menu and does not require either secant label or a unique integer lift.

One can pick this direction from a prescribed bag of slopes rather than from the entire field: let \(\lambda=(1,u)\) with \(u\) chosen from any \(L_0\) distinct fixed slopes. Each nonzero difference vector is killed by at most one such slope. Thus the mean variance is at most \(E_\square+W/L_0\), and a typical such slope has no larger than a subpower loss times this bound. This yields the analogous menu saving with \(\sqrt{J/L_0}\) added. Neither (9) nor the bag bound makes an arbitrary **preassigned** direction good, or allows choosing the direction separately for every actual source.

The proper and matched finite tests keep their actual original equations: the matched check verifies the pointwise two-block budget, and the projection check verifies (9) on the exact histogram, including the zero-direction weight.

## 6. Arbitrary weights on the same original stock: a separate raw phase

On the §5 gate let \(\mathcal W\) be any multiset-free subroster of actual marked octets of size \(W_*\), with arbitrary complex weights \(w(P,Q)\) of modulus at most one. The roster and weights may depend on the old \(p\) and on any already-supplied *true* angle, but are fixed before \(\lambda\) is chosen. Put \(D=r(P)-r(Q)\in\mathbb F_p^2\) and
\[
          L(D)=\sum_{(P,Q)\in\mathcal W:\ r(P)-r(Q)=D} w(P,Q).
\]
For each fixed \(D\), choose the four genuine source roots first. They fix \(c,v,r(P)\), hence \(r(Q)\); the binary reconstruction of §5 allows at most \(4B^4\) targets (or \(M^{o(1)}B^2\) by fixing the first pair and using the other true binary score). Thus \(N(D)\le4n^4B^4\), where \(N(D)\) is the unweighted multiplicity in this exact same roster. By \(|L(D)|\le N(D)\), ordinary rank-two Parseval gives
\[
 \mathbb E_{\lambda\in\mathbb F_p^2}
        \left|\sum_{(P,Q)\in\mathcal W}
                 w(P,Q)e\big(\lambda\cdot(r(P)-r(Q))/p\big)\right|^2
       =\sum_D|L(D)|^2\le 4n^4B^4 W_* .
\]
If \(W_*\ge n^{4+\delta-o(1)}\) and \(B=n^{o(1)}\), a typical direction thus suppresses this **new raw-twisted sum** by \(n^{-\delta/2+o(1)}\) against \(W_*\), with the same prime, original equations and pre-existing weights. Finitely or subpower-many prescribed weights are simultaneous; a family of \(n^\eta\) weights costs the factor \(n^{\eta/2+o(1)}\) by the square mean and a union bound, giving a saving for \(\eta<\delta\). The weights need not be independent across the shores or nonnegative. There is no claim that a prescribed old direction is typical or that this extra raw phase is equal to the scalar central phase or any of its existing physical neighbours.

## 7. No residue-cap pruning and no extra supplied noncentral stock

Both (9) and the weighted raw twist only need an upper bound on the true pair multiplicity at a fixed vector \(D\). There is a stronger uncoloured estimate that does not discard any overloaded raw residue class. For the original alphabet let \(b_r=\#\{x\in X:x\equiv r\bmod p\}\) and
\[
                         \mathcal B_p=\sum_{r\bmod p} b_r^2 .
\]
Fix a vector \(D\) of the two raw binary sum differences. In the noncentral binary score gate, the residue source–target relation has degree at most four on **both** sides: given either whole residue shore, \(D\) and the two binary score congruences prescribe the other two binary raw sums and scores, each giving at most two ordered residue pairs as before. Ignoring the exact score equality can only increase the multiplicity. With \(m(\mathbf r)=\prod_{i=1}^4 b_{r_i}\), the inequality \(2 m(\mathbf r)m(\mathbf s)\le m(\mathbf r)^2+m(\mathbf s)^2\) on this bounded-degree relation therefore gives
\[
                          N(D)\le 4\mathcal B_p^4.                         \tag{11}
\]
Fixed affine depressions invertible mod \(p\) and prescribed sign changes simply permute the corresponding residue loads. For \(p\asymp n\), each actual nonzero raw difference has \(O(1)\) prime divisors in the dyad at polynomial height. Direct summation and Markov yield \(\mathcal B_p\le n^{1+o(1)}\) on almost every \(p\) without any pointwise cap. Hence both \(E_\square=N(0)\) for the full symmetric gate, and the per-vector multiplicities used with arbitrary weights, are \(n^{4+o(1)}\).

The requirement of noncentral binary score residues loses only \(n^{4+o(1)}\) actual matched octets per good prime and need not come from an independently supplied geometric gate. After depressing the cubic, write the central binary score as zero (or equivalently use its fixed affine offset in the original scores). The two-variable zero-score relation in residues has degree at most three on **both** sides. The same two-term inequality counts at most \(3\mathcal B_p\) actual raw pairs at that central residue. If exactly one binary score is central modulo \(p\), choose its pair on the source, choose the other two source roots freely, then choose the central target pair. The complementary target binary score is fixed as a **true** integer and is noncentral modulo \(p\), hence noncentral in the integers. It has divisor-many realizations. This costs at most \(M^{o(1)}\mathcal B_p^2 n^2\). If both binary scores are central modulo \(p\), ignore their integer conservation and pay \(O(\mathcal B_p^4)\). This reasoning also covers signed alphabets and uses no characteristic-zero restriction requiring the score itself to vanish.

Finally the exact two-block equality stock (zero true difference in the matched block) is \(T_4^2\le n^{4+o(1)}\), regardless of a genuinely central binary integer level. The repeated-root stock at a specified balanced prime is \(n^{4+o(1)}\) typically by the same divisor average for its nonzero true block difference: globally repetitions are \(O(n^{5+o(1)})\), because a cross-shore repeat cancels one matched term, while for a same-shore repeat there are \(O(n^3)\) possible source shores and at most \(O(n^{2+o(1)})\) opposite shores for each integer score. Here the latter bound allows central binary levels, because one fixed binary pair consumes two slots and the two-central case has at most \(O(n^2)\) pair products. Thus when \(T\ge n^{5+\delta}\) with fixed \(\delta>0\), the expected \(T/p\) scale in the genuine **proper**, noncentral matched stock on almost every balanced prime follows from the unpruned Cauchy lower bound. All the §5–§6 conclusions hold for that stock without a raw cap or any secant hypotheses; the application to paired secant menus still requires the decoder's own stated gates. The [uncapped finite check](../experiments/astra63_conservative_native_scatter.py) verifies the actual occupancy-square and central residue interfaces.

## 8. In fact a fixed raw binary sum suffices, without a free projection

The freely selectable direction in §5 is not needed if the requested reading is the raw sum of **one entire prescribed binary block** rather than the total raw sum of both blocks. Keep exactly the same old binary-score match and exclude the same central residues, as paid in §7. For a fixed difference \(d\in\mathbb F_p\) of the first-block raw sums, the first binary source–target residue pair relation has degree at most two **in both directions**, using its score match and its specified raw sum difference. Thus the count of actual first source/target pairs compatible with this \(d\) is at most \(2\mathcal B_p^2\) by the same two-term inequality as (11). Choose the other two genuine source roots in \(n^2\) ways. The other target's exact binary score is now fixed by true conservation and is noncentral modulo \(p\), so it has \(M^{o(1)}\) completions. Therefore the absolute multiplicity for every such \(d\) satisfies
\[
                       N_1(d)\le M^{o(1)} n^2\mathcal B_p^2.               \tag{12}
\]
In particular the one-block residue self-collision energy \(E_1=N_1(0)\) is \(n^{4+o(1)}\) for almost every balanced prime, without a raw cap. Apply (3) with the square-root term controlled by \(E_1\) (variance is \(E_1-W/p\)). For \(W\ge n^{4+\delta-o(1)}\), an arbitrary source-adaptive early menu of \(J\) target **first-block raw sums mod \(p\)** captures a fraction at most \(J/p+\sqrt J\, n^{-\delta/2+o(1)}\). The same works for the other block and any one predeclared recut into two blocks. This does not prove the same exponent for the fixed *total* raw sum of both blocks, which had a different calculation in §4.

There is an unmarked variant on the full scalar stock. If the source and target are not required to match the first binary score modulo \(p\), the specified raw sum of the first target pair allows at most \(\mathcal B_p\) actual choices by Cauchy on the matching residues \(r\) and \(s-r\). The remaining target pair has its exact score fixed by the original equality. In the exceptional case when that score is the genuine integer central level \(\tau_0\) but the first score is not, the first pair instead has \(M^{o(1)}\) choices and the second at most \(O(n)\). If both target scores equal \(\tau_0\), all corresponding source shores have fixed \(c=2\tau_0\); at most \(M^{o(1)}n^2\) source shores and \(O(n^2)\) target shores occur there. This proves \(N_1(d)\le n^{5+o(1)}\) at typical \(p\asymp n\) on the complete unmarked scalar stock. Thus for \(T\ge n^{5+\delta-o(1)}\) one gets the same relative menu saving for this reading even without the old binary match.

## 9. Source-wise absolute cancellation, even with an adaptive source phase

Here is a useful stronger version of §6 valid for either the fixed one-block reading of §8 or the vector in §5. Let \(G\) be the finite additive target group, \(r(Q)\in G\) the selected target reading, and \(a_j(r)\) its histogram in a symmetric row \(j\) of actual matched or unmarked shores. Write \(q_j=\sum_r a_j(r)\), \(E=\sum_{j,r}a_j(r)^2\), \(W=\sum_j q_j^2\). The unmarked rows have index \(c\); the old marked rows have index \((c,v)\). For any prescribed bounded weights on the actual records (zero weights allow a true subroster), define
\[
                Z_P(\lambda)=\sum_{Q\text{ in }P\text{'s row}}
                         w(P,Q)e(-\lambda\cdot r(Q)/p).
\]
For every source \(P\) in row \(j\), Parseval in \(\lambda\) bounds \(\mathbb E_\lambda |Z_P|^2\le\sum_r a_j(r)^2\). The weighted Cauchy choice is to divide each source term by its *actual row mass*:
\[
  \mathbb E_\lambda\left(\sum_P |Z_P(\lambda)|\right)^2
   \le W\sum_j\frac1{q_j}\sum_{P\text{ in }j}\mathbb E_\lambda |Z_P(\lambda)|^2
   \le W E.                                                               \tag{13}
\]
There are exactly \(q_j\) actual sources in the row, cancelling the denominator. Empty rows are omitted. In particular any unit or bounded source prefactor can be chosen **even after** observing \(\lambda\) and the full source; the absolute sum already dominates every such choice. This does not allow altering the target-dependent weights after choosing \(\lambda\). A family of \(J\) preselected weight systems is simultaneous with square-mean cost \(J\). For weight systems depending on a true real angle, one may average (13) over any predetermined probability measure on those actual angles and choose one common \(\lambda\) for its mean-square suppression. These statements are relative to the full \(W\), or to a subroster of comparable mass; a much smaller subset does not inherit its own \(W\) on the right for free.

Combining (13) with (12) yields \(n^{-\delta/2+o(1)}\) suppression in the total of *per-source absolute* target-phase sums at typical native phase \(\lambda\), with the same old matched stock from a true \(n^{5+\delta}\) excess, or likewise on the complete original stock by the unmarked variant. No relationship with an unrelated scalar phase is presumed.

## 10. A literal mixed scalar read from small genuine integer translations

The one-block raw phase does have the following exact mixed scalar interpretation, which is **not** an identification with an old scalar neighbour. On each actual record define \(d(h)\) to be the first binary score difference when its four original raw arguments are evaluated instead at \(x+h\), with the same fixed \(f\) for all of them; \(d(0)\) is its original true difference. For every pair of integer translations \(h_1,h_2\), direct expansion gives
\[
             d(h_1+h_2)-d(h_1)-d(h_2)+d(0)=6a h_1 h_2 D_1,
\]
where \(D_1\) is now the **integer** first-block raw sum difference. The quadratic and constant terms cancel because the same two-root block is assessed on each shore. No conservation identity is imposed after translation, and none of the translated arguments is claimed to lie in \(X\).

Suppose a previously selected true real angle is \(\theta=b/p^3+\xi\), \(p\nmid6ab\), \(p\asymp n\), \(|\xi|\le n^{-5+o(1)}\). Put \(h_1=p,\ h_2=pj\). The mixed score difference evaluated at this **same** angle has the raw phase \(e(6abjD_1/p)\) with pointwise error \(O(|\xi|p^2jM)\); it is an exact phase identity at \(\xi=0\). If the native stock size is \(W\ge n^{4+\delta-o(1)}\) with \(0<\delta<1\), fix \(0<\epsilon<\delta/5\). Rank-one (13) shows that fewer than \(n^{1-\delta+2\epsilon+o(1)}\) values of \(\lambda\) fail the \(n^{-\epsilon}W\) suppression threshold. Hence some genuine integer \(1\le j\le n^{1-\delta+3\epsilon}\) works, since its images \(6abj\bmod p\) are distinct. Both translations are \(o(M)\) at critical height, and the phase error at the original true angle is \(n^{-\delta+3\epsilon+o(1)}\), smaller than the desired threshold. This gives suppression of the prescribed weighted original records by a literal mixed translated-score read, even after source-wise unit prefactors. It is not a claim about \(d(h)\) alone, about the scalar original \(H\) at a single neighbouring angle, or about a bound for its unmodified central winner.

The [fixed-block finite check](../experiments/astra63_conservative_native_scatter.py) verifies the genuine multiplicity, arbitrary cross-shore signed weights, owner-wise Cauchy–Parseval, and the true integer mixed score identity at \(p^3\), without resampling original octets.
