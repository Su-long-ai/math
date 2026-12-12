# A weighted native variational gap on actual cubic-completion kernels

**Unrestricted weighted structural condition, not the fifth-scale upper bound.** The quadratic variation works on every positive support, with no small doubling, selected amplitude band, root regularity, or compactness assumption. For the native mixed norm the regularizing floor retains the original nonzero score-lag stock at a maximizing weight. This establishes a new uniform signed/Markov gate, not a lower at a usable common coherent mode.

Let \(p_0=8/5\), \(A\) be any finite actual alphabet, and \(F_w(\theta)=\sum_{x\in A}w_x e(f(x)\theta)\). Let \(T(w)=\int_{\mathbb T}|F_w|^8\). The Fourier conservation expansion has nonnegative coefficients in the eight weight slots (four conjugated), hence \(T(z)\le T(|z|)\) for complex weights. Thus a nonnegative maximizer of \(T(w)/\|w\|_{p_0}^8\) is also a maximizer against complex perturbations. Select its positive support and normalize \(\sum_x w_x^{p_0}=1\). On this support write \(\pi(x)=w_x^{p_0}\) and \(F=F_w\). If an indicator violates the target by a fixed power, the maximizing ratio is at least as large; this need not preserve the original indicator weights.

## 1. Opposite-slot transition kernel and the exact \(1/5\) bound

For \(b:A\to\mathbb C\) with \(\mathbb E_{\pi}b=0\), let \(G(\theta)=\sum_xw_x b_xe(f(x)\theta)\). Apply the second variation with real parameter \(t\) to \(w(1+tb)\) and to \(w(1+itb)\). For the two numerator variations together,
\[
  \left.\frac{d^2}{dt^2}
       [T(w(1+tb))+T(w(1+itb))]\right|_{t=0}
                =64\int |F|^6|G|^2 .                                  \tag{1}
\]
Indeed each separate second derivative is \(8\int |F|^6|G|^2\) plus \(48\int |F|^4\big(\Re(\bar F G)\big)^2\) or the corresponding imaginary square. The sum of the two second derivatives of the denominators is \(8p_0\mathbb E_\pi|b|^2\); their first derivatives vanish by the mean-zero conditions. Thus
\[
                    \int |F|^6|G|^2
                   \le (1/5)\,T(w)\mathbb E_\pi|b|^2.                  \tag{2}
\]

Write \(C_{6,w}(d)=\widehat{|F|^6}(d)\), a real nonnegative coefficient on an actual score lag. On the true root alphabet define
\[
                  K_-(x,y)
                  = \frac{w_x^{1-p_0}w_y}{T(w)}
                                      C_{6,w}(f(x)-f(y)).
\]
Its row sums are one: the first variation in each individual weight gives \(\sum_y w_y C_{6,w}(f(x)-f(y))=T(w) w_x^{p_0-1}\). It is reversible with stationary law \(\pi\), and (physical Fourier) positive semidefinite in \(L^2(\pi)\). In the original weighted word measure, \(x,y\) are one pair of opposite slots. All nonconstant eigenvalues are in \([0,1/5]\) by (2). In particular for any two original test functions \(u,v\) and \(k\ge1\), the covariance along a chain of such actual opposite-slot completions satisfies
\[
     |\langle u,K_-^k v\rangle_\pi-
             \langle u,1\rangle_\pi\langle1,v\rangle_\pi|
        \le 5^{-k}\|u-\mathbb E_\pi u\|_2\|v-\mathbb E_\pi v\|_2 .
\]
Here a chain uses \(k\) original collision words, not one octet with \(k\) constraints.

## 2. True signed phase test and conservation readings

