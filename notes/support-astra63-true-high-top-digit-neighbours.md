# True high neighbours across the next digit of a typical prime power

**PROVED near-sixth, low-fold supply.** Let \(X\) consist of \(n\) actual roots of polynomial height, \(S=f(X)\) for a fixed integral cubic, and assume \(|kS|\le n^{2+o(1)}\) for every fixed \(k\). Let \(F(\theta)=\sum_{x\in X}e(\theta f(x))\), where \(e(t)=\exp(2\pi it)\). Fix \(h\ge1\) and \(\beta>0\) with \(h\beta<2<(h+1)\beta\). For almost every \(p\asymp n^\beta\), fix **any one actual angle** \(\theta\) satisfying \(|F(\theta)|\ge n^{1-o(1)}\). Then at this same prime there exist
\[
                  n^{(h+1)\beta-2-o(1)}
\]
different **nonzero** top digits \(b\bmod p\), each with an actual lift \(a\bmod p^h\) for which
\[
                       |F(\theta+(b+pa)/p^{h+1})|\ge n^{1-o(1)}.           \tag{1}
\]
The top-digit population contains a subset of the same exponent with subpower doubling, even if its elements are read as integers in \([0,p)\). This does not assert a contiguous interval of digits, an a priori list of target secant parameters, or any estimate of the unrestricted scalar eighth moment.

## 1. Actual shift coefficients and two nested averages

