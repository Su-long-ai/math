# The full nonunit modulus in the mixed triple mean

This continues [weighted-triple-mixed-cube-mean.md](weighted-triple-mixed-cube-mean.md), with the notation of that note and of [weighted-original-triple-class-mean.md](weighted-original-triple-class-mean.md). We use a modulus dividing the largest cube coefficient even when the other coefficients are not units. The weighted six estimate below acts on true signed roots. As before it transfers by the exact Young inequality to the marked same-class eight-slot count, not to arbitrary eight-slot collisions.

## 1. A nonunit mixed-cube bound

Let \(e_1\le e_2\le e_3\) be positive cube-free, \(r=\gcd(e_1,e_2,e_3)\), and \(E_i=e_i/r\). Set \(q=E_3\). Then \(\gcd(E_1,E_2,E_3)=1\), each \(E_i\) and \(q\) is cube-free, and the mixed sixth moment is unchanged if all phases are divided by their common factor \(r\). Put \(N_i\asymp_P (M/e_i)^{1/3}\), rounded up to at least 1, so \(N_1\ge N_2\ge N_3\). In the previous note's (1), one may replace the clean modulus by the **full normalized modulus**:
\[
 \int_0^1 \prod_{i=1}^3 |P_{N_i}(e_i\alpha)|^2\,d\alpha
 \ll_{P,\eta}M^\eta\left[
 N_1N_2N_3+\frac{N_1^2N_2^2}{q}
 +N_1^{3/2}N_2(1+q/N_1^2)^{1/2}\right].
 \tag{1}
\]

Here is the additional argument. The diagonal \(\Delta_3=0\) and the divisor enumeration for \(\Delta_3\ne0\) are the same, leaving the congruence of \(E_1\Delta_1+E_2\Delta_2\) modulo \(q\). For reduced denominators \(s\mid q\), define \(g_i=\gcd(s,E_i)\), \(s_i=s/g_i\). At a numerator \(a\) unit modulo \(s\), the phase \(E_i a/s\) has denominator exactly \(s_i\). Averaging the second moment over \(a\) in the entire residue system modulo \(s\) reduces to a uniform average over \(s_i\), since \(E_i/g_i\) is a unit modulo \(s_i\). Thus the second moment bound at denominator \(s_i\) remains applicable even if \(E_i\) was not a unit at \(s\).

If one \(s_i\le N_i\), apply completion to that factor and use the averaged second moment for the other index \(j\). The result for this denominator group is at most
\[
 M^\eta\frac{s}{q}\frac{N_i^2}{s_i}(N_j+N_j^2/s_j)
 =
 M^\eta\left[\frac{N_i^2N_j g_i}{q}
 +\frac{N_i^2N_j^2}{q}\frac{g_1g_2}{s}\right].
\]
For each prime dividing \(s\) the two \(g_i\)'s cannot both be divisible by it, since \(s\mid E_3\) and the normalized triple has gcd 1. Hence \(g_1g_2/s\le1\). The other term is always bounded by the diagonal, since
\[
 \frac{N_i^2N_jg_i/q}{N_1N_2N_3}
 =\frac{N_i}{N_3}\frac{g_i}{q}
 \ll_P (e_3/e_i)^{1/3}\,(e_i/e_3)\le1.
\]
If both \(s_i>N_i\), apply Weyl to the larger \(N_1\) and the averaged second moment to \(N_2\); this gives at most \(M^\eta N_1^{3/2}N_2(1+q/N_1^2)^{1/2}\) after dropping \(s/q\le1\). The divisor count for \(s\mid q\) is subpower. This proves (1).

If \(e_1e_2e_3=d c^3\), the shared factor \(r\) divides \(c\) prime by prime. The first square-root penalty over the diagonal satisfies
\[
 \sqrt{\frac{N_1N_2}{qN_3}}
 \ll_P \left(\frac{Mr^3}{d c^3 e_3}\right)^{1/6}
 \le M^{1/6}d^{-2/9}c^{-2/3}r^{1/2}.
 \tag{2}
\]
Here \(e_3\ge d^{1/3}c\). Multiplied by the basic triple mass factor \(c^{-1/2}\), the error is weighted by \(c^{-7/6}r^{1/2}\); this part alone sums logarithmically at worst if \(r\le c^{1/3}\). One cannot replace \(r^3\) by \(r\) in (2).

## 2. Polynomial cancellation: a critical \(n^5\) branch

For fixed \(0\le\delta\le1/24\), suppose \(c\le M^\delta\) and
\[
 \operatorname{rad}(d)\le M^{\,4/5-6\delta/5}.
 \tag{3}
\]
On pairwise distinct signed roots, this entire restricted actual weighted-six energy is \(O_{P,\eta}(M^\eta n^3)\) at \(n\asymp\sqrt M\). Thus the selected matched-class eighth moment is \(O_{P,\eta}(M^\eta n^5)\) when both triple sides obey (3) and the cancellation bound. In particular \(c\le M^{1/24}\) is permitted up to radical \(M^{3/4}\), and subpower \(c\) is permitted up to radical \(M^{4/5-o(1)}\). No simplicity of residue roots is assumed.

