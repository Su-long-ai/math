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

## 4. The auxiliary floor is negligible on bounded real tests

The possible second large eigenvalue can in fact be removed for **bounded** physical tests, after choosing an ordinary true ratio-extremizing alphabet once. No low-fold or near-full hypothesis enters.

Fix \(0<\eta_0<\delta\) and first replace the original alphabet by a subalphabet maximizing \(T(1_C)/|C|^{5+\eta_0}\). Relabel its cardinality by \(n\); it still has \(T(1_A)\ge n^{5+\delta}\). Put \(\mathcal M=T(1_A)/n^5\). Thus for every \(D\subset A\) and every weight \(z\) on it,
\[
            T(z)\le L\mathcal M (|D|/n)^{\eta_0}\|z\|_{p_0}^8.          \tag{6}
\]
To verify the weighted statement, pass to \(|z|\), normalize its \(p_0\)-norm, dyadically split into \(O(\log n)\) comparable nonnegligible layers, and use the eighth-norm triangle inequality and the indicator bound on each layer. The tail with individual weights below \(n^{-C}\), for a sufficiently large fixed \(C\), is harmless by its \(\ell^1\) norm. No order structure of \(A\) is needed here.

Use \(\lambda=P n^\eta/\mathcal M\) instead of the floor used in §3, and normalize the maximizing weights by \(\|w\|_{p_0}=1\). The indicator floor is still \(o(1)\), the maximum is \(\gg\mathcal M\), and \(t_*=\lambda\|w\|_q^8\) obeys
\[
                              t_*\le n^{-c_0}                          \tag{7}
\]
with a fixed \(c_0>0\). Here is a direct proof. By multilinear Hölder on the mixed norm and the stationary marginal from §3,
\[
 \pi_*(D)\le \left(J(w1_D)/J(w)\right)^{1/8},\qquad
 \frac{J(w1_D)}{J(w)}
      \le L(|D|/n)^{\eta_0}+L n^{-\eta}\frac{t_*}{1+t_*}.              \tag{8}
\]
The first inequality uses the term with one tagged slot (not necessarily exactly one); the second follows from (6) on nonzero lags and the true floor on the zero lag.

Suppose \(t_*\ge n^{-\zeta}\), for a small positive \(\zeta\) to be chosen. Then
\[
                \|w\|_q^q\ge n^{-q(1+\sigma+\eta+\zeta-\delta)/8}.
\]
Choose \(a<1/p_0\) such that
\[
                  a(q-p_0)>q(1+\sigma+\eta+\zeta-\delta)/8.
\]
This is possible with fixed margin by the parameter restriction in §3, first choosing \(\zeta\) small. The set \(D=\{x:w_x\ge n^{-a}\}\) has \(|D|\le n^{a p_0}=n^{1-c_1}\). Its complement has \(q\)-weight at most \(n^{-a(q-p_0)}\), since \(\sum w_x^{p_0}=1\). Hence \(\pi_q(D)=1-o(1)\), so the mixture law gives \(\pi_*(D)\gg n^{-\zeta}\). Yet (8) gives \(\pi_*(D)\le n^{-c_2}\) for \(c_2>0\) depending only on fixed margins. One can choose \(a\) with margin at \(\zeta=0\) and then \(\zeta\) smaller than \(c_2\) while preserving that margin. This contradiction proves (7). In particular the self carries a power-small fraction of \(J\) on the optimum, without assuming evenly distributed weights.

