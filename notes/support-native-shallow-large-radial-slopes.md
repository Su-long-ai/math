# Large true shallow lag slopes: physical cubic-residue upper on the same band

**The unrestricted eighth moment is open.** This support note audits the shared algebraic-forecast upper through the most delicate branch, the true radial line \(t=kp\). At large integer lifts that branch gains a factor \(P^{1/3}\) over the general AP upper, for both pure and nonpure fixed cubics. The improvement does not assert that the original excess is covered by a short curve menu, and does not move the genuine marked prime.

Let \(A\subset[-M,M]\) be the original \(n\)-element alphabet, \(F=\sum_x e(f(x)\theta)\), \(T=\int |F|^8\), and use its same original band \(\Omega\), \(|F|\ge V\), \(\mu=|\Omega|\), \(c_t=\mu^{-1}\widehat{1_\Omega}(t)\), \(T\asymp_L\mu V^8\). Here \(L=n^{o(1)}\), \(M\le n^{C_0}\), and \(k\ne0\) is the genuine integer multiplier of a curve line \(t=kp\), \(P\le p\le2P,\ v_p(t)=1\). All of the following upper estimates apply after **late** choice of \(k\). The denominator for the alphabet size and exact signed shell weight is always the original one.

## 1. A simple same-band dual receiver for a single large-spacing line

