# True shifted outputs of the critical angular layer

18 December 2026 UTC. **A signed transfer and two paid output sectors. The large outputs outside the stock are not bounded here.**

Use the [same-height critical cutoff and actual angular layer](polylog-friable-energy-critical-cutoff-angular-layer.md). Thus \(A\subset[1,T]\) is the full positive stock at the normalized cutoff, \(N=|A|\le T^{1/3+o(1)}\), \(F=\sum_{n\in A}e(n\theta)\), \(E=T^{\beta+o(1)}\), and on the actual set \(\Omega\) one has \(|F|\asymp T^\sigma\), with \(m=|\Omega|=T^{\beta-4\sigma+o(1)}\). Put \(g=1_\Omega\) and \(r(h)=\#\{(x,z)\in A^2:x-z=h\}\). Start with the same true long-rich positive gap layer, \(r(h)\asymp T^b\), on which \(\sum_h r(h)\operatorname{Re}\widehat g(h)\ge m T^{2\sigma-o(1)}\).

## One magnitude layer with the same phase

Keep the positive real contributions (if not already done), discard \(|\widehat g(h)|<T^{-3}\), and split the rest by dyadic magnitude of \(\widehat g(h)\). The discard costs at most \(2TN T^{-3}\) and there are \(O(\log T)\) magnitude classes. Keep one class \(H\) with
\[
 \sum_{h\in H} r(h)\operatorname{Re}a_h\ge m T^{2\sigma-o(1)},
 \qquad a_h=\widehat g(h).
\]
This does not replace the Fourier phases by absolute values. Cauchy against \(r(h)\), using the total bounds \(\sum r(h)^2=E\) and \(\sum|\widehat g(h)|^2=m\), gives
\[
 |H|=T^{\beta-2b+o(1)},\qquad
 B_H:=\sum_{h\in H}|a_h|^2=mT^{-o(1)}.
\]
Indeed the product of the two squared norms is at least \(m^2T^{4\sigma-o(1)}=mT^{\beta-o(1)}\), so each reaches its own bound up to subpower factors. On the single selected magnitude class this also gives
\[
                       |a_h|=T^{b-2\sigma+o(1)}\quad(h\in H). \tag{1}
\]

## Pass to actual integer shifts

Let \(U(\theta)=\sum_{h\in H}a_he(h\theta)\). Since \(g\) is the same indicator used to define \(a_h\), \(\int_\Omega U=B_H\) exactly, including for nonsymmetric \(H\). By Cauchy on \(\Omega\) and Parseval on the whole circle,
\[
 \sum_{x\in\mathbb Z}\left|\sum_{\substack{h\in H\\x-h\in A}}a_h\right|^2
   =\int |F U|^2
   \ge T^{2\sigma+o(1)}\frac{B_H^2}{m}
   \ge T^{2\sigma-o(1)} B_H. \tag{2}
\]
The inner sum is over the actual integer relation \(x=n+h\), and uses the original complex \(a_h\).

Define \(\nu_x=\#\{h\in H:x-h\in A\}\). The real incidence matrix in (2) has columns \(h\in H\), rows \(x\), and entry \(1_A(x-h)\). A \(0,1\) matrix with maximum row degree \(R\) and column degree \(C\) has squared \(\ell^2\) operator norm at most \(RC\), by Cauchy on each row followed by summation. Thus:

* For outputs \(x\in A\), the column degree is exactly \(r(h)\asymp T^b\), and the row degree is at most \(N\). This part has squared norm \(\le T^{1/3+b+o(1)}\). It is negligible in (2) if \(b<2\sigma-1/3\) with a fixed margin.
* For all outputs with \(\nu_x\le T^{2\sigma-1/3-\epsilon}\), for fixed \(\epsilon>0\), the column degree is at most \(N\), so this part too is negligible. This test does not assume \(x\) is smooth.

Provided the stated margin in the first test, the same \(a_h\) must consequently carry the lower bound in (2) on the true set
\(\mathcal X=\{x\notin A:\nu_x>T^{2\sigma-1/3-\epsilon}\}\).
By (1) and \(\nu_x\le N\), this forces
\[
     \sum_{x\in\mathcal X}\nu_x^2\ge
        T^{\beta+2\sigma-2b-o(1)},\qquad
     |\mathcal X|\ge T^{\beta+2\sigma-2b-2/3-o(1)}. \tag{3}
\]
For example at \(\beta=3/4,\ \sigma=.22,\ b=1/12\), the exact-stock output has a \(T^{.023333\ldots}\) power margin and the two demands in (3) have exponents \(1.023333\ldots\) and \(.356666\ldots\), respectively. Outputs outside \(A\) are not assumed nonsmooth: a smooth \(x>T\) can be among them. Conditions (3) are necessary integer counts, not upper bounds on the surviving phase-weighted operator.
