# Full sublogarithmic rank and a fixed near-unit spectral window

**PROVED.** For a fixed integral cubic \(f\), any \(X\subset[-M,M]\cap\mathbb Z\) and \(n=|X|\ge1\), let \(F(\theta)=\sum_{x\in X}e(\theta f(x))\). For every \(\epsilon>0\) there is a **fixed** \(u_\epsilon>0\) such that
\[
 \boxed{\quad |\{\theta\in\mathbb T:|F(\theta)|\ge(1-u_\epsilon)n\}|
                  \ll_{f,\epsilon} M^\epsilon n^{-3}.\quad}                 \tag{1}
\]
In particular these frequencies contribute at most \(O_{f,\epsilon}(M^\epsilon n^5)\) to the unrestricted eighth moment. The rest of the original spectrum is not covered. We first prove a geometric result for **every** convex progression of rank \(o(\log M)\), with no residual logarithm in the allowed rank.

## 1. The sharp rank range for this argument

Use the address conventions of the [one-modulus theorem](original-cubic-occupancy-hermite-physical-kernel.md): addresses \(z_x\) in a translate of a symmetric convex body \(C\) of rank \(r\), differences in a lattice \(\Gamma\), and a linear form \(\pi\) integral on \(\Gamma\), with \(\pi(z_x-z_y)=f(x)-f(y)\). Set \(B=|\pi(\Gamma\cap C)|\), counting integer readings, not addresses. Then
\[
           r=o(\log M)\quad\Longrightarrow\quad n\le B^{1/3} M^{o(1)}.        \tag{2}
\]
In particular for every \(\eta>0\) there is \(c_{f,\eta}>0\) such that \(r\le c_{f,\eta}\log M\) implies \(n\ll_{f,\eta}B^{1/3} M^\eta\), by contradiction along sequences with the rank coefficient tending to zero. No constant in this claim depends on the strides.