Take any actual partial alphabet \(A'\subset A\) such that \(|F'|\ge V/2\) on the original \(\Omega\); we will either take \(A'=A\) or delete a controlled small set, solely within this upper. Define the genuine congruence chord count
\[
 B_k(A')=\#\{(x,y)\in(A')^2:f(x)-f(y)\equiv0\bmod k\}.
\]
For any translated \(k\)-step interval \(\mathcal I\) of index length \(O(P)\), the rank-one upper follows directly:
\[
                \mu\sum_{t\in\mathcal I}|c_t|^2
                     \ll B_k(A')/V^2.                                \tag{1}
\]
Indeed, a positive Fejér kernel of twice that index length in the variable \(k(\theta-\phi)\), with its centering phase, majorizes the indicator by **nonnegative Fourier coefficients**; after that frequency comparison, drop the phase in absolute value. In the double integral of the now positive kernel against \(1_\Omega(\theta)1_\Omega(\phi)\), dominate just \(1_\Omega(\theta)\) by \(4|F'(\theta)|^2/V^2\). For every fixed \(\phi\), expansion of the actual \(F'\) and Haar then gives at most a constant times \(B_k(A')\): all surviving score gaps are multiples of \(k\), the Fejér coefficients are bounded by one, and translation contributes unit factors. Averaging the remaining \(\phi\in\Omega\) leaves precisely (1). In particular the old \(c_t\)'s are not replaced after choosing \(A'\).

The original common lag shell has \(\mu s^2|\mathcal H|\asymp_L1\), \(|c_t|\asymp_L s\), and its original absolute octet weights are comparable within the shell. On \(t=kp\) there is at most one name for each \(t\). Thus (1) upper bounds the **original absolute weighted octave fraction** on that curve by \(L B_k(A')/V^2\). Compare the existing [unconditional score AP bound](https://github.com/Su-long-ai/math/blob/5c39f6be/notes/support-common-lag-true-band-dual-gap-dispersion.md), \(L n P^{1/3}/V^2\), and retain the smaller. No higher power should be claimed if the true slope is small.

## 2. Fixed nonpure cubic: uniform square-root residue pitch

For a depressed cubic \(f(X)=X^3+\kappa X\) with fixed \(\kappa\ne0\), at any actual \(x\) and any \(p^a\parallel |k|\),
\[
 f(y)\equiv f(x)\pmod {p^a}\quad\Longrightarrow\quad
 y\text{ in at most three classes modulo }
 p^{\max(0,\lceil(a-C_p)/2\rceil)},\qquad C_p=v_p(3\kappa).             \tag{2}
\]
In an algebraic closure of \(\mathbb Q_p\), let \(\alpha_i\) be the three integral roots, with multiplicity, of \(X^3+\kappa X-f(x)\). Put \(d_i=y-\alpha_i\), so \(v_p(d_i)\ge0\), \(\sum d_i=3y\) and \(\sum_{i<j}d_i d_j=3y^2+\kappa\). If all valuations were \(>C_p\), the first identity would give \(v_p(3y^2)>2C_p-v_p(3)\ge v_p(\kappa)\). Then the second is impossible, since its left hand side would have valuation \(>2C_p\), while its right hand side has valuation \(v_p(\kappa)\). Thus at least one \(d_i\) has valuation at most \(C_p\), and the product has valuation at least \(a\); some other \(d_j\) has valuation at least \((a-C_p)/2\). For a fixed root \(\alpha_j\), any two rational integer \(y\)'s so close to it are congruent at the indicated pitch. This argument also covers an exact root and a repeated geometric root.

CRT on (2) gives at most \(3^{\omega(k)}\ll L\) classes at pitch \(\gg_\kappa\sqrt{|k|}\), because \(\prod p^{C_p/2}\) involves only fixed coefficient primes. Thus, on the entire genuine \(A\),
\[
                         B_k(A)\ll L n(1+M/\sqrt{|k|}).              \tag{3}
\]
For fixed \(f(x)=a x^3+b x^2+c x+d\) apply the same argument to the integral coordinate \(y=3ax+b\), since
\[
        27 a^2 f(x)=y^3+(9ac-3b^2)y+27a^2d-9abc+2b^3 .
\]
An original congruence implies the transformed one, and the transformed raw interval still has length \(O_f(M)\). In particular this reduction does not require that primes dividing fixed coefficients be invertible; the implied bound is an upper. The fixed nonzero depressed coefficient assumption is essential to a uniform quadratic pitch.

## 3. Pure cubic: price the divisorial packet, then trim on the very same band

For \(f(x)=x^3\), congruent cubes modulo \(|k|\) have the same divisor label
\[
                    h(x)=\prod_{p^a\parallel |k|}
                              p^{\min(v_p(x),\lceil a/3\rceil)} .
\]
Here \(v_p(0)=+\infty\). Indeed when \(3v_p(x)<a\) the other cube must have the same valuation; otherwise both cubes are \(0\bmod p^a\). A class \(h\) consists of actual raw multiples of \(h\). Divide by \(h\), and put \(Q=|k|/\gcd(|k|,h^3)\). At every \(p\mid Q\), both scaled roots are units, since the class there had \(v_p(x)<\lceil a/3\rceil\) and divided out exactly this valuation. Each unit has at most three cube roots per prime power, also at \(p=3\), so a fixed scaled \(x\) admits at most \(3^{\omega(Q)}\) possible residue classes of scaled \(y\bmod Q\).

Write \(s_h\) for the actual class size. If \(h\le M\) then \(s_h\ll M/h\). The chord count in this class is bounded by its square \(s_h^2\), and also by \(L s_h(1+M/(hQ))\), hence by
\[
 L\,s_h+L\min(M^2/h^2,M^2h/|k|).
\]
Here \(\gcd(|k|,h^3)\le h^3\) and there is only the zero root if \(h>M\). Since there are \(L\) divisor classes, this proves a whole-alphabet estimate \(B_k(A)\ll L(n+M^2/|k|^{2/3})\). The ramified part can genuinely occur in this raw chord count: take \(k=d^3\) and many actual multiples of \(d\). It is not legitimate to claim the raw congruence fibres are uniformly quadratically pitched in the pure case.

For the band receiver we can do better: delete only the classes with \(h>H_*=L_1 M/V\). There are at most \(L(1+M/H_*)\) raw roots deleted, and \(L_1\) can be taken subpower and sufficiently large so that their number is \(<V/2\) in the dominant power range. This guarantees \(|F'|\ge V/2\) on the entire **original** \(\Omega\), regardless of their individual phases. Now use \(M^2 h/|k|\) on each retained class:
\[
                         B_k(A')\ll L(n+M^3/(V|k|)).                \tag{4}
\]
The subset \(A'\) is allowed to be different for different radial slopes, because (1) is a separate upper for the same measured function \(c_t\); no stock is reconstructed using the trimmed alphabet. This extends to fixed cubics with zero depressed coefficient by the same integral affine transform.

## 4. Shared-forecast audit and the improved top-lag threshold

For the full audit, \(\mathcal H\) consists of true names \((p,t)\), \(t\ne0\) at depth one, in a common height dyad \(|t|\asymp Z\); the original \(r,s,\tau\) and multiplicity per prime are comparable up to \(L\). These are not new records sampled through the curve. The main generic curve theorem's bounds are valid:
* A vertical curve has bounded prime support, hence fraction \(L/P\).
* A rational linear-in-\(t\) factor \(A(p)t=B(p)\) with nonconstant reduced denominator has \(A(p)\mid\operatorname{Res}(A,B)\ne0\), so only \(L\) integer points (boundedly many \(p\)'s per possible denominator). More generally any template with \(G(0,0)\ne0\) has \(p\mid G(0,0)\) on the shallow stock. In particular an affine graph with nonzero intercept is divisor-paid; a radial affine graph reduces, apart from finitely many coefficient primes, to a genuine integer slope.
* A polynomial graph of degree at least two has difference codegree \(L\): a nonzero difference \(\Delta\) forces \(p-q\) to divide a denominator multiple of \(\Delta\), and at a fixed nonzero \(p-q\) the polynomial difference is nonconstant. The exact same-band \(\Lambda(4)\) argument gives fraction \(L\sqrt\mu\), with bounded collision degree on the zero difference.
* A rationally irreducible factor with \(t\)-degree \(\ge2\) contributes at most \(L P^{1/2}\) actual integer pairs by [Chow–Dietmann, Theorem 2.2, p. 6](https://arxiv.org/pdf/2106.14593). In the rectangular box \(B_p=2P,B_t=O(Z)\), its monomial maximum is at least \(B_t^2\); thus the exponential factor is at most \(B_p^{1/2}\). Coefficients need not have small absolute height for that theorem. The weighted fraction on our shell is at most \(L\mu\sqrt P\), since \(|c_t|\le1\).
* A globally shared real-fitted degree-\(D\) equation can first be replaced by a nonzero integer equation of degree at most \(D\), polynomial height, vanishing on all its actually hit integer points. The linear evaluation matrix has a nonzero real kernel, so a bounded minor construction gives a short integer vector in its kernel. For bounded degree the primitive rational irreducible factors have polynomial height as well: substitute \(p=X,t=X^{D+1}\), use univariate Mahler measure multiplicativity and the binomial coefficient bound on coefficients, then undo the injective monomial substitution. Thus no rationality or coefficient promise is taken for free in the divisor cases.

In the last through-origin line branch, the original \(nP^{1/3}/V^2\) term can therefore be replaced by, respectively, (3) or (4) divided by \(V^2\), with \(|k|\asymp Z/P\). At \(M=n^{2+o(1)}\), genuinely top lag \(Z\asymp M^3\), \(P=n^{1+\beta}\), \(0<\beta<\delta\le1\), both become \(L n/V^2\); indeed \(P\ll M\) and \(P/V\ll n\). The linear term, \(\sqrt\mu\), \(\mu\sqrt P\), and \(P^{-1}\) then all save at least \(n^{-(1+\delta)/2+o(1)}\) because \(V^4\gg T/(Ln^2)\). Thus a **globally shared** menu of \(J\le n^{(1+\delta)/2-\varepsilon}\) bounded-degree curves on this highest exact-lag shell costs power-small original absolute signed mass. The existing lesser bound still applies to arbitrary lower heights by reverting to the unconditional score AP estimate.

Finally, for any adapted equation \(G(p,t)\), if \(m\) is the least total degree of its monomials, the true shallow substitution \(p^{-m}G(p,pk)\) has special fibre \(G_m(1,k)\), the initial homogeneous form evaluated at \(p=1\). If this is a monomial, \(p\nmid k\) makes the entire branch divisor-paid. If not, it predicts only boundedly many actual first-active-digit residues for each good \(p\), but this alone is not a simultaneous bound on high quotient values or a supplier of a small actual menu. In particular there is no assertion that an arbitrary six- or eight-root stock comes with such a menu.

## Regression receipts

[GitHub Actions 48549684702](https://github.com/Su-long-ai/math/actions/runs/48549684702), job 149163057988, verified 12 pure/nonpure fitted curve panels on 2,450 actual depth-one proper lag names, including the affine divisor, rational resultant, implicit integer locus and signed polynomial lag differences. The stronger physical-square-pitch and same-band receiver ran in [GitHub Actions 48550158729](https://github.com/Su-long-ai/math/actions/runs/48550158729), job 149164694867, on the exact [test commit 4cfcf09d](https://github.com/Su-long-ai/math/commit/4cfcf09df20fa8e81cc952259f70d33a212c5fb7): 560 nonpure prime-power residue panels, 34 genuine pure divisor packets and 546 exact ordered nonidentity congruences checked; one actual six-root deletion keeps the original sampled high band. These validate the formulas, not the asymptotic determinant-method estimate.
