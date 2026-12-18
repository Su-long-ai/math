# Critical smoothness cutoff and an actual long-rich gap layer

18 December 2026 UTC. **An exact normalization and a necessary condition on a genuine high-energy stock. This does not bound the fourth moment.**

Fix \(2/3<\beta<1\), \(L=\log T\), and \(y_{\max}\le C L^{3/2}\). Use the full positive stock \(A(U;y)=\{1\le n\le U:P^+(n)\le y\}\), with exponential sum \(F_{U,y}\) and ordinary additive energy \(E(U;y)=\int |F_{U,y}|^4\). Here \(e(t)=e^{2\pi i t}\) and integrals over the circle use probability measure. If any dyadic or even substock in \([1,T]\) has energy at least \(T^\beta\), so does \(A(T;y_{\max})\). The same argument with top height \(2T\) works for a dyad \((T,2T]\), up to fixed height constants.

## Calibrate at the same height

Order the allowed primes increasingly. For a prime \(p\), write \(p^-\) for the palette just before adding it. Every actual integer in \(A(T;p)\) has a unique expression \(p^j m\), with \(m\in A(T/p^j;p^-)\). Thus
\[
 F_{T,p}(\theta)
   =\sum_{j=0}^{\lfloor\log T/\log p\rfloor}
        F_{T/p^j,p^-}(p^j\theta).
\]
This is a disjoint decomposition by the true \(p\)-adic exponent; the cofactor omits \(p\) entirely. Integer dilation preserves the full \(L^4\) norm. Monotonicity of the **positive energy**, followed by Minkowski, gives
\[
 E(T;p)\le (1+\lfloor\log T/\log p\rfloor)^4 E(T;p^-).
\]
Since \(E(T;\text{no primes})=1\), the first crossing of \(T^\beta\) therefore occurs at an actual prime \(p_*\le y_{\max}\) with
\[
           T^\beta\le E(T;p_*)\le T^\beta O((\log T)^4).
 \tag{1}
\]
No roots are sampled or reweighted. One also has \(\log p_*/\log L\ge (1-\beta/3)^{-1}-o(1)\): if \(p_*\le L^{(1-\beta/3)^{-1}-\eta}\) for fixed \(\eta>0\), choose fixed \(s<\beta/3\) sufficiently close to \(\beta/3\). Rankin's bound with this \(s\) has Euler product logarithm \(O(p_*^{1-s})=o(L)\), hence \(|A(T;p_*)|\le T^{s+o(1)}\) and \(E(T;p_*)\le |A(T;p_*)|^3<T^\beta\). In particular the limiting lower log exponent at \(\beta=3/4\) is \(4/3\).

This is calibration across **prime cutoffs at one fixed top height**. Unlike a [fixed-cutoff extremal height](polylog-friable-energy-four-line-anti-clustering.md), (1) supplies no extremal envelope at smaller cofactor heights.

## A single true long-rich difference layer

Write \(A=A(T;p_*)\), \(F=F_{T,p_*}\), \(r(h)=\#\{(x,z)\in A^2:x-z=h\}\). The frozen-stock estimate gives \(N=|A|\le T^{1/3+o(1)}\). On the actual circle, take an amplitude dyad \(\Omega\), with \(|F|\asymp T^\sigma\), contributing \(\ge T^{\beta-o(1)}\) to (1). Such a dyad exists by the \(O(\log T)\) decomposition (the region \(|F|<1\) is negligible). The same choice can be made inside any specified measurable region already known to retain \(T^{\beta-o(1)}\) fourth mass. With \(g=1_\Omega\) and \(m=\int g\),
\[
 m=T^{\beta-4\sigma+o(1)},\qquad
 \int_\Omega |F|^2=T^{\beta-2\sigma+o(1)},\qquad
 (\beta-1/3)/2-o(1)\le\sigma\le1/3+o(1).
 \tag{2}
\]

Use the exact identity \(\int g|F|^2=Nm+2\sum_{h>0}r(h)\operatorname{Re}\widehat g(h)\), where \(\widehat g(h)=\int g(\theta)e(-h\theta)\). In particular the real phase is retained before choosing a layer. Fix \(0<\epsilon<\beta-2/3\). The following parts of the identity are negligible compared with (2):

* The literal \(h=0\) term \(Nm\), since \(2\sigma\ge\beta-1/3-o(1)>1/3\).
* Actual gaps with \(r(h)\le T^{\beta-2/3-\epsilon}\). Their squared \(r\)-mass is at most \(T^{\beta-\epsilon+o(1)}\), using \(\sum_h r(h)=N^2\); Cauchy and \(\sum_h|\widehat g(h)|^2=m\) give a power saving.
* Actual gaps \(0<|h|\le T^{6\sigma-1-\epsilon}\). For each true first root, the other root lies in an actual interval of that length, so the [uniform smooth progression cap](polylog-friable-energy-mixed-cell-ap.md) gives \(\sum r(h)\le T^{2\sigma-\epsilon/3+o(1)}\) here. Use \(|\widehat g(h)|\le m\).

Partition the remaining positive gaps by dyadic \(|h|\) and \(r(h)\); at least one such genuine long-rich block \(H\), with \(r(h)\asymp T^b\) on it, carries a positive real contribution
\[
 \sum_{h\in H}r(h)\operatorname{Re}\widehat g(h)
          \ge mT^{2\sigma-o(1)}.
 \tag{3}
\]
There are only \(O((\log T)^2)\) blocks. One may retain only the terms with \(\operatorname{Re}\widehat g(h)>0\) within the selected block, since this can only increase (3). The following conclusions apply to the same \(H\) either way:
\[
 \begin{split}
  \sum_{h\in H}r(h)^2&=T^{\beta+o(1)},\qquad
       |H|=T^{\beta-2b+o(1)},\\
  \sum_{h\in H}|\widehat g(h)|^2&\ge mT^{-o(1)} .
 \end{split}
 \tag{4}
\]
In fact Cauchy on (3) gives the product of the two square norms at least \(m^2T^{4\sigma-o(1)}=mT^{\beta-o(1)}\). Their separate upper bounds are \(T^{\beta+o(1)}\) by (1) and \(m\) by Parseval, respectively. Thus both saturations occur on one actual block, with the original phase alignment, rather than on independently chosen blocks. At the limiting \(\beta=3/4,\sigma=.22\), this localizes the obstruction to \(m=T^{-.13+o(1)}\), genuine \(r(h)>T^{1/12-\epsilon}\) and \(h>T^{.32-\epsilon}\). In the thinnest retained blocks, \(|H|=T^{7/12+O(\epsilon)+o(1)}\). No bound on this remaining joint spectrum is established here.