Fix one actual \(x_0\). Recenter all addresses at \(z_{x_0}\) and replace \(C\) by
\[
         C'=2C\cap\{z:|\pi(z)|\le H_0\},
       \qquad H_0=O_f(M^3),\quad H_0\ge\max_{x,y}|f(x)-f(y)|.
\]
All recentered addresses remain. Write \(Y=\pi(\Gamma\cap C')\). Then
\[
                    |Y|\le 5^r B,\qquad |Y+Y|\le5^r |Y|.
\]
Indeed split \(2C\cap\Gamma\) into at most \(5^r\) residue classes: choose one representative in each occupied residue class modulo \(5\Gamma\), and divide each same-class difference by five to obtain points in \(C\cap\Gamma\). More precisely, the residue-class procedure bounds **cardinalities of readings**: within a class the map \(t\mapsto(t-t_0)/5\) is injective into \(\pi(C\cap\Gamma)\). The same argument with \(C'\) proves the second bound. It is this cardinality assertion that is needed, not a covering by the shrunken lattice set.

Pass to a subsequence with \(|Y|=M^{b+o(1)}\), \(0\le b\le 3\). If \(b=0\) then \(n\le3|Y|\) suffices. Otherwise apply [the entropy interpolation theorem](original-entropy-interpolation-cheap-power-moduli.md) to \(Y\) with \(N=M,\ h=3,\ \beta=b/3\). It furnishes an integer \(d\le M^{b/3}\le M\) with
\[
                    |Y\cap d^3\mathbb Z|\le M^{o(1)}
\]
by (2) there, since \(0\in Y\). The one-modulus bound on \(C'\) now gives
\[
     n\le d\,|Y\cap d^3\mathbb Z|
            \exp\!\left(O\left((r+1)\log
                \left(2+\frac{\log(3M/d)}{r+1}\right)\right)\right)
        \le M^{b/3+o(1)}\le B^{1/3}M^{o(1)}.
\]
The dimension cost is subpower by \(v\log(2+1/v)\to0\) as \(v\downarrow0\). This proves (2) by the subsequence criterion.

## 2. Sampling the original high set

We give the two-root version of the [sampled Bohr chart](https://github.com/Su-long-ai/math/blob/87320fd40c7c432000c78874ad1d3a2c7d0a1b56/notes/original-polylog-near-unit-width-via-sampled-bohr.md). Let \(u>0\) be a sufficiently small fixed constant to be chosen, \(E=\{|F|\ge(1-u)n\}\), and \(\mu\) its normalized indicator measure if it has positive measure. For independent uniform \(x,y\in X\), let \(\nu\) be the law of the true integer \(t=f(x)-f(y)\), contained in \([-H_0,H_0]\) with \(H_0\ge2\). Since \(1-\cos(2\pi v)\ge8\|v\|^2\), where \(\|\cdot\|\) denotes distance to the nearest integer,
\[
           \int\sum_t\nu(t)\|t\theta\|^2\,d\mu(\theta)\le u/4.
\]
Draw \(J=\lceil C_1\log(3H_0)/\log(1/u)\rceil\) independent \(\theta_i\) from \(\mu\), with \(C_1\) large absolute, and put
\[
    P=\{t\in[-H_0,H_0]\cap\mathbb Z:
                 J^{-1}\sum_{i=1}^J\|t\theta_i\|^2\le8u\}.
\]
By Markov, \(\nu(P)\ge1/2\) with probability at least \(15/16\).

Set \(\alpha=4\sqrt u\), \(K=\lfloor(4\alpha)^{-1}\rfloor\ge2\). By Parseval and injectivity of multiplication by \(k\) on integers, at most \(K/(u|E|)\) integers \(t\) have \(|\widehat\mu(kt)|>\sqrt u\) for some \(1\le k\le K\). For any other \(t\), the Fejér kernel \(K^{-1}|\sum_{l=0}^{K-1}e(lv)|^2\) is \(\ge4K/\pi^2\) on \(\|v\|\le\alpha\), giving
\[
                   \mu\{\|t\theta\|\le\alpha\}\ll K^{-1}+\sqrt u\ll\sqrt u.
\]
At least \(J/2\) sample phases must lie in this arc for \(t\in P\). Hence inclusion has probability at most \((C_2 u^{1/4})^J\). For \(u\) sufficiently small and \(C_1\) sufficiently large this probability times \(2H_0+1\) is \(<1/8\). Choose a common successful sample; then
\[
                \nu(P)\ge1/2,\qquad |P|\ll u^{-3/2}|E|^{-1}.
\]
One actual \(y\) consequently has at least \(n/2\) roots with \(f(x)\in f(y)+P\).

This is an exact convex progression: take the lattice of points \((t,t\theta_1-m_1,\ldots,t\theta_J-m_J)\), \(t,m_i\in\mathbb Z\), project to the first coordinate and use \([-H_0,H_0]\) times the Euclidean ball of radius \(\sqrt{8uJ}\). The nearest integers realize exactly the least square sum, and multiplicity of lifts is immaterial. Choose \(u=u_\epsilon\) sufficiently small that \(J+1\le c_{f,\epsilon/3}\log M\) for large \(M\). Applying (2) in its uniform form gives
\[
                  n\ll_{f,\epsilon} M^{\epsilon/3}|P|^{1/3}
                      \ll_{f,\epsilon} M^{\epsilon/3}|E|^{-1/3}.
\]
This proves (1), absorbing bounded heights.

## 3. A separate consequence on arbitrary low folds, and the gap

The following is unconditional **under its stated low-fold hypothesis**, and does not require a convex chart. Suppose \(M\le n^{C_0}\), \(|X|=n^{1-o(1)}\) (using \(n\) now as the ambient cardinality parameter), \(S=f(X)\), \(Y=S+S\), and \(|kS|\le n^{2+o(1)}\) for each fixed \(k\). Then \(|Y|=n^{2+o(1)}\) by the [fourth moment estimate](original-cubic-image-fourth-and-global-eighth-saving.md) and Cauchy. For any fixed \(2/3\le\beta<1\) there exists \(d=n^{\beta+o(1)}\le n^\beta\) such that
\[
            |(lY-lY)\cap d^3\mathbb Z|\le n^{o(1)}
                    \quad\text{for every fixed }l.                         \tag{3}
\]
This uses the interpolation theorem with \(N=n,\ h=3\), not the one-modulus convex theorem. One residue \(r\bmod d\) carries \(\ge n^{1-\beta-o(1)}\) true roots. Put \(H=\{(x-r)/d:x\in X,\ x\equiv r\bmod d\}\) and let \(a\ne0\) be the leading coefficient of \(f\). For each fixed \(l\), the **entire union** of differences
\[
 \left\{\sum_{i=1}^l(t_i^3-u_i^3):
     t_i,u_i\in H,\quad \sum_i(t_i-u_i)=\sum_i(t_i^2-u_i^2)=0\right\}
\]
has cardinality \(n^{o(1)}\). Multiplication by \(ad^3\) maps it injectively into (3), by Taylor expansion and padding both sums with fixed elements of \(S\).

**Next falsifiable test.** Is there, for every fixed height exponent \(C\), some fixed \(l\) and \(c>0\) for which the last union has size at least \(|H|^c\) for every sufficiently large integer \(H\subset[-|H|^C,|H|^C]\)? The question concerns *distinct nonzero differences at equal first two moments*, not merely the number of equal pairs including diagonals. Such a theorem would exclude this low-fold obstruction to a fixed-power saving over sixth scale at polynomial height. Neither the projection argument nor the sampled chart establishes it. In particular the rank conclusion does not yet give an efficient convex host from arbitrary subpower doubling, and a fixed near-unit width does not control middle amplitudes.
