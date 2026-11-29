# Complete and incomplete orthogonality of the signed square-sieve kernels

Continue [the divisor--square reduction](divisor-square-sieve-cross-term.md), with the notation from its Section 5. This note is about the arithmetic kernels before applying the actual three-chord weights. It does not assert that those weights can be treated as uniformly distributed. At the critical density $n\asymp\sqrt M$, choose sieve primes $\mathcal P\subset [Y,2Y]$ with $Y\asymp\sqrt M$, $Y>\sqrt M$, and $q\equiv2\pmod3$ for every $q\in\mathcal P$. Let $Z=|\mathcal P|\asymp Y/\log Y$. This choice makes cubing injective in every sieve field and $qr>M$ for distinct sieve primes. The extra zero input $m=0$ must be **omitted** (or exactly subtracted from the complete Fourier formula): one cannot use the balanced-sieve observation when all sieve primes are $2\bmod3$.

For a set $\mathcal L\subseteq[1,M]\cap\mathbb Z$ of candidate lengths, put
\[
 \mathcal K(m)=\frac1{Z^2}\sum_{\substack{q,r\in\mathcal P\\q\ne r}}
          \ \sum_{\substack{p\in\mathcal L\\(p,qr)=1}}K_{p,qr}(m),\quad
 K_{p,D}(m)=1_{p\mid m}\left(\frac{3(4m/p-p^2)}{D}\right).
\]
Constants in the bounds may depend on the fixed comparable ranges. The ordered prime pairs can also be replaced by unordered pairs, at the cost of a factor of two.

## 1. Exact full-period near orthogonality

Average over any common full period of the kernels (for example a common multiple of all $pqr$), and denote this normalized mean by $\mathbb E_{\rm per}$. Then
\[
          \mathbb E_{\rm per}|\mathcal K(m)|^2
          \ll_\eta M^\eta/Z^2 .
          \tag{1}
\]
For two kernels write $D=qr,D'=q'r'$, $\ell=\operatorname{lcm}(p,p')$, and put $m=\ell t$ using the two divisibility constraints. The density factor is $1/\ell$. If a sieve prime $s$ appears only in $D$, its local complete average is zero unless $s\mid \ell/p$, equivalently $s\mid p'$ because $(s,p)=1$. The same holds interchanged.

* Disjoint $D,D'$ are exactly orthogonal: a nonzero average would require $D\mid p'$, impossible since $D>M$.
* If $D,D'$ share just $s$, the two exclusive primes must respectively divide the two other lengths. For fixed $(p,D)$ at most two such $D'$ are possible, since $p\le M<Y^2$ has at most one prime factor in $\mathcal P$. For the exclusive factor $r$ of $D$, the sum over the necessary $p'$ multiples of $r$ of $1/\ell$ is $O_\eta(M^\eta/(pr))$: write $p'=rj$, and use $(p,r)=1$ and $\sum_{j\le M}\gcd(p,j)/j\le\tau(p)(1+\log M)$.
* If $D=D'$ and $p\ne p'$, both slopes in $t$ are nonzero modulo both primes. Their roots agree modulo a prime $s\mid D$ exactly when $p^3\equiv p'^3\pmod s$, hence $p\equiv p'\pmod s$. They cannot agree at both since $p,p'\le M<D$. At a prime where the roots differ, the normalized complete correlation of the two Legendre symbols has absolute value $1/s$: by dividing and changing variables, the sum for two distinct shifts is the standard identity $\sum_{x\bmod s}(\frac{x(x-1)}s)=-1$ (equivalently count points on the split conic $u^2-v^2=1$). Consequently the sum of cross terms in this row is $O_\eta(M^\eta/(pY))$, using the same harmonic divisor bound. The diagonal is at most $1/p$.

Thus the absolute row sum of the complete Gram matrix is $O_\eta(M^\eta/p)$. Sum over $p$ using the harmonic bound and over $O(Z^2)$ choices of $D$, and apply the factor $Z^{-4}$ to prove (1).

## 2. An unconditional, weaker bound on the actual ambient interval

For $X\asymp M^3$,
\[
 \frac1X\sum_{0<|m|\le X}|\mathcal K(m)|^2
       \ll_\eta M^{-1/8+\eta}.
       \tag{2}
\]
This applies to arbitrary candidate-length subsets, but with **no** cubic weights in the norm. Pairs of $D,D'$ that share any prime, including equality, contribute $O_\eta(M^\eta/Z)$: there are $O(Z^3)$ such pairs and, for $m\ne0$, both sums over $p\mid m$ are at most $\tau(|m|)$. It remains to treat disjoint $D,D'$.

