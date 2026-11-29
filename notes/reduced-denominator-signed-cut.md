# A signed cut by reduced denominators

Continue [the signed Gauss formula](divisor-square-sieve-cross-term.md#5-signed-complete-fourier-form-without-positivity-truncation). Let $n=|A|\asymp\sqrt M$ and take $Z\asymp n/\log n$ sieve primes in a fixed comparable range of order $n$; $D=qr$ always denotes two distinct sieve primes greater than 6. Below $P$ is a dyadic length scale, not a polynomial. Work on the positive length interval
$$
       \mathcal I=[P,2P)\cap[1,M]\cap\mathbb Z,\qquad 1\le P\le M .
$$
We use an **entire** interval $\mathcal I$, not arbitrary length subsets. This is permissible by first enlarging the candidate lengths inside the nonnegative squared detector, for $m\ne0$; the divisor mass bound still holds with all these candidates. It is not permissible to enlarge individual signed terms using a monotonicity argument. We make no positivity claim for a frequency slice of the enlarged signed expansion.

Let $F(\alpha)=\sum_{a\in A}e(\alpha a^3)$, $Q(0)=\int_{\mathbb T}|F|^6$, and $W(\alpha)=|F(\alpha)|^6-Q(0)$, so the $m=0$ contribution is exactly omitted. The Gauss sum $\tau_D=\sum_{x\bmod D}\chi_D(x)e_D(x)$ satisfies $|\tau_D|=\sqrt D$, where $e_D(t)=e(t/D)$.

## 1. Exact grouping

For each fixed $D$, consider the signed Fourier part with $p\in\mathcal I$, $(p,D)=1$, and $b\bmod pD$, $(b,D)=1$. Put $j=\gcd(b,p)$, $p=jd$, $b=ja$, so the reduced frequency is $a/(dD)$ with $(a,dD)=1$. Conversely these data recover a unique summand for each $j$ with $jd\in\mathcal I$, $(j,D)=1$. The character $\chi_D(j)$ already enforces the latter condition. The sum of all terms with $d\le R$ is exactly
$$
 \mathcal S_{\le R,\mathcal I}(D)=
 \sum_{\substack{d\le R\\(d,D)=1}}\;\sum_{\substack{a\bmod dD\\(a,dD)=1}}
    \frac{\tau_D}{dD}\chi_D(-3a)\,W\!\left(\frac{a}{dD}\right)
    \sum_{\substack{j\ge1\\jd\in\mathcal I}}
        \frac{\chi_D(j)}{j}\,\,
          e_D(-\overline4\,a d^2 j^3).
$$
Here $\overline4$ is the inverse of 4 modulo $D$. The factor $j^3$ in the exponential follows from $bp^2=(ja)(jd)^2$. The six-endpoint weight is constant throughout each sum over $j$; this is the cancellation that would be lost by applying the triangle inequality first to $p,b$ separately.

## 2. Completion in $j$

Write $C=\overline4\,a d^2\bmod D$, a unit. For every $v\bmod D$, the complete sum
$$
 \sum_{j\bmod D}\chi_D(j)e_D(-Cj^3+vj)
$$
is $O(\sqrt D)$ by the Chinese remainder theorem. For a prime factor $s\mid D$, one can avoid invoking a separate mixed-sum theorem: for $u\not\equiv0\bmod s$ the local sum obeys
$$
 \sum_{x\bmod s}\chi_s(x)e_s(ux^3+vx)
 =\sum_{y\bmod s}e_s(uy^6+vy^2)-\sum_{x\bmod s}e_s(ux^3+vx).
$$
This follows from the $1+\chi_s(x)$ square roots of $x$ modulo $s$. The [additive Weil bound](https://doi.org/10.1073/pnas.34.5.204) applies to the degrees 6 and 3 (each prime is greater than 6), yielding at most $7\sqrt s$. Applying the local argument at both primes yields at most $49\sqrt D$.

Fourier completion on an interval of length at most one period therefore bounds an unweighted partial sum by $O(\sqrt D\log(2D))$, by the harmonic bound for the Fourier transform of an interval. For longer intervals, separate complete periods as well. Every subinterval of the $j$-interval has length $O(1+P/d)$, so its unweighted sum is
$$
 O\!\left(\sqrt D\log(2D)\big(1+P/(dD)\big)\right).
$$
Partial summation using $j\ge P/d$ gives a bound for the inner weighted sum of
$$
 O\!\left(\sqrt D\,\frac dP\log(2D)\big(1+P/(dD)\big)\right).
$$
In our critical range $P/D=O(1)$, hence the complete coefficient multiplying $W(a/(dD))$ is $O(\log(2D)/P)$, independent of $d,a$. No assumption of cancellation over an arbitrary subset of the $j$-interval is made.

## 3. Averaging the actual weights

For each fixed $d\ge1$ let
$$
 E_6(dD)=\frac1{dD}\sum_{a\bmod dD}|F(a/(dD))|^6
        =\sum_{\substack{m\in\mathbb Z\\dD\mid m}}Q(m).
$$
We have $Q(0)\le n^2\int |F|^4\ll_\eta M^\eta n^4$, by the divisor bound for equal sums of two positive cubes. Every nonzero $m$ in the six-endpoint sum has size $O(M^3)$, and only $O_\eta(M^\eta)$ ordered sieve prime pairs can have $D=qr\mid m$. Since $\sum_m Q(m)=n^6$, this implies, uniformly in $d$,
$$
 \frac1{Z^2}\sum_{\substack{q,r\in\mathcal P\\q\ne r}}E_6(dD)
 \ll_\eta M^\eta(n^4+n^6/Z^2)
 \ll_\eta M^\eta n^4.
$$
Adjust intermediate exponents to absorb logarithms. Also $\sum_{a\bmod dD}|W(a/(dD))|\le dD(E_6(dD)+Q(0))$. This argument uses periodic sixth moments of the actual $F$, not an assumption on the weight $\ell^2$ norm.

Thus taking absolute values **after** the $j$-sum and averaging over the sieve pairs proves
$$
 \frac1{Z^2}\sum_{\substack{q,r\in\mathcal P\\q\ne r}}
       |\mathcal S_{\le R,\mathcal I}(qr)|
 \ll_\eta M^\eta \frac MP\,R^2 n^4 .
$$
In particular the slice is within $O_\eta(M^\eta n^5)$ for $R^2\ll nP/M$. For macroscopic $P\asymp M$, this includes $d\lesssim\sqrt n\asymp M^{1/4}$. For a lower length cutoff $P\gtrsim M^{1-\sigma}$, one may use a common cutoff $R\lesssim M^{1/4-\sigma/2}$ across the resulting dyadic intervals when this is at least one.

The result only controls the specified reduced-denominator part of the **signed** expansion. In the complementary range there may be few admissible $j$'s per frequency, down to $j=1$. Completion in $j$ then supplies no comparable gain; there is no bound for that remaining range here.


## 4. Ramanujan recombination and why a second absolute value still loses

There is a dual exact formula for each fixed $d$ in Section 1. Let $c_d(m)=\sum_{x\bmod d,\,(x,d)=1}e(mx/d)$ be the Ramanujan sum. For $d,D$ coprime, expand the centered Fourier weight $W$ by its nonzero integer coefficients $Q(m)$ and sum the primitive numerators by CRT. The $d$-part gives $c_d(m)$ since multiplication by the inverse of $D$ is a permutation of the units. The $D$-part is a single quadratic Gauss sum. Simplifying $\tau_D^2=\chi_D(-1)D$ gives precisely
\[
 \mathcal S_{d,\mathcal I}(D)=
   \sum_{m\ne0} Q(m)\,\frac{c_d(m)}d
   \sum_{\substack{j\ge1,\,jd\in\mathcal I\\(j,D)=1}}
   \frac{\chi_D\bigl(3jd(4m-(jd)^3)\bigr)}j .
\]
Summing over the divisors $d\mid p$ reunites the factor
$\sum_{d\mid p}c_d(m)=p\,1_{p\mid m}$ and recovers the original signed $K_{p,D}$ exactly. Thus the large reduced denominators have not lost the divisor constraint; the constraint comes partly from **signs across** the divisor labels. There is no justification for bounding a single signed cutoff by reinserting $1_{p\mid m}$.

For example if $(m,D)=1$, the polynomial $j(4m-d^3j^3)$ has distinct roots over each sieve field and constant degree. Completion on $j$ after the above recombination gives square-root modulus bounds again, but separately summing $|c_d(m)|$ for $d\le R$ can cost $O_\eta(M^\eta R)$ per nonzero $m$ (write $c_d(m)=\sum_{k\mid(d,m)}k\mu(d/k)$). Combined with the total mass $n^6$, this alternative absolute summation alone does not extend the target-range cutoff. The remaining question concerns signed sums in the large-$d$ range or a direct weighted comparison before splitting denominators.