For any bounded \(b\) now impose only \(\mathbb E_{\pi_*}b=0\), not the two separate zero means. Let \(K\) denote the stationary kernel of \(({\cal A}+{\cal B})/(2J)\). For \(r=p_0,q\) the summed real/imaginary second derivative of its denominator component, divided by \(\|w\|_r^8\), is exactly
\[
         8\big[r\mathbb E_{\pi_r}|b|^2
                         +(8-r)|\mathbb E_{\pi_r} b|^2\big].
\]
The denominator's total first derivative remains zero by the single centered mixture condition. In the mixture the \(q\) component has weight \(O(t_*)\), and the \(p_0\) mean is \(-t_*\mathbb E_{\pi_q}b\). The same calculation as (5) therefore gives
\[
       \langle b,Kb\rangle_{\pi_*}
          \le (1/5)\mathbb E_{\pi_*}|b|^2
                            +O(n^{-c_0}\|b\|_{\infty}^2).             \tag{9}
\]
This need not be an operator-norm gap on extremely spiky \(b\). For bounded masks, \(K\) preserves the centered sup norm and \(K^2\preceq K\). Iterating (9) yields
\[
              \|K^k b\|_{L^2(\pi_*)}
                \le 5^{-k/2}\|b\|_{L^2(\pi_*)}
                       +O(n^{-c_0/2}\|b\|_{\infty}).
\]
Thus bounded masks mix in \(O(\log n)\) steps up to a fixed power. This is one Markov chain of original weighted word registrations, not simultaneous restrictions on a single word.

## 5. Almost-flat actual weights and a proper original word chain

From (8) and (7), any subset of cardinality at most \(n^{1-\gamma}\) carries \(p_0\)-mass at most \(n^{-c(\gamma)}\) for every fixed \(\gamma>0\) (use \(\pi_{p_0}\le(1+t_*)\pi_*\)). The set of weights \(w_x>n^{-(1-\gamma)/p_0}\) has at most \(n^{1-\gamma}\) roots, hence power-small mass. The set of weights below \(n^{-(1+\gamma)/p_0}\) also has mass at most \(n^{-\gamma}\), simply by cardinality. Thus the genuine band
\[
               n^{-(1+\gamma)/p_0}\le w_x
                                   \le n^{-(1-\gamma)/p_0}
\]
holds all but a power-small original root mass for each such \(\gamma\). Removing words touching any discarded root costs a power-small fraction of \(J\) by eight-slot mixed Hölder and (8). One can also state a single subpower comparability band by slow diagonalization. The same old optimizer is still used for (9); the retained band is not claimed to be a new exact maximizer.

In the cubic project, repetition and strict proper-subsum exceptions have unweighted global count \(\le L n^5\) (with the stipulated score normalization; see the [true bank extremizer](../checkpoints/original-common-bank-exact-singleton-native-extremizer.md) and the proper culling there). For nonzero original lag the normalized prime divisor factor is at most \(L\) per true word. On a fixed almost-flat band with \(5\gamma<\delta\), its eight-weight product is at most \(n^{-5+5\gamma}\). Thus these improper words also cost a power-small fraction of the weighted \(J\ge c\mathcal M\). The zero-lag portion was already removed using (7). In particular the weighted law defining the two actual transition types differs in total variation by \(n^{-\Omega(1)}\) from its restriction to proper original words on the same actual retained alphabet and native bank.

For precision, conditionalizing the stationary pair law by retaining those original words gives a new stationary pair law with marginal \(\pi'\), and hence an actual reversible root kernel \(K'\). It need not inherit positive semidefiniteness. If the discarded word mass is \(\epsilon\), then both pair and marginal laws change by at most \(\epsilon\), so
\(\sum_x\pi_*(x)\|K(x,\cdot)-K'(x,\cdot)\|_{\mathrm{TV}}\le2\epsilon\)
(extend \(K'\) outside its support arbitrarily). Compare path distributions by replacing transitions after an original stationary prefix, and last compare initial marginals. This costs \(O(k\epsilon)\) in total variation for a path of \(k\) transitions. Consequently the bounded-mask mixing conclusion at logarithmic length holds also for the genuine **proper** word chain up to a fixed power; different edges may still carry different original words and primes. No step confuses this with a single original octet or a uniformly strong local correlation.

The missing point remains a power-scale contradiction or useful lower for one restricted set of original signed modes. A supplied \(n^{-o(1)}\) relative high correlation may lie far below the constant ceilings in (2), (4), and (5). No unrestricted upper bound at the fifth exponent is claimed.