Write \(T_{2j}=\int_{\mathbb T}|F|^{2j}\). The [general cubic fourth-moment estimate](https://github.com/Su-long-ai/math/blob/148273d1779039f23f6dedbeafb76dcccb64e07f/checkpoints/original-cubic-image-fourth-and-global-eighth-saving.md) gives \(T_4\le n^{2+o(1)}\), hence \(T_8\le n^{6+o(1)}\). For \(Y=2S\), Cauchy gives \(|Y|\ge n^4/T_4=n^{2-o(1)}\), with matching low-fold upper. On the same full-density set of primes, the [typical prime-power theorem](https://github.com/Su-long-ai/math/blob/61206379cf31c04c4ea4a6433dd260dd6b8e8998/checkpoints/original-typical-prime-powers-by-physical-extrapolation.md) applied to \(Y\) at both powers yields
\[
 |(kY-kY)\cap p^h\mathbf Z|\le n^{2-h\beta+o(1)},\qquad
 |(kY-kY)\cap p^{h+1}\mathbf Z|\le n^{o(1)}                                  \tag{2}
\]
for the finitely many fixed orders \(k\) below. This follows by adding one true representative of each occupied score class to each kernel element in (2), using ordinary low-fold growth, not replacing any roots.

Let \(W_D\) count the actual ordered four-against-four tuples with true score difference \(D\), so \(|F(\varphi)|^8=\sum_D W_D e(\varphi D)\). By Cauchy, \(W_D\le W_0=T_8\) for every \(D\). Put \(q=p^h,\ q'=p^{h+1}\) and
\[
 L_h(\varphi)=\frac1q\sum_{a\bmod q}|F(\varphi+a/q)|^8
             =\sum_{q\mid D}W_D e(\varphi D).
\]
In particular \(L_h(\varphi)\) is nonnegative, and \(L_h(\theta)\ge |F(\theta)|^8/q=n^{8-h\beta-o(1)}\). Set \(C_0=n^{8-h\beta}\), \(B_0=n^{(h+1)\beta-2}\). For the \(p\) children \(U_b=L_h(\theta+b/q')\), (2) and \(W_D\le T_8\) show
\[
 0\le U_b\le C_0 n^{o(1)},\qquad
 \sum_b U_b=pL_{h+1}(\theta)\le B_0 C_0 n^{o(1)}.                            \tag{3}
\]
As a function of \(b\), its discrete Fourier coefficients are the sums of \(W_D e(\theta D)\) over \(D/q\) in a fixed class modulo \(p\). There are at most \(n^{2-h\beta+o(1)}\) such classes, including possible cancellations within a class. Parseval in \(b\) and Cauchy bounding the square of the sum of these **complex** coefficients give
\[
                   \sum_b U_b^2
                \ge \frac{p\,L_h(\theta)^2}{n^{2-h\beta+o(1)}}
                \ge B_0 C_0^2 n^{-o(1)}.                                   \tag{4}
\]
There is no false-lift assumption on the modulo-\(p\) coefficient classes. By (3), terms below a sufficiently small subpower multiple of \(C_0\) account for at most half of (4). Using the individual upper bound in (3) for the others proves that at least \(B_0 n^{-o(1)}\) different \(b\)'s have \(U_b\ge C_0 n^{-o(1)}\). Omitting \(b=0\) does not affect the exponent.

For a fixed such child, the fourth-moment grid sum satisfies
\[
 \sum_{a\bmod q}|F(\theta+(b+pa)/q')|^4\le n^{4+o(1)} .
\]
Indeed its true coefficients are pair-against-pair shifts, each bounded by \(T_4\) by Cauchy; retain only the \(q\)-multiples and use the first bound of (2), with the factor \(q\) for the unnormalized grid sum. The eighth-moment grid sum is \(qU_b\ge n^{8-o(1)}\). Dividing these two inequalities gives one true peak (1), and the fourth bound also proves that each \(b\) has at most \(n^{o(1)}\) such high-amplitude lifts \(a\).

## 2. Small doubling of genuine winning digits

Choose a sufficiently slowly vanishing exponent for the level defining
\(\Lambda=\{\lambda\bmod q':|F(\theta+\lambda/q')|\ge n^{1-o(1)}\}\), so it includes the peaks already obtained. The fourth grid bound now for \(q'\), using the second part of (2), gives \(|\Lambda|\le B_0 n^{o(1)}\). Hence \(|\Lambda|=B_0 n^{\pm o(1)}\).

For actual pair-scores \(y\in Y\), write \(r_2(y)\) for their multiplicity and project the complex mass \(n^{-2}r_2(y)e(\theta y)\) modulo \(q'\) to a vector \(\mu\). Its unnormalized discrete Fourier transform satisfies \(\widehat\mu(\lambda)=F(\theta+\lambda/q')^2/n^2\), up to the immaterial sign convention. Since the \(q'\)-fibres of \(Y\) have size \(n^{o(1)}\) by (2), the projected \(\ell^{4/3}\) norm satisfies
\[
 \|\mu\|_{4/3}^4\le n^{-8+o(1)}\|r_2\|_{4/3}^4
      \le n^{-8+o(1)}\|r_2\|_1^2\|r_2\|_2^2\le n^{-2+o(1)}.
\]
Weight \(1_\Lambda\) by the conjugate phase of \(\widehat\mu\) on its support. Hölder, Parseval, and discarding phases in the fourth power of the dual Fourier sum give
\[
      (n^{-o(1)}|\Lambda|)^4
        \le \|\mu\|_{4/3}^4 q'\,E(\Lambda).
\]
Consequently \(E(\Lambda)\ge|\Lambda|^3 n^{-o(1)}\). Balog–Szemerédi–Gowers in \(\mathbb Z/q'\mathbb Z\) gives \(\Lambda'\subseteq\Lambda\) with \(|\Lambda'|\ge B_0 n^{-o(1)}\) and \(|\Lambda'+\Lambda'|\le|\Lambda'|n^{o(1)}\). The projection to \(b\bmod p\) has fibres of size at most \(n^{o(1)}\) by §1. Thus its image also has \(B_0 n^{-o(1)}\) vertices and subpower doubling. Actual least nonnegative representatives in \([0,p)\) have the same scale: each residue of their two-sums has at most two physical lifts.

This doubling statement concerns a **subset** of actual high winners with labels \((b,a)\) attached. It does not change the true input, conflate \(\theta\) with an arbitrary rational representative, or assume that the winning positions form a short interval.

## 3. Native binary marks on the same scores, if wanted

At the same typical \(p<n\), let \(F_{2,t}\) be the true binary score sum restricted to \(t\bmod p\), and \(K_p(\varphi)=\sum_t |F_{2,t}(\varphi)|^2 |F(\varphi)|^4\). Then \(K_p(\varphi)\ge |F(\varphi)|^8/p\) by Cauchy, so all peaks in (1) give genuinely high binary-marked amplitudes too. Write \(W^{\rm mark}_{D,p}\) for its actual nonnegative Fourier coefficients. The central coefficient is \(\sum_{v:p\mid v}r_{2,2}(v)^2\), where \(r_{2,2}(v)\) counts true two-against-two pairs of scores of difference \(v\). The \(v=0\) term is \(T_4^2\); each other polynomial-height \(v\) meets only \(O(1)\) primes in this dyad, so \(W^{\rm mark}_{0,p}\le n^{6-\beta+o(1)}\) for almost all such \(p\), and positivity of \(K_p\) bounds every \(|W^{\rm mark}_{D,p}|\) by that.

The true, positive average at the same angle is
\[
 \sum_{q\mid D} W^{\rm mark}_{D,p}e(\theta D)
          =q^{-1}\sum_{a\bmod q} K_p(\theta+a/q)
          \ge n^{8-(h+1)\beta-o(1)}.
\]
Thus (2) and the coefficient cap give \(n^{2-h\beta-o(1)}\) different nonzero true score shifts \(D\in q\mathbf Z\), each carrying \(n^{6-\beta-o(1)}\) marked tuples and \(\Re e(\theta D)\ge n^{-o(1)}\). This is physical shifted-score stock, **not** an assertion that the same tuples have original difference zero. At each such shift the tuples with an actual repeated root are at most \(O(nT_6)=n^{5+o(1)}\), since fixing the repeated true root leaves six slots and \(T_6\le T_4^{1/2}T_8^{1/2}\). Thus the shifted result also holds on actual proper tuples. For choices of \(h\) with \((h+1)\beta>2\) but \(\beta\ge1\), the binary-marked comparison uses a different diagonal exponent, and is not claimed here.

The remaining missing step is a true parameter/receiver supply on original difference zero, or a relation tying the new genuine top-digit structure to the original third-point secant geometry. No nonzero score shift is substituted into the unshifted ledger.
