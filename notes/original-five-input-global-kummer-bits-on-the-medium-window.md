# Global arithmetic bits remain dispersed even on the actual medium-prime event

**Unrestricted eighth moment OPEN.** Assume the same hypothetical positive excess and genuine symmetric exact-score stock as in the [medium-prime CM theorem](https://github.com/Su-long-ai/math/blob/d14ba23dd85c7587d685c020e6b63805f002bdd5/notes/original-medium-prime-cm-permutation-and-single-integer.md): \(T=\sum_s U_s^2\ge n^{5+\delta}\), \(W=\sum_s U_s\le n^4,\ U_s=\sum_{E \text{ on }s}w_E,\ 0\le w_E\le1,\ M\le n^C\). Write \(L=M^{o(1)}\). Let \(I(E,F)=I_m\) be the one unreduced, globally readable integer for the fixed, bounded multiplier in that result. Exclude its exact zero and the already paid fixed charts, not a different pair of roots. The same conclusion holds for the [fixed affine numerator](https://github.com/Su-long-ai/math/blob/7022d2dd7c7e444059ca2acf9208bbe56aa0c160/notes/support-affine-cm-full-integer-sixth.md) with the corresponding four-site codegree. The usual power-rank/elliptic inputs are needed only for the actual squareclass codegree, not a field independence assumption.

**Conclusion: a genuine almost-full excess exponent.** Fix ANY nonnegative physical mask \(0\le B(E,F)\le1\), independent of the measuring probes below, retaining mass \(T_B\ge cT\). In particular this may be the *pair-dependent indicator of the actual medium-prime event*, with its own varying set of primes. Fix a lower colour \(r(F)\) with at most \(b\le n\) values on each level, e.g. one actual lower root. For \(0<\delta\le1\), \(0<\eta<\delta\), there are
\[
       k=\left\lfloor(\delta-\eta)\log_2 n\right\rfloor
\]
polynomial-height odd integers \(d_1,\ldots,d_k\) giving explicit global quadratic characters \(\Psi_{d_i}\) on **the same integer** \(I\). Write \(G=\{\pm1\}^k,\ K=2^k\). Under the actual probability \(w_Ew_FB(E,F)/T_B\), the joint law of
\[
  \left(E,r(F),\ \pi_{E,r(F)}
       \left((\Psi_{d_i}(I(E,F)))_{i=1}^k\cdot{\bf v}(F)\right)\right)
\]
is within \(O_c(n^{-\eta/2+o(1)})\) in total variation of the actual marginal law of \((E,r(F))\) times uniform measure on \(G\). This holds **simultaneously for all** lower sign-vector functions \({\bf v}\) and all permutations \(\pi_{E,r}\) of the entire output alphabet, chosen *after* seeing the probes. Equivalently the conditional output given the four true upper roots and the fifth lower root is close to uniform **on average over those five inputs**, not for each individual row. The fifth-root colour is fixed and the edge mask cannot adapt to the probes. The indices \(d_i\) need not be prime. All can even lie in one specified invertible progression modulo \(8P\), for a predetermined positive odd \(P\) of polynomial height; the responses at the prime factors of \(P\) can thus be prescribed compatibly in advance. 

This is a lower bound on how much nonlocal information is still present after the actual prime contacts, not an upper bound on the dispersed labels or a claim that local angular characters are random.

## 1. An implementable no-zero probe, not a random-oracle sign

For positive odd \(d\) put
\[
 \Psi_d(z)=\prod_{p^e\parallel d}
   \left(\frac{z p^{-v_p z}\bmod p}{p}\right)^e,\qquad z\in\mathbb Q^\times .
\]
This gives an honest nonvanishing homomorphism through rational squareclasses and agrees with the ordinary Jacobi symbol for integral \(z\) coprime to \(d\). Removing the valuation is essential: assigning zero when a measured prime divides the argument would not give a bit vector on every original marked edge. Do not conflate this corrected probe with an ordinary Dirichlet character on nonunits.

Let \(u\) be a signed squarefree representative of a class of polynomial height, in particular any four-corner product used below. Take \(d\) uniformly to \(M^A\) in \(a\bmod 8P\), \((a,8P)=1\). For \(u\) with a prime outside \(2P\), and for any fixed \(J\), choose \(A\) sufficiently large in terms of \(J\) and the fixed height exponents. Then uniformly
\[
                  |\mathbb E_d\Psi_d(u)|\le M^{-J}.
\tag{1}
\]
Indeed split each \(d=h t\) by putting every power of a prime dividing \(u\) in \(h\). Here \((t,2u)=1,\ (h,8P)=1\), and \(t\equiv ah^{-1}\bmod 8P\). The unit part in \(h\) is a fixed sign; on \(t\) the symbol is the ordinary quadratic character of the fundamental discriminant of \(u\). See [Zagier, Appendix A3, pp. 59–60](https://people.mpim-bonn.mpg.de/zagier/files/tex/UtrechtLectures/UtBook.pdf#page=62). Within the specified progression the sum over one complete period with the coprimality gate is zero: an odd prime dividing \(u\) outside \(2P\) has its nonprincipal Legendre sum by CRT. The incomplete sum is \(O(P|u|)\) by the period bound. There are \(M^{o(1)}\) possible \(h\le M^A\): with \(t_0=\omega(2u)=O(\log M)\), the Euler product over its supporting primes at any fixed exponent \(\zeta>0\) is \(\exp(O_\zeta(1+t_0^{1-\zeta}))=M^{o(1)}\) for \(0<\zeta<1\); Rankin gives at most \(M^{A\zeta+o(1)}\), and \(\zeta\) is arbitrary. Divide by \(\asymp M^A/(8P)\). The exceptional subgroup \(H\) of classes with no outside prime, including the sign, has size at most \(2^{1+\omega(2P)}=M^{o(1)}\) by the elementary divisor bound. For a product of one or more independent probes the bound (1) is no worse, by independence **only of the deliberately chosen probe indices**, not of any original physical labels.

## 2. Histograms of the actual two-neighbor ratios

Choose the \(k\) probe indices independently using §1, and write \(H_d(z)=(\Psi_{d_i}(z))_{i\le k}\) for the vector. For every fixed nonsupported ratio of polynomial-height inputs,
\[
       \Pr\big(H_d(z)={\bf1}\big)=K^{-1}(1+O(k M^{-J})).
\tag{2}
\]
The exceptional subgroup of §1 has at most \(L\) classes. No independence of two different edge labels, two physical primes, or two original shores is used in (2).

Fix one actual level and one lower colour; write \(U=U_s,\ V=\sum_{F:r(F)=r}w_F\). For a fixed **nonexceptional pair** of lower shores \(F,F'\), take all upper shores with both entries nonzero. Give the ratio \(z_E=I(E,F)/I(E,F')\) the real, probe-independent weight \(a_E=w_E B(E,F)B(E,F')\); let \(H(t)=\sum_E a_E{\bf1}_{H_d(z_E)=t}\), \(a=\sum_E a_E\le U\). For each upper anchor \(E\), there are at most \(L\) original \(E'\) whose ratio \(z_E/z_{E'}\) has squareclass supported in \(2P\). This follows by taking the \(\le L\) possible supported classes and using the [four distinct rational sites and the genuine-source squareclass codegree](https://github.com/Su-long-ai/math/blob/d14ba23dd85c7587d685c020e6b63805f002bdd5/notes/original-medium-prime-cm-permutation-and-single-integer.md); the reduced numerator denominator need not be constant between upper shores. The exceptional \(F'\) for a given \(F\) have at most \(L\) choices from overlapping sites. Unary exceptional chart rows are excluded as in that receiver.

Expand the histogram collision count, including repeated anchors, and subtract its **own** uniform center \(a^2/K\). Since \(a_E\le1\), (2) gives
\[
 \mathbb E\sum_{t\in G}(H(t)-a/K)^2
        \le L U + O(kM^{-J}U^2/K).
\tag{3}
\]
Consequently the expected **maximum** deviation of any one bin from \(a/K\) is \(O(L\sqrt U)\), for \(J\) sufficiently large (use \(U\le n^4\le M^4\)). Thus this applies to a bin that an adversary chooses after seeing all probes.

## 3. Conditioning on the real five-input marginal; recovering the entire excess exponent

For any lower correction \({\bf v}\) let the genuine histogram at *each actual upper row* and colour be
\[
 m_{E,r}(t)=\sum_{F:r(F)=r} w_F B(E,F){\bf1}_{H_d(I(E,F)){\bf v}(F)=t},
 \quad M_{E,r}=\sum_{F:r(F)=r}w_F B(E,F).
\]
The common deterministic center is the actual \(M_{E,r}/K\); it is not a reassigned copy of the whole \(V/K\). Expanding the squared distances gives
\[
 \sum_E w_E\sum_t(m_{E,r}(t)-M_{E,r}/K)^2
 =\sum_{F,F'} w_Fw_{F'}\sum_E a_E
  \left[{\bf1}_{H_d(z_E)={\bf v}(F')/{\bf v}(F)}-1/K\right].
\]
Zero entries on an edge are removed by its mask. On each nonexceptional lower pair bound the inner excess by the maximum deviation in (3); on each exceptional pair bound by \(U\). Thus the left side is bounded **for all corrections** by one and the same nonnegative random envelope with expectation at most
\[
                     L(\sqrt U\,V^2 + U V).
\tag{4}
\]
The last term includes the diagonal and is not treated as random. Cauchy in the \(K\) output bins and the upper weights bounds the sum over \(E\) of the weighted absolute histogram discrepancies in this block by the square root of \(KU\) times the square root of this envelope. Summing this estimate over all actual levels and colours, taking expectation and applying Jensen yields the following bound for the expected *supremum* joint total variation, valid for any \(T_B>0\):
\[
 \mathbb E\,\sup_{\mathbf v,\pi}d_{\rm TV}
 \le L\frac{\sqrt K\,T}{T_B}
 \left[(W/T)^{1/4}+\sqrt{bW/T}\right].
\tag{5}
\]
Indeed the two unnormalized sums are \(\sum_s U_s^{7/4}\le W^{1/4}T^{3/4}\) and \(\sum_s U_s\sum_r\sqrt{V_r}\le\sqrt b\sum_s U_s^{3/2}\le\sqrt b W^{1/2}T^{1/2}\). Arbitrary upper permutations of bins preserve the distance from the conditional uniform distribution. Select a single global probe list with at most the expected bound; no per-level choice of indices has been made.

For \(b\le n,\ T\ge n^{5+\delta}, W\le n^4\), the two bracket terms are at most \(n^{-(1+\delta)/4}\) and \(n^{-\delta/2}\). The latter dominates for \(\delta\le1\). This gives the assertion, including its explicit \(n^{-\eta/2+o(1)}\) error. A thinner predetermined mask with \(T_B\ge Tn^{-\theta}\) still allows \(k<(\delta-2\theta-o(1))\log_2 n\) with slack. In particular a sufficiently cheap known deep angular branch can be retained. Neither the signed kernel's own fourth moment nor a generic square edge-count estimate alone yields this conditional near-full exponent: (3) averages the *real lower-pair ratio histogram* before paying the actual lower diagonal in (4).

Even when the medium-prime event has positive physical density and its known local companion is perfectly predictable on the marked branch, these **other, global measurements** have polynomially many almost uniform outputs conditional on the actual five inputs, even after arbitrary whole-lower-shore sign corrections. The original energy has not been disproved merely because the five-input forecast would now need this many names. A genuine upper on the names, or an inconsistent positive prediction of these exact outputs, is missing. The conclusion assumes excess; it does not exhibit excess on any set. [Exact arithmetic and true-root regression](https://github.com/Su-long-ai/math/blob/a31fc2b51583ed02c3062366bff8989cae376a07/experiments/original-kummer-jacobi-masked-sketch.py) checks nonunit sign multiplicativity, CRT progression cancellation, signed fourth moments on mixed masks, the corrected Walsh identity, and direct equality of the conditional five-input histogram expansion with probe-adaptive lower corrections.