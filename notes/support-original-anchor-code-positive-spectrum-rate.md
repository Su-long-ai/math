# A positive-spectrum and collision-variance upgrade for the actual early anchor code

This quantitative successor to [185efdaa](https://github.com/Su-long-ai/math/blob/185efdaa/checkpoints/original-early-raw-anchor-code-on-native-crossed-signals.md) uses the same original proper \(p\)-marked rows, fixed real anchors, and owner-adaptive selected words. It does not pick a winning \(d(p)\) after seeing the anchors and does not give the unrestricted eighth-moment upper.

Use the original polynomial-height fixed-excess window \(n^{1-\delta+\eta}\le P\le n^{1+\delta-\eta}\), \(0<\eta<\delta\le1\), split cubic-character primes \(p\asymp P\), and the actual ledger size \(W_*\gg T/p\) from the cited result. Write \(D_U\) for a true source owner's number of targets, \(W_*=\sum_U D_U\), and \(K_0=LB^2\) for the pointwise count of targets with any one prescribed target-slot score residue. Enlarge its constant to allow any of four slots. As in the original proof there are at most \(n^4\) owners and \(\beta=K_0n^4/W_*\le n^{-.8\eta}\). Fix an allowed list of \(\le n^{\eta/100}\) complex tests of absolute value at most one per prime **before** selecting anchors.

**Rate.** The conclusions of 185efdaa hold with \(J=81^r\) and \(r=\lfloor\eta\log n/(20\log81)\rfloor\) (or any smaller positive fixed fraction), a power-small error relative to \(W_*/J\), simultaneously over all source-adaptive words, the test list, all \(3^r\) additive digit vectors, and all \(4^r\) single-slot schedules. The anchor tuple is the same physical tuple before the prime choice, with distinct original letters. Slots varying by digit give genuinely distinct *vector* translations; their sum gives the injective scalar digit sum, but a general vector translation is not a single scalar shift.

## 1. Completion against the actual two-root law, not a uniformization assumption

Sample an early anchor \(z=f(a)-f(b)\) using independent uniform physical \(a,b\in A\). With unnormalized finite Fourier convention on \(\mathbb F_p\), its residue law satisfies exactly
\[
  \widehat{\sigma}(t)=|F(t/p)/n|^2\ge0,\qquad
  \sum_t|\widehat\sigma(t)|=p\sigma(0),\qquad
  \sigma(z)\le\sigma(0).
\]
The last inequality is shift Cauchy on the true raw score histogram. Distinct actual integer score differences have only boundedly many bank prime divisors. In particular, the standard exact/nonzero split of \(f(a)-f(b)\) and Markov give
\[
 \sigma(0)\le n^{\eta/100+o(1)}(n^{-1}+P^{-1})
\]
off a power-small bank fraction, since the exact equality has \(O_f(n)\) witnesses and the average nonzero modular count is \(O(n^2\log P/P)\). The original two-anchor collision argument simultaneously gives \(C_\sigma=p\|\sigma\|_2^2\le n^{\eta/20}\).

Let \(K(z)\) be a nontrivial cubic character of a genuinely noncube rational function of a fixed number of linear factors, with an optional additive factor \(e_p(a z)\). Extend by zero at the finitely many required holes. At **every** additive frequency the complete Fourier transform has magnitude \(O(\sqrt p)\) by the bounded-conductor Weil estimate: adding a linear additive polynomial leaves the tame nontrivial Kummer part, and any remaining nonconstant linear AS part is wild at infinity. Therefore
\[
     |\mathbb E_\sigma K|
       \le C\sqrt p\,\sigma(0)=:\epsilon
       \le n^{-.48\eta}
\]
for large \(n\) in the full window (enlarge the constant or weaken \(.48\) without affecting the result). This uses the complete nonnegative additive spectrum of a **true difference law**. It would not follow for an arbitrary anchor law of similar collision norm. In particular, this line does **not** claim the same square-root Fourier bound for a purely additive kernel, which has a single large Fourier coefficient.

## 2. Collision variance of all physical words at once

Fix a source \(U\) and two different targets \(V,V'\) whose four target score residues are disjoint from each other. Both targets already have score residues disjoint from the source's four residues. The count of exceptional pairs (including diagonal \(V=V'\)) at this \(U\) is \(O(K_0D_U)\): for each reference \(V\), there are only \(O(K_0)\) targets sharing any designated residue in any target slot.

For one anchor, the equality of the **four character letters** between \(V,V'\), on units, is a \(1/81\)-weighted sum of its 81 characters. Source factors cancel in each ratio. Every nonzero character mode has a unique residue in one of the two disjoint target sets with nonzero order modulo three. Hence that rational quotient is genuinely noncube, with or without a simultaneous additive phase. Write \(a=b_j(\delta_{i(j)}(V)-\delta_{i(j)}(V'))\) for the additive slope at this digit. The actual one-anchor covariance kernel is
\[
   \mathbb E_\sigma[1_{\text{valid common word letter}}\ e_p(az)]
      =\frac1{81}\widehat{\sigma}(a)+O(\epsilon/81).
\]
Here 81 is fixed, so the completion constant may absorb it. For the principal character term, replacing the 12 or fewer unit holes by the full law costs \(O(\sigma(0))\), absorbed as written. Independence of the \(r\) physical pairs multiplies these factors. The resulting entire equal-word kernel is
\[
     J^{-1}\left(\prod_j\widehat\sigma(a_j)+O(r\epsilon)\right),
\]
because \(0\le\widehat\sigma\le1\) and \(r\epsilon=o(1)\). This signed formula applies to the common-word covariance for arbitrary allowed whole-octet test weights; these were fixed independent of the anchors.

For a principal digit vector, \(\widehat\sigma(0)=1\) in every factor. Let \(T_\omega\) denote the weighted sum on owner \(U\)'s selected valid word \(\omega\) and \(T_U\) the full test sum there. Pair expansion and subtraction of the full \(T_U/J\) give
\[
 \mathbb E\sum_\omega |T_\omega-T_U/J|^2
      \ll J^{-1} r\epsilon D_U^2 + K_0D_U .
\]
Indeed the valid-single-target probability is \(1-O(r\sigma(0))\), and the principal constant cancels in the generic pair contribution. Each exceptional pair has bounded kernel and was counted separately.

For a nonzero digit vector choose one active \(j\). At each fixed \(V\), a specified value of slope \(a_j\) gives one target-slot score residue of \(V'\), so occurs at most \(K_0\) times. By Cauchy and Parseval, the average of its nonnegative \(\widehat\sigma(a_j)\) over \(V'\) is at most
\[
          (K_0 C_\sigma/D_U)^{1/2}.
\]
The other factors are at most one. Thus for the fully modulated within-word sum \(S_\omega\), with no subtracted main term,
\[
 \mathbb E\sum_\omega |S_\omega|^2
   \ll J^{-1}\big(r\epsilon+\sqrt{K_0 C_\sigma/D_U}\big)D_U^2+K_0D_U.
\]
This is the actual use of the raw one-slot cap; it is false to unconditionally replace the active slot by the already marked binary sum, whose slope would always be zero.

Taking maximum over the words before summing over owners, the expected relative adaptive error, divided by \(W_*/J\), is at most
\[
      L_0\left[J\big(r\epsilon+\sqrt{C_\sigma\beta}\big)+J^2\beta\right]^{1/2} .
\]
Here \(L_0\) is an absolute completion constant. To verify the aggregation, use the true owner weights \(D_U/W_*\), Jensen on the square root, and \(\sum_U (D_U/W_*)\sqrt{K_0/D_U}\le\sqrt{\beta}\). There is no union over all owner-dependent word choices.

With the stated \(J\), the bound for each test/digit/schedule is \(O(n^{-.15\eta})\) for large \(n\). The union costs at most \(n^{\eta/100}J^{1/4+\log 4/\log81}\), still leaving more than \(n^{-.1\eta}\) before selecting anchors and Markov losses. Deleting edges meeting any of the actual anchor letters costs \(O(r/n)\) expected physical mass; multiplication by \(J\) is negligible. Unconditioned repeated anchor letters cost \(O(r^2/n)\), so one can condition on all actual letters distinct. Duplicate real lifts are excluded with the same \(5^r\sigma(0)\) test as in 185efdaa (conditional on all but one active anchor). Average over the primes and choose one shared physical tuple, then discard a power-small fraction by Markov. No requirement on small finite test alphabets is inferred.

[Finite transverse regression](https://github.com/Su-long-ai/math/actions/runs/48890869902/job/150356749943) at [pinned source](https://github.com/Su-long-ai/math/blob/6ce6b23211fc12e7a0de33d74bfa9afb133a47b2/experiments/support-original-shared-raw-anchor-code.js): pure and nonpure, 22 original complete scored octets each, actual simple native third intersections leaving both ordered old binary cells. The run verifies positive Fourier spectrum of the complete physical difference-anchor law, exact unit holes, a genuine noncube target quotient, physical lifts moving all individual slots but not the marked sum, and 6561-mode word inversion. The asymptotic estimates here are proved arithmetically, not inferred from that finite regression.