As before write $m=\ell t$. At each prime that appears in either modulus, the single character on $t$ is either constant or is a nonconstant affine Legendre character. At least one is nonconstant since $D>M$. By CRT the product is a constant of absolute value at most one times a translate of a primitive quadratic character modulo a squarefree $R\mid DD'$. Apply the $r=2$ [Burgess inequality](https://doi.org/10.1112/plms/s3-13.1.524) on $0<\pm t\le X/\ell$, with complete periods canceled if necessary. The absolute incomplete correlation, before the $1/X$ factor, is at most
\[
     O_\eta\bigl((X/\ell)^{1/2}R^{3/16+\eta}\bigr).
\]
The estimate is valid when $X/\ell<1$ since the sum is empty, and when $X/\ell>R$ by reducing the count of terms modulo the nonprincipal period. Uniformly $R\ll M^2$. Moreover,
\[
 \sum_{p,p'\le M} \operatorname{lcm}(p,p')^{-1/2}
 \le \sum_{g\le M}g^{-1/2}
       \left(\sum_{u\le M/g}u^{-1/2}\right)^2
 \ll M .
\]
After summing over $p,p'$ and canceling the $O(Z^4)$ pairs of disjoint moduli against the normalization, the bound in (2) is $M^\eta X^{-1/2}M^{3/8}M\ll M^{-1/8+\eta}$, in addition to the smaller shared-prime contribution. This is a genuine power saving on the natural interval, weaker than the complete-period bound.

## 3. Why neither step already proves the weighted target

A formal bound using (2) and Cauchy on $\sum_m Q(m)\mathcal K(m)$ is
$O_\eta(M^{23/16+\eta}\|Q\|_2)$. Even if one had the random-scale $\|Q\|_2\ll M^\eta n^3$ for six-endpoint weights, which is not available uniformly, this would be $M^{47/16+\eta}$ at $n\asymp\sqrt M$, instead of the needed $M^{5/2+\eta}$. The exact exponent gap is $7/16$. Furthermore, even replacing the Burgess bound **separately** for each typical coprime pair of macroscopic lengths by square-root cancellation in its $t$-interval of length $\asymp M$ would leave a normalized kernel second-moment bound of order $M^{-1/2}$ after absolute summation over order $M^2$ length pairs, weaker than the $M^{-1}$ complete-period scale. This is a comparison of methods, not a lower bound for the actual kernel variance.

The useful next target is therefore joint cancellation after grouping many $(p,p',D,D')$, or a direct estimate of the *weighted* signed sum using the phases in the exact Fourier formula. Neither more estimates of isolated length fibers nor treating all residues as approximately flat would prove the claimed theorem. In particular, no analytic estimate stated in this note removes the remaining private `sorry`.


## 4. Stronger ambient mean square by keeping the length diagonal

The earlier absolute pair-of-length estimate is not optimal. For any odd sieve primes in $[Y,2Y]$ greater than $3$, with $Z$ of them, at any $X\ge2$ the same kernel obeys
\[
 \frac1X\sum_{0<|m|\le X}|\mathcal K(m)|^2
 \ll_\eta X^\eta\left(\frac{1+\log M}{Z^2}
                   +\frac{M Y^2\log(2Y)}{X}\right).
 \tag{3}
\]
In particular for $X\asymp M^3$ and $Y\asymp n\asymp\sqrt M$ this gives $O_\eta(M^{-1+\eta})$ on the actual interval, matching the full-period order up to small powers. This supersedes (2) in that range and requires no Burgess estimate.

