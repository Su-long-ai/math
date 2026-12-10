# A growing-rank obstruction to the square-fibre sieve with only unit-stride exclusions

**Unrestricted cubic eighth moment OPEN.** This is a sharp scope test for the [fixed-rank square-fibre theorem](https://github.com/Su-long-ai/math/blob/46d1cd3a7ab2c7541641e4cf3e163119956dcf5f/checkpoints/original-fixed-rank-large-square-fibre-sieve.md). It does not refute a sieve allowed to discover and exclude additional structural primes, or one that charges the genuine raw cubic records directly.

## 1. A genuinely high-complexity small-doubling counterexample

Fix \(0<b<\nu\), \(\rho\ge2\), and \(C>\nu\). Let \(r=\lfloor\sqrt{\log n}\rfloor\), \(H=\lfloor n^{\nu/r}\rfloor\), and take a prime \(p_0\asymp Q=n^b\). Form
\[
  B=\Big\{\sum_{i=1}^r w_i z_i:0\le z_i<H\Big\},\qquad
  w_i=1+p_0^\rho u_i.
\]
Choose independent uniform \(u_i\in[1,\lfloor n^C\rfloor]\). With probability \(1-o(1)\) this is a proper integer progression. Indeed for each nonzero difference vector \(\mathbf v\) in the coefficient box, freeze all but one \(u_i\) with \(v_i\ne0\). The integer equality \(\sum_i w_i v_i=0\) then has at most one candidate; the union bound is \((2H)^r/n^C=n^{\nu-C+o(1)}\).

Consequently \(|B|=H^r=n^{\nu+o(1)}\), its integer height is at most \(n^{\rho b+C+o(1)}\), and \(|B+B|/|B|\le 2^r=n^{o(1)}\). Yet
\[
   \sum_{p\asymp Q:\ p\nmid\prod_i w_i}
       \frac{\max_a|B\cap(a+p^\rho\mathbb Z)|}{|B|}
    \ \ge\ \frac1{r(H-1)+1}\ =\ n^{-o(1)} .
\]
In fact all the strides are 1 modulo \(p_0\), and modulo \(p_0^\rho\) only the digit sum \(\sum_i z_i\) remains. For this lower bound, no special placement of \(p_0\) within the band is needed.

This example can be made intrinsically outside every comparable-volume fixed-rank container, not just written with redundant coordinates. Fix \(R\) and \(0<\epsilon<C-\nu\). Any proper GAP \(J\) of rank \(\le R\) and volume \(\le n^{\nu+\epsilon}\) containing \(B\) in particular contains \(0,w_1,\dots,w_r\). By the polynomial-height normalization in the fixed-rank sieve, if one such GAP exists there is one of the same rank and volume with polynomial-height strides and intercept and containing \(B\). The constants in that normalization are uniform in \(B\) at a fixed height exponent and fixed \(R\). There are at most \(n^{O_R(1)}\) such presentations. For one fixed normalized candidate the probability that it contains all \(w_i\) is at most \((n^{\nu+\epsilon}/\lfloor n^C\rfloor)^r\). The union bound goes to zero since \(r\to\infty\) and \(\nu+\epsilon<C\). By diagonal choice one gets a sequence of proper \(B\)'s admitting no such container for any fixed \(R\). The height exponent is fixed along the sequence. This does not rule out fixed-rank boxes of substantially larger volume, nor refute a sieve excluding \(p_0\) by a different certificate.

A deterministic version proving just the fibre obstruction uses \(u_i=(2H)^{i-1}\): the small digit sum is much less than \(p_0^\rho\), and the remaining base-\(2H\) integer difference is zero only for the zero vector. That easier example can itself be covered by a rank-two progression of volume \(n^{\nu+o(1)}\) that marks \(p_0\) exceptional, so it should not be used for the stronger container claim.

## 2. A true cubic critical-scale fixture

Fix \(0<b<1\) and use the actual integer alphabet \(A=p_0[1,n]\) and the fixed polynomial \(f(x)=x^3\). Its true eighth count is \(T_8(A)=n^{5+o(1)}\): the count is unchanged from \([1,n]\), the lower bound follows by Cauchy on the \(O(n^3)\) possible four-sums, and the classical eighth-mean bound gives the upper. Set \(H\) so \(H^r>n^3\) with \(H=n^{o(1)}\) and \(H^r=n^{3+o(1)}\). The ordinary integer progression
\[
   J=\Big\{-rH+\sum_{i=0}^{r-1}(1+p_0^3 H^i)z_i+v:
             0\le z_i<H,\quad 0\le v\le rH\Big\}
\]
contains the **genuine** \(f(A)\): write \(f(p_0t)/p_0^3=t^3\) in base \(H\) and take \(v=rH-\sum_i z_i\). It is proper since
\[
   p_0^3\sum_i H^i(z_i-z_i')
      =-\sum_i(z_i-z_i')-(v-v')
\]
forces both sides zero (the right is bounded by \(2rH<p_0^3\)); ordinary uniqueness of the base-\(H\) digits then gives all coordinates equal. Again every displayed stride is a unit modulo \(p_0\), the volume is \(n^{3+o(1)}\), doubling is \(n^{o(1)}\), and the largest \(p_0^2\)-fibre has density at least \(1/(2rH+1)\). Thus adding only the existence of \(n\) genuine cube values in the progression does not remove the congruence obstruction at the critical exponent \(t=5\).

There is **no excess** in this fixture. The genuinely relevant raw statistic behaves differently: writing \(g=x-y\), the nonzero \(p_0^2\)-divisible raw gaps correspond to \(g=p_0j,\ p_0\mid j,\ 0<|j|<n\), and their root representation counts are \(n-|j|\). Thus their sum of squares is \(\asymp n^3/p_0\), a fixed-power saving despite the progression's failed maximum-fibre estimate. This motivates a raw receiver rather than importing a converse from the exceptional container.

## 3. Which bypass remains available

For **any** actual \(n\)-root alphabet of height \(M\), even without any doubling statement, one selected prime has the exact elementary bound
\[
   E_{p^\rho}^{\rm raw} =\sum_{d\ne0:p^\rho\mid d}r(d)^2
       \ll n^2M/p^\rho.
\]
The stronger fibre-dependent inequality \(E_{p^\rho}^{\rm raw}\le(\sum_{a\bmod p^\rho}|A_a|^{3/2})^2 \le n^2\max_a |A_a|\) follows from the triangle inequality on the raw difference representation sequences of the *actual* residue rosters \(A_a\). If only \(n^{o(1)}\) genuinely exceptional primes need removal, their combined raw cost is \(n^{4-\rho b+o(1)}\) at \(M\asymp n^2\); this is a fixed power below \(n^{3-\delta}\) when \(\rho b>1+\delta\). That observation cannot discard an arbitrary prior chosen witness, and it is not a bound for the remaining prime mass or a proof that only subpower many primes are exceptional.

Two applicable comparisons from primary sources were checked. The weak integer PFR consequence of [Green–Manners–Tao, Theorem 1.11](https://arxiv.org/abs/2306.13403), with PFR in characteristic two, gives \(O(\log K)\) real dimension in a torsion-free coordinate model; it is not genuine fixed rank, a comparable-volume integer GAP in the original scores, or a theorem about the heavy fibres modulo prime squares. [An inverse theorem on sets with rich additive structure modulo primes](https://arxiv.org/abs/2510.08862) considers a different input, in which whole modular images are contained in specified short progressions or unions of them for many primes. It does not turn the existence of one heavy prime-square atom per prime into such a description.

The most useful surviving targets are a sieve that provably separates a small exceptional bank using the actual root scores, or a direct estimate of the raw-square-gap energy using the two genuine raw pairs rather than \(\max_a|J\cap(a+p^\rho\mathbb Z)|\) of an ambient container. The two obstructions above must not be read as failures of these stronger, differently formulated targets.