Using only real \(b\) in the same variation proves
\[
 \int |F|^6|G|^2+6\int |F|^4\big(\Re(\bar F G)\big)^2
                   \le (3/5)\,T(w)\mathbb E_\pi b^2.                  \tag{3}
\]
For an actual angular displacement \(t\), let
\(\mu=\mathbb E_{\pi} e(tf(x))\) and
\(B_\pm(\theta)=F(\theta\pm t)-\mu_\pm F(\theta)\), \(\mu_+=\mu,\ \mu_-=\bar\mu\).
Use the centered cosine and sine inputs in (3). Symmetry under \(\theta\mapsto-\theta\) yields the genuine signed gate
\[
 \int |F|^6|B_+|^2+
            \tfrac32\int |F|^4|\bar F B_+ +F\overline{B_-}|^2
            \le (3/5)\,T(w)(1-|\mu|^2).                              \tag{4}
\]
The first term alone is bounded by \((1/5)T(w)(1-|\mu|^2)\) by (2). The second term is one common-phase test of the two actual shifts, not a bound inferred by averaging separate neighbour magnitudes.

Let \(K_+\) denote the same-sign two-slot kernel of the original weighted word. On real functions it is symmetric with marginal \(\pi\). The real and imaginary squares give the quadratic order \(-K_-\preceq K_+\preceq K_-\). Counting ordered opposite and same sign slot pairs in the real second variation gives
\[
            4\langle b,K_-b\rangle_\pi+3\langle b,K_+b\rangle_\pi
                       \le (3/5)\mathbb E_\pi b^2
                     \qquad(\mathbb E_\pi b=0).
\]
If \(b\) is an **exact** true conservation reading, i.e. every positive-weight original word obeys \(\sum_+ b(x)=\sum_- b(x)\), the variance of the vanishing signed sum gives the additional exact identity
\[
             4\langle b,K_-b\rangle_\pi-3\langle b,K_+b\rangle_\pi
                                    =\mathbb E_\pi b^2 .
\]
Thus \(K_-\) has quadratic lower \(1/7\) and upper \(1/5\) on the centered linear space of exact conservation readings. The real variance of the common four-slot sum under the original weighted word law is at most \((16/5)\operatorname{Var}_{\pi}(b)\), compared to \(4\operatorname{Var}_{\pi}(b)\) for independent roots. The dimension of the centered conservation space is at most \(7\,\operatorname{tr}(K_-)\), where \(\operatorname{tr}(K_-)=T_6(w)\sum_x w_x^{2-p_0}/T(w)\). This does not yet give a sublogarithmic rank; for comparable weights the crude fourth/sixth bounds permit a power.

The same optimizer forbids special outliers relative to any *supplied* actual affine conservation reading. If \(D\) has sufficiently small mass \(e=\pi(D)>0\), then by multilinear Hölder and \(T(w1_D)\le e^5T(w)\), the original weighted count of exactly-one-\(D\) words is at least
\[
                  [5e-O(e^{5/4})]T(w)>0 .
\]
Indeed no-\(D\) costs at most \((1-e)^5T(w)\) and at-least-two costs at most \(O(e^{5/4})T(w)\). Consequently no proper affine hyperplane in any true conservation lift can contain all but a sufficiently small nonzero mass: exactly one outlier in such a word would violate the genuine linear reading. This is not a guarantee of a high-mass affine flat.

## 3. Native weighted bank with a true self floor

For a true prime dyad \(P=n^{1+\sigma}\), \(0<\sigma<\delta\), let \(r_w(d)=\widehat{|F_w|^4}(d)\) and let
\[
 J(w)=\mathbb E_{p\asymp P}p\sum_{p\mid d} r_w(d)^2
     =\mathbb E_{p\asymp P}p\int Q_p(\theta)^2\,d\theta,\qquad
 Q_p=\mathbb E_{j\bmod p}|F_w(\theta+j/p)|^4.
\]
Primes range over a fixed positive-proportion subbank if desired; no new alphabet is chosen after a prime. The actual expansions have only the intended nonnegative original words at real weights, with a genuine four-slot lag and its opposite equal as integers. \(J(\text{complex }z)\le J(|z|)\). Keeping the unshifted term of the nonnegative angular fourth autocorrelation gives \(J(w)\ge T(w)\), and divisor averaging on bounded-height **nonzero** integer lags, with the usual weighted fourth bound, gives
\[
              J(w)\le L[T(w)+P\|w\|_2^8]
\]
(\(L=n^{o(1)}\) at polynomial height). The zero term itself is at most \(LP\|w\|_2^8\).