More generally, for any fixed \(1/2\le\rho_0<1\) the same proof gives the branch \(\operatorname{rad}(d)\le M^{\rho_0}\), \(c\le M^\delta\), if \(\delta\ge0\) and
\[
 \delta\le\min\{5/6-\rho_0,\ 3/4-5\rho_0/6,\ (4-5\rho_0)/6,\ (25-31\rho_0)/42\}.
\]
These four conditions come respectively from the diagonal, the bound for the first square-root penalty, and the two cases of the second penalty below; the first penalty actually needs no separate check on a dyadic piece with \(\rho\ge3/4\). For example \(\rho_0=39/50\), \(\delta=1/60\) are admissible.

For the proof, dyadically bracket \(\operatorname{rad}(d)\asymp M^\rho\), the square-root component \(b\asymp M^\beta\) in \(d=a b^2\), \(c\asymp M^\gamma\), \(r\asymp M^\tau\), and \(e_i\asymp M^{x_i}\). Logarithmically many brackets and divisor-many allocations at fixed \(d,c\) cost \(M^\eta\). There are \(O(M^\rho)\) possible \(d\)'s per dyadic \((a,b)\) group, and \(O(M^\gamma)\) \(c\)'s in their bracket. For each \(c,d\), choose the ordered factorizations \(e_1 e_2 e_3=d c^3\) at divisor cost. We have
\[
 0\le\tau\le\gamma\le\delta,\quad
 x_1\le x_2\le x_3,\quad
 x_1+x_2+x_3=\rho+\beta+3\gamma+O(1/\log M).
\]
When \(\rho\le1/2\), the earlier weighted radical estimate applies. Otherwise use its pointwise radical-stride bound \(M^{(1-\rho)/3+\eta}\) for each fibre and estimate total actual mass class by class.

If \(\beta\ge\rho-1/2\), the ambient \(D\) count \(M^\eta M d^{-1/3}\) per class gives six exponent \(4/3+\rho/3-\beta/3\le3/2\). If \(x_3\ge2\rho-1+3\gamma\), for each allocation choose one pair sum in class \(e_3\) then one actual endpoint, and use the nonzero pure cubic difference for the other two sums. This costs \(M^\eta n M^{(1-x_3)/3+\gamma}\) per class, giving exponent \(7/6+2\rho/3-x_3/3+\gamma\le3/2\).

Otherwise use Cauchy against one actual root in (1), as in the previous note. After paying \(M^\gamma\) for the \(c\)-bracket, the diagonal's contribution to the total energy exponent is
\[
 B_0=13/12+\rho/2-\beta/6+\gamma/2 .
\]
The other terms of (1), relative to \(N_1N_2N_3\), cost \(M^{\mu_1}\) and \(M^{\mu_2}\), up to subpower, where
\[
 \mu_1\le(3-4\rho-4\beta)/9-4\gamma/3+\tau,\qquad
 \mu_2=(2x_3-x_1-1)/6+
 \tfrac12\max(0,x_3-\tau-2/3+2x_1/3).
\]
These are square-rooted in the actual triple mass.

* A positive \(\mu_1\) requires \(\rho<3/4\), since \(\tau\le\gamma\). Then \(B_0+\mu_1/2\le5/4+5\rho/18+\gamma/3<3/2\) for \(\gamma\le1/24\).
* For positive \(\mu_2\) when the maximum term is off, use \(x_3\le2\rho-1+3\gamma\) to get \(B_0+\mu_2/2\le5/6+5\rho/6+\gamma\le3/2\) under (3).
* When the maximum is on, \(\mu_2=(5x_3+x_1-3-3\tau)/6\). Use \(x_1\le(\rho+\beta+3\gamma-x_3)/2\) and \(x_3\le2\rho-1+3\gamma\) to get
\[
 B_0+\mu_2/2\le11/24+31\rho/24-\beta/8+7\gamma/4-\tau/4.
\]
At the endpoint \(\rho=4/5-6\delta/5,\ \gamma=\delta\), after dropping both negative terms the bound is \(179/120+\delta/5\le3/2\).
* If neither loss is positive, \(B_0\le3/2\) directly under (3).

The dyadic partitions here are restrictions of each actual triple, so the finite square-sum bound over their logarithmically many pieces and the subsequent Young inequality count actual tuples. This does not require the two triples to share \(c\) or a coefficient allocation.

The unresolved region includes moderate polynomial \(c\) above the bound in (3) and below the large actual-prime-support cut, as well as other intermediate radical scales and unbalanced coefficients. The full nonunit modulus removes the former artificial divisor-sharing loss, but does not remove the mass cost of summing different \(c\)'s.
