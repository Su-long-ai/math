# Mixed physical Fourier energy raises the quadratic flattening ceiling

**Unrestricted cubic eighth moment OPEN.** This is a weighted successor to the [actual positive chord-walk flattening](https://github.com/Su-long-ai/math/commit/aec59c882016f95dfc1dedd7ba61e5a5313162a5), not a claim that the walk proves the scalar upper. It uses the *actual* global \(T=T_8(A)\) of the same physical alphabet, and no freely completed finite-field score set.

Keep the injective one-sign tail \(A\), its fixed cubic score \(f(x)\), \(n=|A|\), \(F=\sum_A e(f(x)\theta)\), height \(M\le n^{C_0}\), and the unchanged dominant real band \(\Omega\) of measure \(\mu\), threshold \(V\le |F|<2V\) and \(T_B\ge T/L\). As usual \(L=n^{o(1)}\) may absorb divisor and logarithmic costs. Let \(D\) be the symmetrically ordered true positive coefficient layer of that proof: \(c_d=\widehat{\mathbf1_\Omega/\mu}(d)\), \(d\ne0\), \(\tau\le c_d\le2\tau\), \(W=\sum_{d\in D}r_dc_d\asymp_L V^2\), \(m=\sum_{d\in D}r_d\), \(T_D=\|\sum_Dr_de(d\theta)\|_4^4\asymp_L T\). All implicit subpower losses can be taken uniformly at any fixed convolution length. The statement below assumes the same *hereditary* extraction, \(T_8(B)\le T(|B|/n)^{5+\gamma}\) for all \(B\subset A\), \(0\le\gamma\le1\). The mixed-energy identities themselves need no extremal hypothesis.

## 1. The global mixed-energy price, for sets and true weights

For a finitely supported nonnegative real weight on the ordinary integers \(\rho\) put \(U=\sum_s\rho_s\), \(b_\rho(u)=\sum_{x\in A}\rho_{f(x)-u}\), \(Q_\rho=\sum_u b_\rho(u)^2\), and \(\widehat\rho(\theta)=\sum_s\rho_s e(s\theta)\). Then
\[
 \sum_u b_\rho(u)=nU,\qquad
 Q_\rho=\int_{\mathbb T}|F|^2|\widehat\rho|^2
 \le\min\left\{
 n\|\rho\|_2^2+LU^2,\quad
 T^{1/4}\|\widehat\rho\|_{8/3}^2
 \right\}.
 \tag{1}
\]
The first upper bounds a nonzero actual score difference by \(L\) binary lifts; the second is ordinary Hölder with the full original eighth moment. The latter factor can be bounded by either
\[
 \|\widehat\rho\|_{8/3}^2
 \le\min\{\|\rho\|_2^{3/2}U^{1/2},\ \|\rho\|_2 E_+(\rho)^{1/4}\},
 \qquad E_+(\rho)=\sum_{s_1+s_2=s_3+s_4}\rho_{s_1}\rho_{s_2}\rho_{s_3}\rho_{s_4}.
 \tag{2}
\]
These follow from interpolation with the genuine \(\ell^1\) and \(\ell^2\) norms and with the fourth energy respectively. For an actual set \(X\) of size \(h\), this is \(Q_X\le \min(nh+Lh^2,\ T^{1/4}h^{5/4})\). Even if every difference of \(X\) can be matched by a true difference of the alphabet, this estimate continues to apply; no additive covering assumption on \(X\) is imposed.

Write \(q=8/(5+\gamma)\), \(\sigma=2/q-1=(1+\gamma)/4\). For arbitrary finite nonnegative ordinary-integer arrays \(w,z\), set \(\rho=w^q,\ \xi=z^q,\ U_w=\sum\rho,\ U_z=\sum\xi\). Then the **weighted translated receiver** is
\[
 \sum_{d\in D}r_dc_d\sum_s w_s z_{s+d}
 \ \ll\ L (T/\mu)^{1/4}\sqrt{U_w U_z}
 \left(\frac{Q_\rho}{n^2 U_w}\frac{Q_\xi}{n^2 U_z}\right)^{\sigma/2}.
 \tag{3}
\]
There is one list on each true physical shore. Its entries may depend on the entire chosen \(D,\Omega\) but not on an unobserved same term in such a way that changes the two separate lists. This is not a bound for an arbitrary fitted two-input edge matrix.

Here are the norm details. The extremality on indicators extends to arbitrary \(\ell^q\) weights in \(F\):
\[
 \left\|\sum_{x\in A}v_xe(f(x)\theta)\right\|_8
 \le L T^{1/8} n^{-1/q}\|v\|_{\ell^q(A)} .
\]
Replace coefficients by absolute values via positivity of the eighth-moment expansion. Now truncate weights below \(n^{-2}\|v\|_\infty\) with pointwise error at most \(n^{-1}\|v\|_\infty\); split the rest into \(O(\log n)\) dyads and use Minkowski plus the indicator bound. The singleton extremal inequality makes \(T^{1/8}n^{-1/q}\ge1\), so the pointwise tail costs no extra factor. This also covers weights of arbitrary real size. At translate \(u\), the indicator of \(d=f(y)-f(x)\in D\) retains its actual \(x,y\) kernel with weights \(w(f(x)-u)z(f(y)-u)\); restricting the nonnegative Fourier count cannot increase its fourth Haar norm beyond the norm for all pairs. Since the mean on the same \(\Omega\) tests \(c_d\), restricted Hölder costs \(\mu^{-1/4}\) and the two weighted eighth norms above. Applying Cauchy across \(u\) produces \(\sum_u b_\rho(u)^{2/q}\) and its companion. Interpolation between the two moments in (1) gives \(\sum b_\rho^{1+\sigma}\le(n U_w)^{1-\sigma}Q_\rho^\sigma\), which proves (3). The same proof holds for a prescribed subset of positive true edges, using exactly its original band weights on the left.

## 2. A genuine integer walk can now flatten beyond \(n^2\)

Set \(P(d)=r_dc_d/W\), \(P_j=P^{*j}\), \(a_j=\sum_sP_j(s)^2\) as in the original chord walk, \(\alpha=\log_n m,\ \beta=\log_n T,\ e_j=-\log_n a_j\), and \(K=\sigma/2=(1+\gamma)/8\). Use the exact convolution pairing
\[
       a_{j+1}=\sum_dP(d)\sum_s P_j(s)P_{j+1}(s+d).
\]
As in the main proof, truncating each sequence below \(a_{j+1}/4\) loses at most \(a_{j+1}/4\) each, since its partner has unit total mass. Use (3) on dyadic indicator level sets with size \(h\le4/a_{j+1}\) and apply (1). The \(\ell^2\) normalization is just Cauchy over the logarithmically many levels. In addition to the original recurrence with \(n+a_{j+1}^{-1}\), this gives
\[
 \sqrt{a_{j+1}/a_j}
 \ \ll\ L \left[T^{1/4}a_{j+1}^{-1/4}/n^2\right]^\sigma,\qquad
 e_{j+1}-e_j\ge K(8-\beta-e_{j+1})-o(1).                   \tag{4}
\]
For either input level \(h\) the right-hand bound in (1) is monotone in \(h\) after division by \(n^2h\), so no hidden enumeration of level sizes is needed. Iteration gives
\[
 e_j\ge8-\beta-\frac{8-\beta-\alpha}{(1+K)^{j-1}}-o(1).
 \tag{5}
\]
One can take the stronger of the old and new recurrences at each step. At fixed \(\beta\le6-\epsilon\), the true ceiling of (4) is \(8-\beta\ge2+\epsilon\); some fixed walk length already takes \(a_j^{-1}\) above \(n^{2+c_\epsilon}\). At \(\beta=6+o(1)\) this argument alone does not break \(n^2\). A **lower** bound \(T\ge n^{5+\delta}\) does not permit replacing \(\beta\) by \(5+\delta\) in a stronger ceiling. If using the actual exponent \(5+\delta=\log_n T\), the new value is \(3-\delta\).

There is also a transparent test inside the upper-end gap. For any input \(X\) of size \(h\) and additive defect \(D_X=h^3/E_+(X)\ge1\), (2) improves the Fourier part of \(Q_X/(n^2h)\) by \(D_X^{-1/4}\). Thus failure of flattening at the endpoint on a prescribed heavy layer pairing requires high energy of **both** tested integer supports: a fixed-power defect on either, while \(h\le O(n^{2+o(1)})\), gains a fixed power in that term. This is possible for arbitrary ordinary sets (e.g. intervals); it does not follow from cubic binary multiplicity that the selected layer pair has such a defect.

## 3. Earlier gains on the same positive layer, and the true boundary

On the original positive dyad \(e_2=4\alpha-\beta+o(1)\) because \(P(d)\asymp r_d/m\) and \(T_D\asymp_L T\). The first step of (4) gives
\[
             \alpha\ge \frac{\beta+8K}{3+4K}-o(1).
\]
For \(\gamma=0,\ \beta=5+\delta\) this is \((12+2\delta)/7\), exceeding the old \((17+3\delta)/10\) by \((1-\delta)/70\). If \(v=\log_n V\le1\), Jensen on the unchanged \(\Omega\) gives \(e_3\le6\alpha-\beta-4v+o(1)\) since \(\mu\asymp_L T/V^8,\ \tau\asymp_L V^2/m\). The next step of (4) gives \(e_3\ge 8-\beta-4(2-\alpha)/(1+K)-o(1)\). Combining, one obtains the explicit upper
\[
                         \tau\ll L (V/n)^{4K/(1+3K)} .
\]
For \(\gamma=0\) this exponent is \(4/11\). Thus any fixed-power sub-top scalar amplitude forces this full-excess, positive measured dyad to have polynomially small individual coefficients. No earlier or later finite-field sign is inferred from their values.

The additional mixed energy derives solely from the **actual** global \(T\) and the original physical root overlaps. It does not show a general \(T\le n^{6-\epsilon}\), does not turn an arbitrary near-quadratic energy plateau into a thin affine receiver, and does not bound the number of unrestricted affine shapes. The large near-top branch still requires an arithmetic input about the true cubic alphabet or a different genuine receiver.

[Exact integer regression](../experiments/support-original-weighted-fibre-flattening-beyond-quadratic.js) compares the translated overlap to mixed Fourier constant terms, checks both weighted fourth-power bounds as integer inequalities, and computes an actual two- to three-step ordinary score-walk pairing. All finite examples use genuine integer cubic scores. They verify algebraic inequalities, not the asymptotic extremal hypothesis.
