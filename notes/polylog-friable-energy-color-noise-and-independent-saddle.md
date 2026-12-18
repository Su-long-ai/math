# A true same-gap colour-noise obstruction and its independent saddle benchmark

18 December 2026 UTC. **This does not prove S01.** The first part retains
the actual additive equality. The second studies independent draws
from the actual squarefree stock; it must not be substituted for the
law conditional on an equal gap or equal sum.

## 1. Exact same-gap receiver

Use the frozen rough squarefree stock of
[the Mellin comparison](polylog-friable-energy-squarefree-mellin-comparison.md#4-remove-the-low-primes-and-compare-within-the-remaining-stock).
Thus \(L=\log V\), the palette \(B\) is supported on
\(L^b\le p\le y\le C L^{3/2}\), \(2/3<\lambda<3/4\),
\(1<b<3/(3-\lambda)\), and \(A(H)\) is the stock at the actual
height \(1\le H\le V\). Write
\(M=\int_1^V E(A(H))H^{-\lambda}dH/H\). In a literal row \(h\ne0\)
retain the witnesses \(w=(u,v)\in A(H)^2\) with \(u-v=h\) and
\(\gcd(u,v)=1\). Set
\[
 f_{H,h}(\epsilon)=
 \sum_w \prod_{p\mid uv}(1+s_{w,p}\epsilon_p),\qquad
 s_{w,p}=1\ (p\mid u),\quad -1\ (p\mid v).
\]
The bits are fair; for \(-1\le\rho\le1\) take two bit strings
with correlation \(\rho\) in each prime and independent across primes.
For two witnesses in the **same** row let
\[
 d_s=\omega(\gcd(u,u')\gcd(v,v')), \qquad
 d_c=\omega(\gcd(u,v')\gcd(v,u')) .
\]
The two factors in each gcd product are coprime by primitivity.
The exact all-pairs receiver is
\[
 U(\rho)
 =\int_1^V\!H^{-\lambda}\frac{dH}{H}\sum_{h\ne0}
       \mathbb E[f_{H,h}(\epsilon)f_{H,h}(\epsilon')]
 =\int_1^V\!H^{-\lambda}\frac{dH}{H}\sum_{h\ne0}
       \sum_S\rho^{|S|}|\widehat f_{H,h}(S)|^2.                 \tag{1}
\]
Here the hat denotes the Walsh coefficient. Expanding instead in
actual witness pairs gives the nonnegative weight
\((1+\rho)^{d_s}(1-\rho)^{d_c}\) per pair, with \(0^0=1\).
No residues or alternative heights are added to this receiver.

In any fixed prime order, revealing one new \(\epsilon_p\) adds
\(\epsilon_p(r_{p,+}-r_{p,-})\) to the conditional mean of \(f\),
where \(r_{p,+}\) and \(r_{p,-}\) are on that **same** row with
previous colour weights and the prime in the first or second slot.
Thus the increment in the expected square is exactly
\(\mathbb E_{\rm past}(r_{p,+}-r_{p,-})^2\). This identity is
**before** deleting identical witnesses.

To impose the strict condition \(k=u-u'=v-v'\ne0\), let
\(U^\circ(\rho)=U(\rho)-Q(\rho)\), where the literal \(k=0\)
pairs have weight
\[
 Q(\rho)=\int_1^V H^{-\lambda}\frac{dH}{H}
           \sum_{h\ne0}\sum_w(1+\rho)^{\omega(uv)}.
\]
Uniformly in real \(|\rho|\le1\), weighted Rankin at
\(t<\lambda/2\) gives
\(Q(\rho)\le\exp(O(L^{\kappa_d}))\) for fixed
\(\kappa_d>\tfrac32(1-\lambda/2)\): before the height integral
bound by \((\sum_{n\in A(H)}2^{\omega(n)})^2\) and use the
finite Euler product at \(t\). The earlier \(h=0\) diagonal
of the full energy is paid separately by the same bound.
After the \(k=0\) subtraction the Walsh coefficients in (1) need
not remain nonnegative as a polynomial in \(\rho\); the strict
pair weights are still nonnegative.

The positive endpoint is the weighted cross-coprime count of
the [positive reduction](polylog-friable-energy-cross-coprime-reduction.md).
The negative endpoint kills \(d_s>0\), not \(d_c>0\).
In the original coordinates its equality is \(u+v'=u'+v\),
with the prime supports of the two genuine sum pairs disjoint
and weight \(2^{d_c}\) for their actual within-pair repetitions.
It has \(Q(-1)=0\) since \(h\ne0\). This is a same-sign sum
receiver, not the positive endpoint with its sign changed.

### Why a fixed negative noise does not transfer a contraction

Put
\(\eta_b=(3\lambda-1)/(2b+3)\) and
\(\kappa_b=1-b\eta_b=\tfrac32(1-\lambda+\eta_b)\).
For fixed \(c_0>0\), assume \(M\ge e^{c_0 L}\); this is the
macroscopic-growth case relevant to a violation of a fixed exponent.
If \(\kappa_b<\nu<1\), then for large \(L\), uniformly for
\(0\le\sigma<1\),
\[
 U^\circ(-\sigma)\ \ge\
 \frac12 U^\circ(0)
 \exp\!\left(-|\log(1-\sigma)|\,\frac{L^\nu}{b\log L}\right).
                                                                  \tag{2}
\]
Here is the real short-height accounting. First in the full \(h\ne0\)
row split by \(g=\gcd(u,v)\mid |h|\), and use
\((\sum_g a_g)^2\le(\sum_{g\mid h}g^{-\eta_b})
                            (\sum_g g^{\eta_b}a_g^2)\)
on the actual rough \(g\)'s. The two log costs after the literal
height dilation \(H/g\) are \(O(L^{1-b\eta_b})\) for the actual
\(h\)-divisors and \(O(L^{\frac32(1-\lambda+\eta_b)})\) for
the full frozen height Euler sum. With the two separate diagonal
bounds this gives \(U^\circ(0)\ge M\exp(-O(L^{\kappa_b}))\)
in the stated regime.

Second, for any pair in \(U^\circ(0)\), put
\(r=\gcd(u,u')\), \(s=\gcd(v,v')\). Even **without** the
cross-compatibility condition one has \(\gcd(r,s)=1\), since
\(\gcd(u,v)=1\), and \(rs\mid k\). The genuine two shorter
differences at \(k=rsj\) have sizes \(sj,rj\) and actual
heights \(H/r,H/s\), respectively. Dropping constraints between
the short pairs now gives the positive upper used in
[the short-gap tail](polylog-friable-energy-cross-coprime-reduction.md#4-sharper-relative-loss-by-retaining-the-short-gap-divisors),
which does not require compatibility after this point. In (9)
there use the same rough \(\eta_b\), a fixed small
\(\varepsilon>0\), and \(J=\exp(L^\nu)\).
The literal nonzero \(sj\) divisor sum has log cost
\(O(L^{1-b(\eta_b-\varepsilon)})\), and \(H/r\) costs
\(O(L^{\frac32(1-\lambda+\eta_b+\varepsilon)})\) in the height
Euler sum. Both exponents are below \(\nu\) for sufficiently
small \(\varepsilon\). The high \(rs>J\) portion is consequently
at most \(M\exp(-c_1 L^\nu)\), hence below half of
\(U^\circ(0)\). On the retained portion
\(d_s=\omega(rs)\le L^\nu/(b\log L)\), and the other
negative-noise factor \((1+\sigma)^{d_c}\ge1\). This proves (2).

For example, let \(C_0\) be the strict unweighted \(d_c=0\)
count on the rows in (1) with the same height measure. One
natural proposed comparison for \(0\le\rho\le1\) is
\[
 C_0^2\ \le\ U^\circ(\rho)\,U^\circ\!\left(-\frac{\rho}{1+\rho}\right).
                                                                  \tag{3}
\]
It holds by Cauchy on compatible pairs, for which the two weights
are reciprocal, then enlarging both sums. But the right-hand
side cannot have the desired \(\exp(-c L^\mu)\) relative
contraction for fixed \(\mu>\kappa_b\). In fact the positive
factor is at least \(U^\circ(0)\) minus a subpower diagonal by
(1), and the negative parameter has \(\sigma\le1/2\), so (2)
with \(\nu<\mu\) prevents it as well. More generally, to seek
\(U^\circ(-\sigma)/U^\circ(0)\le\exp(-c L^\mu)\) by this
receiver requires \(|\log(1-\sigma)|\gg L^{\mu-\nu}\log L\).
There is no inference at \(\sigma=1\) itself, nor an upper bound
for that real same-sign receiver.

## 2. Independent draws from the actual stock

In this part use the full rough prime bank \(L^b\le p\le y\),
\(y\sim c L^{3/2}\), and \(\log H\sim\tau L\) for fixed
\(c,\tau>0\). Take \(u,v,u',v'\) independently and uniformly in
four fixed positive-width proportion intervals
\([a_i H,b_i H]\) of the **actual** squarefree stock
(\(0<a_i<b_i\le1\)). Do not impose an additive equality.
Let \(G_0\) require just \(\gcd(u,v)=\gcd(u',v')=1\);
let \(G_1\) require \(\gcd(uu',vv')=1\). On \(G_1\) let
\(W=2^{d_s}\). Set \(z_p=p^{-s}\), where \(s\) is the common
real saddle solving
\(\sum_{p\in B} \log p\ z_p/(1+z_p)=\log H\), and
\(A_2=\sum_{p\in B}z_p^2\). Then on these true dyads,
\[
 \log\Pr(G_1)=-(4+o(1))A_2,\qquad
 \log\Pr(G_1\mid G_0)=-(2+o(1))A_2,\qquad
 \log\mathbb E[W\mathbf1_{G_1}\mid G_0]=o(A_2).                 \tag{4}
\]
The four local Euler factors for unrestricted, \(G_0\), \(G_1\),
and \(W\mathbf1_{G_1}\) are, respectively,
\[
 (1+z_p)^4,\qquad (1+2z_p)^2,\qquad 1+4z_p+2z_p^2,
 \qquad 1+4z_p+4z_p^2.
\]
The weighted and primitive factors agree **exactly**.
The prime number theorem gives \(s=1/3+O(1/\log L)\),
\(y^{1-s}/(1-s)\sim\tau L\), and
\[
 A_2\sim\frac{y^{1-2s}}{(1-2s)\log y}
       \sim\frac{8\tau^2}{9c}\frac{\sqrt L}{\log L}.
\]
Thus the unconditioned first exponent in (4) is
\(-(32\tau^2/(9c)+o(1))\sqrt L/\log L\), not an exponent on
the conditional additive measure.

For completeness, the **same** tilt reaches all four actual
dyads with log loss \(o(A_2)\) in each of the four laws. In each
law use its displayed factors to normalize independent prime
increments of the four logarithms. Reserve and remove disjoint
prime pairs separately for the four slots as detailed below.
The mean of each remaining logarithm is
\(\log H+O(\sqrt L)\), since the local probabilities differ
from \(z_p/(1+z_p)\) by \(O(z_p^2)\). Diagonal variances are
\(\asymp L\log L\); off diagonals are
\(O(\sqrt L\log L)\). The standardized sum of third absolute
moments is \(O(\sqrt{\log L/L})\). Put
\(w=\sqrt L/(\log L)^2\). The Gaussian for the full covariance
has probability \(\asymp(\log L)^{-10}\) in the common four-box
\([\log H-w,\log H-w/2]^4\): its standardized center is
\(O(1/\sqrt{\log L})\) from the mean, each width is
\(\asymp(\log L)^{-5/2}\), and covariance is nondegenerate.
The error from [Bentkus's fixed-dimensional convex-set bound](https://doi.org/10.1137/S0040585X97981123)
is smaller than this mass.

For each slot reserve \(O(w/\log L)\) pairs, with all eight
pools disjoint. Choose low and high primes in two separated
narrow proportional intervals near \(y\), with the ratio of
largest high to smallest low below \(\min_i b_i/a_i\).
There are enough genuine primes by the prime number theorem.
For an initial product in the box let \(d=\log(a_i H/n_i)\).
There exists an integer
\(k\in(d/\log(\min{\rm\ high}),\,d/\log(\max{\rm\ low})]\);
the interval has length \(\asymp w/(\log L)^2\to\infty\).
Multiply by the first \(k\) low primes, then replace them
one at a time with their paired highs until the first crossing
of \(a_iH\). The log step is below the physical log width of
the dyad, hence the endpoint is in \([a_iH,b_iH]\).
Stripping the reserved factors recovers the initial tuple.
The insertion changes none of the overlap restrictions or
the repeat weight, because each reserved prime is confined
to one slot. Removing the reserves changes the log partition
by \(O((w/\log L)y^{-s})=o(w)\) and the means by \(O(w y^{-s})\).
Undoing the tilt on the initial box costs only \(O(w)\) in
the log, including the physical size of the insertions; there
is no extra probability charge for the deterministic injection.
The upper bound in each law is its unreserved partition function
times \(H^{4s}\exp(O(1))\). Together these give a log error
\(O(w+\log\log L)=o(A_2)\). Expanding the four local factors,
with \(\sum_p z_p^3=o(A_2)\), proves (4).

This saddle calculation explains why independent-root coprimality
cannot generate the needed scale, even after true height conditioning:
the leading loss between \(G_0\) and \(G_1\) is exactly restored by
the Jensen repeat weight. A real same-gap or same-sum estimate must
use additional arithmetic; (4) gives no such estimate.