If \(T(1_A)\ge n^{5+\delta}\), take fixed \(q=2-\kappa>p_0\) and \(\eta>0\) so small that
\(\sigma+\eta+(8/q-4)<\delta\). Put \(\lambda=P n^{-\delta+\eta}\), and maximize on actual root weights
\[
              J(w)/D(w),\qquad D(w)=\|w\|_{p_0}^8+\lambda\|w\|_q^8.
\]
The normalized indicator has floor \(o(1)\), so the ratio is \(\gg n^\delta\). For all weights, the self term divided by \(D(w)\) is at most \(LP/\lambda=Ln^{\delta-\eta}\), since \(\|w\|_2\le\|w\|_q\). Hence the true nonzero native count at the optimum is \((1-o(1))J(w)\) and the **original** weighted ratio \(T(w)/\|w\|_{p_0}^8\) is still at least \(n^\delta/L\). One does not assume that the maximizing weights are uniform or that the floor term is absent in the denominator.

Write \(\pi_r(x)=w_x^r/\sum_yw_y^r\), \(r=p_0,q\), and
\(\pi_*=\alpha\pi_{p_0}+(1-\alpha)\pi_q\), \(\alpha=\|w\|_{p_0}^8/D(w)\).
For a complex test \(b\) with both means \(\mathbb E_{\pi_{p_0}}b=\mathbb E_{\pi_q}b=0\), and \(G\) formed from the current weights, let
\[
 \begin{split}
 {\cal A}(b)&=\mathbb E_p p\int Q_p
                      \mathbb E_j |F_j|^2|G_j|^2\,d\theta,\\
 {\cal B}(b)&=\mathbb E_p p\int
                   |\mathbb E_j |F_j|^2\overline{F_j}G_j|^2\,d\theta.
 \end{split}
\]
Here \(F_j=F_w(\theta+j/p)\), \(G_j=G(\theta+j/p)\). These are positive semidefinite quadratic forms: the first inserts one plus and one minus tag on the same four-root lag shore, the second on different real shores. Their normalizations by \(J\) are reversible, stationary Markov forms on \(\pi_*\): the first variation fixes the marginal, since each designated slot is equivalent under real conjugation, permutations within its sign block, and exchange of the two shores. In each term the Fourier coefficients enforce the original word and the actual prime lag.

Summing the second numerator variations \(b,ib\) gives \(32({\cal A}+{\cal B})\). The corresponding denominator sum is \(8D(w)[\alpha p_0\mathbb E_{\pi_{p_0}}|b|^2+(1-\alpha)q\mathbb E_{\pi_q}|b|^2]\). Therefore
\[
       \frac{{\cal A}(b)+{\cal B}(b)}{2J(w)}
            \le \frac{q}{8}\mathbb E_{\pi_*}|b|^2
            <\frac14\mathbb E_{\pi_*}|b|^2.                            \tag{5}
\]
By the minmax principle the mixed actual kernel has at most two eigenvalues above \(q/8\); this is an estimate on a codimension-at-most-two tangent, not an assertion that each individual mean direction is invariant.

Comparable small tags (both individual masses \(O(e)\), \(e=\pi_*(D_{\rm tag})\)) also have a genuine exactly-one stock \(\gg eJ(w)\), since the smaller exponent \(8/q\) is strictly above four and eight-slot multilinear Hölder is available for \(J\). The global self error only gives nonzero tagged stock from this argument when the tag mass dominates that error; it has not been made uniform down to single tiny weights. These are weighted arithmetic transitions, not arbitrary moduli chosen after a target or an automatic short secant-parameter array.

The missing point remains a power-scale contradiction or useful lower for one restricted set of original signed modes. A supplied \(n^{-o(1)}\) relative high correlation may lie far below the constant ceilings in (2), (4), and (5). No unrestricted upper bound at the fifth exponent is claimed.