**Proof.** For $m\ne0$, only divisor-many $p$ contribute. Use Cauchy at each $m$ to absorb all $p,p'$ cross terms at cost $O_\eta(X^\eta)$ and then sum the **same-length** contributions. Writing $m=pk$, these are the second moments on $0<|k|\le X/p$ of
\[
 H_p(k)=\frac1{Z^2}\sum_{\substack{q,r\in\mathcal P,\ q\ne r\\(qr,p)=1}}
                \left(\frac{3(4k-p^2)}{qr}\right).
\]
Expand the square. Equal prime products give $O(X/(pZ^2))$ since there are $O(Z^2)$ ordered equal-product pairs. For disjoint prime products the two characters share the same affine argument, so their product is a translate of a primitive Dirichlet character of conductor $\asymp Y^4$, times a constant of modulus one. Completion (or Pólya–Vinogradov) bounds each interval sum by $O(Y^2\log(2Y))$, unchanged by omitting $k=0$. For products sharing one prime $s$, the two remaining primes give a primitive quadratic character of conductor $\asymp Y^2$ and the squared local factor at $s$ removes at most one progression $k\bmod s$. In the subtracted progression, the new affine slope is still invertible modulo the other two primes, so the same completion bound $O(Y\log(2Y))$ holds. There are only $O(Z^3)$ such ordered pairs; treating them by the larger bound also suffices. This proves
\[
       \sum_{0<|k|\le X/p}|H_p(k)|^2
       \ll X/(pZ^2)+Y^2\log(2Y).
\]
Sum over the candidate lengths $p\le M$, divide by $X$, and use $\sum_{p\le M}p^{-1}\le 1+\log M$. ∎

**The precise remaining issue is now weighted, not unweighted.** At $n\asymp\sqrt M$, (3) gives $\|\mathcal K\|_{\ell^2(0<|m|\ll M^3)}\ll M^\eta n^2$. Cauchy would thus suffice for the signed character term if $\|Q\|_2\ll M^\eta n^3$, but that is **not a good new hypothesis**. It is false in general: the padded scaled interval from [the variance counterexample](divisor-square-sieve-cross-term.md) contains $L\asymp n$ points on a dilate of $[1,L]$, whose six-point weights have total mass $L^6$ and support of size $O(L^3)$, giving $\|Q\|_2\gg L^{9/2}$ by Cauchy. And if the stronger $\|Q\|_2\ll M^\eta n^3$ did hold for a set, the original collision count already follows without the sieve: $\sum_m Q(m)r(m)$, with $r(m)$ the one-chord multiplicity, is $O_\eta(M^\eta n^4)$ by the usual divisor $L^2$ bound $\|r\|_2\ll_\eta M^\eta n$. Even $\|Q\|_2\ll M^\eta n^4$ suffices through this direct method.

Thus (3) removes a genuine analytic loss at the natural interval, but simply pairing it with a global $\ell^2$ estimate of $Q$ is not a path to the stronger result. The next needed input is *alignment-specific*: use the oscillatory form of $\mathcal K$ against the remaining structured large values of $Q$, rather than independent norms, or derive a usable inverse statement for the heavy configurations. This note does not claim either input.



## 5. Sharpness of the unweighted order for the enlarged macroscopic lengths

The order in (3) at the critical density cannot generally be improved by selecting more primes or optimizing completion, once the candidate lengths have been enlarged to a full macroscopic interval. Indeed, take for example lengths $p\in[M/2,M]$ and integer pairs $a\in[7M/8,M]$, $b\in[1,M/8]$. There are $\gg M^2$ such pairs, and $m=a^3-b^3$ is nonzero and of order $M^3$. The counting divisor bound for one cubic difference gives $\gg_\eta M^{2-\eta}$ *distinct* such $m$. For each of them at least one candidate $p=a-b$ makes $3p(4m-p^3)=(3p(a+b))^2$ a positive square. If the sieve primes all have size a fixed positive power of $M$, then only $O(1)$ divide that square. Consequently its same-length summand satisfies
\[
 H_p(m/p)=Z^{-2}\left[\left(\sum_{q\in\mathcal P}\chi_q(N)\right)^2-\sum_{q\in\mathcal P}\chi_q(N)^2\right]=1-O(1/Z).
\]
For any other contributing length, square or not, the same formula gives $H_{p'}(m/p')\ge-1/Z$. There are only divisor-many $p'\mid m$. If $Z$ grows polynomially, their total possible negative contribution is $o(1)$ after choosing the divisor exponent small enough. Therefore $\mathcal K(m)\ge1/2$ on $\gg_\eta M^{2-\eta}$ distinct inputs. It follows that the unweighted normalized mean square on $|m|\ll M^3$ is $\gg_\eta M^{-1-\eta}$.

This tests the **enlarged kernel** and is not a lower bound for the weighted collision error. It also does not imply the lower bound for every sparse candidate-length set. It isolates a reason why the next improvement has to use either the actual cubic weights and signs jointly, or a detector that retains information about endpoint membership beyond the square test and the horizontal length.

