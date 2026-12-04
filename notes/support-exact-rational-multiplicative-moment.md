# Bounded-height rational multiplicative moments, with the exact CP94 companion retained

**Intrinsic exact-character estimate.** The [actual unpolarized CP94 companion multiplicative derivative](https://github.com/Su-long-ai/math/blob/72398fb0b2415d0c666491804cb1dd354daa0ec4/notes/support-cp94-exact-companion-holonomy.md) has polynomially bounded rational height. Its full exact multiplicative higher moments are bounded at divisor scale by the **actual exact single-label collision mass**, with all original ordered-pair weights retained. On the multiplicative-flatness branch of [the companion-dispersion arithmetic split](https://github.com/Su-long-ai/math/blob/988c7262f38643256e25993e94ddd31ca1d6afda/checkpoints/c01-cp94-companion-dispersion-arithmetic-split.md), this provides a genuine exact fourth-moment gain. It is not a transfer to the old fixed \(q\), and in particular not to the independently polarized walk. The scalar eighth remains open.

## 1. Divisor moment for arbitrary polynomial-height rationals

Take any finite rational multiset with \(\lambda_i\in\mathbb Q^\times\), written in lowest terms with \(|\mathrm{num}(\lambda_i)|,\mathrm{den}(\lambda_i)\le H\), \(H=M^{O(1)}\). Aggregate the actual weights \(b_i\) at exact label \(\lambda\) into \(B_\lambda=\sum_{i:\lambda_i=\lambda}b_i\). Over the compact group of all exact rational multiplicative characters, equip each prime coordinate with independent unit-circle Haar and the real sign coordinate with its two-valued character Haar. For fixed \(k\ge2\),
\[
 \mathbb E_\chi\left|\sum_\lambda B_\lambda\chi(\lambda)\right|^{2k}
 \ \ll_{k,\varepsilon} M^\varepsilon
              \left(\sum_\lambda |B_\lambda|^2\right)^k .
 \tag{1}
\]
This is a statement about exact products of rationals, including large inverse-pair fibres at product one; it does not incorrectly bound every individual product fibre by a divisor function.

Proof: independently assign each prime occurring in the finite set a sign \(\sigma_p\in\{+1,-1\}\). A given \(\lambda\) is compatible when each of its nonzero valuation signs agrees with the assigned prime sign. Its probability is \(\pi_\lambda=2^{-\omega(|\mathrm{num}\lambda|\mathrm{den}\lambda)}=H^{-o(1)}\), since the product of \(m\) distinct primes is at least \(m!\). The original character polynomial is exactly the expectation of those supported on compatible labels with their coefficients multiplied by \(1/\pi_\lambda\). For each fixed mask, invert the character coordinates whose \(\sigma_p=-1\); Haar is unchanged. Every compatible rational monomial now has nonnegative exponents. The new signed integer label is \(\mathrm{sign}(\lambda)|\mathrm{num}\lambda|\mathrm{den}\lambda\), of modulus at most \(H^2\). It is injective in the compatible set because the mask records every nonzero valuation's sign. For signed integer labels \(z\) the product of \(k\) such labels has at most \(2^k d_k(|z_1\cdots z_k|)=H^{o(1)}\) named ordered factor tuples. Cauchy and exact product orthogonality therefore bound the \(2k\)-norm of each masked sum by \(H^{o(1)}\) times its coefficient \(\ell^2\)-norm. Take Minkowski in the mask expectation and then Jensen; the expected squared coefficient norm is
\[
 \sum_\lambda |B_\lambda|^2/\pi_\lambda
 \le H^{o(1)}\sum_\lambda |B_\lambda|^2.
\]
This proves (1). Only the finite prime support of the original rationals is needed. No independence of original row coefficients or multiplicative labels was imposed.

If a **genuinely independent** tester-prime bank \(\mathcal P\) of size \(B\) with \(\min q\ge n^\sigma\), \(\sigma>0\) fixed, measures those same fixed actual values and weights, discard the nonunits at each \(q\). Then the average full finite group \(2k\)-moment is bounded by the right of (1) plus
\[
 O_{k,\sigma}(L/B)\left(\sum_i |b_i|\right)^{2k}.
 \tag{2}
\]
For nonnegative weights this follows by expanding all factors and separating genuinely exact equalities from the false congruence cases: a nonzero exact difference of two \(k\)-fold products attaches only \(O_{k,\sigma}(1)\) such primes by its reduced numerator and the same polynomial height. For complex weights use their absolute coefficients for this estimate (and aggregate absolute weights on the right). This proof keeps the same weights at every tester, allowing additional pointwise zero masks; it does not apply when changing the prime changes the center, leaves, or original positive support.

## 2. What this gives on the retained CP94 same-record pairs

Let \(w_s\ge0\) be the weights of the actual ordered pairs on a fixed heavy first-port derivative cohort, \(W=\sum_s w_s\). Suppose their **actual** finite-\(q\) companion \((z_s,m_s)\) has weighted joint collision at most \(L K^{-\delta}W^2\), and its additive support has size at most \(K^{\delta/2}\). Cauchy in the first label gives
\[
 \sum_{m\in\mathbb F_q^\times}\left(\sum_{s:m_s=m}w_s\right)^2
 \le K^{\delta/2}\sum_{z,m}\left(\sum_{s:(z_s,m_s)=(z,m)}w_s\right)^2
 \le L K^{-\delta/2} W^2 .
\]
The exact rational \(c_\times^{\mathbb Q}(s)\) constructed in the cited note reduces to \(m_s\), with no ambiguity and no change to these weights. Its exact buckets refine the reduced buckets and thus obey the same collision upper. Formula (1) at \(k=2\) yields \(L K^{-\delta}W^4\) for the exact character fourth. If the available CP94 hypothesis is only **unweighted** joint collision on \(K\) pairs, the valid substitution multiplies the normalized \(\ell^2\) bound by \((w_*K/W)^2\), and hence the fourth bound by \((w_*K/W)^4\), with \(w_*=\max_s w_s\). Neither a uniform ratio nor a successfully paired positive dyad may be assumed merely from having the unweighted hypothesis.

The exact fourth estimate is meaningful only on the same unpolarized ordered pair family. Native \(q\) was already used to obtain these physical pairs and is not an independent tester for (2). Conversely one cannot average an exact character twist and assert that the original lower, which did not observe that character, remains. This rules out both “subtract the native principal mode” and “average over an independent auxiliary prime” as unbudgeted next steps. The possible splice would need a truly already-retained independent tester, or an exact-character moment on the actual target form of the proof, not on an invented substitute.

## 3. Complement to the preceding rooted decoder

The [shared-head receiver, §3](https://github.com/Su-long-ai/math/blob/830da282f47899dddc76ed691f594e278b2c776a/notes/support-cp94-shared-port-receiver.md#3-actual-cp94-continuation-and-a-cheaper-two-additive-receiver) does not even need the new upper score once both first-port relative labels are known. Its true left chord \((a',c')\) is first read at finite cost on the live chart. The actual common **exact** level \(t\) then says
\[
 f(b')-f(d')=t-(f(a')-f(c')).
\]
On the strict nonzero-score/root-private sector this is a genuine nonzero exact binary difference (a zero would require the old scored-alias lane). Its physical lifts cost \(L\) by the usual cubic divisor bound. Thus fixed \(t\) and the true full left label alone give \(O(L)\) complete outer lifts in the original \(q\)-injective bank, with no need to tag the second upper score or use an erroneously complementary port identity. This is only a rooted decode; it does not itself bound the number of distinct first outer records carrying an exact translation.

[The finite regression](../experiments/check_support_exact_rational_multiplicative_moment.py) checks all sign-mask reconstructions, injectivity into signed integers, and the exact-vs-native independent-bank false divisor accounting for an explicit rational multiset.
