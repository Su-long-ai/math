# The absolute Gauss-frequency estimate loses a full power of $n$

This concerns the actual six-endpoint weights, not arbitrary weights or a variance of all residue classes. The notation is from [the signed kernel](signed-sieve-kernel.md) and [the complete Fourier detector](divisor-square-sieve-cross-term.md#5-signed-complete-fourier-form-without-positivity-truncation).

Let $A\subset[1,M]\cap\mathbb Z$ with $n=|A|\asymp\sqrt M$. Use sieve primes $\mathcal P$ in a fixed comparable interval of order $n$, all $2\bmod 3$ and all greater than $\sqrt M$; let $Z=|\mathcal P|\asymp n/\log n$. Write $D=qr$ for distinct sieve primes and let $\mathcal L\subset[1,M]\cap\mathbb Z$ denote the candidate lengths, with $L=|\mathcal L|$. It is enough that $L\gg n$ with a fixed implied constant. In particular the conclusions apply if $\mathcal L=(A-A)\cap\mathbb Z_{>0}$ has order $n^2$, or if the candidate set is enlarged to all lengths. No primality assumption is made on the lengths.

Write $F(\alpha)=\sum_{a\in A}e(\alpha a^3)$ and let $Q(m)$ be the Fourier coefficients of $|F|^6$. Replacing the phase of every coefficient in (5) by its absolute value, after precisely removing the $m=0$ term, leads to the quantity
$$
\mathcal B_{\rm abs}=
 \frac1{Z^2}\sum_{\substack{q,r\in\mathcal P\\q\ne r}}
 \sum_{\substack{p\in\mathcal L\$p,D)=1}}
        \frac{\sqrt D}{pD}\!
 \sum_{\substack{b\bmod pD\$b,D)=1}}
       \left||F(b/(pD))|^6-Q(0)\right| .
$$
In fact $\mathcal B_{\rm abs}\gg L n^4$ for sufficiently large $M$. Thus at $L\asymp n^2$ the frequencywise absolute-value method pays at least $n^6$ before any signed cancellation, rather than the desired $M^\eta n^5$. The same lower bound holds if $Q(0)$ in this surrogate is replaced by any nonnegative constant, allowed even to depend on $(p,q,r)$. This is not a lower bound for the **signed** sieve correlation.

### Primitive-grid moments

For an integer $k$, let $E_4(k)$ count $a_1^3+a_2^3-a_3^3-a_4^3\equiv0\bmod k$ with $a_i\in A$, and let $E_4^{=}$ denote exact equality. Orthogonality gives the normalized fourth moment $E_4(k)$ on the $k$-grid. Also $E_4^{=}\ll_\eta M^\eta n^2$: once the positive sum of two cubes is fixed, choose its divisor $a_1+a_2$ and recover $a_1a_2$, leaving a divisor-size fiber.

On the whole $pD$-grid the normalized second moment is exactly $n$. Indeed $D>M$, and cubing is a permutation modulo both $q$ and $r$, so congruent cubes modulo $pD$ must have congruent roots modulo $D$, hence the same input in $[1,M]$. The normalized fourth moment on that grid is at least $2n^2-n$ from the two slot permutations, with the all-equal overlap subtracted.

Deleting the frequencies divisible by $q$ or $r$ removes normalized fourth-moment mass at most
$$
 \frac{E_4(pr)}q+\frac{E_4(pq)}r.
$$
For example $b=qc\bmod pD$ contributes the entire $pr$-grid scaled by $1/q$ in the $pD$-grid's normalized counting measure. For the deletions we have
$$
 \sum_{p\in\mathcal L}\sum_{r\in\mathcal P}E_4(pr)
 \le LZ E_4^{=}+O_\eta(M^\eta n^4).
$$
To see this, each of the $n^4$ quadruples contributing a nonzero difference $m$ only allows pairs $(p,r)$ with $pr\mid m$; both $p$ and $r$ divide $m$, so at most $\tau(|m|)^2\ll_\eta M^\eta$ pairs occur. The normalized average deletion cost, over all $LZ(Z-1)$ triples $(p,q,r)$ with $q\ne r$, is therefore
$$
 \ll_\eta M^\eta\left(n+\frac{n^3}{LZ}\right)=o(n^2)
$$
on taking any sufficiently small fixed $\eta>0$. For each $p\le M$, at most one sieve prime can divide it because their pairwise products exceed $M$; eliminating $(p,D)>1$ therefore removes only $O(1/Z)$ of the triples. By Markov, on a $1-o(1)$ proportion of the remaining triples the deletion cost is $o(n^2)$.

For each such triple, use probability measure on exactly those $b\bmod pD$ with $(b,D)=1$. Their proportion in the full grid is $\theta=(1-1/q)(1-1/r)=1-o(1)$. For the nonnegative variable $X=|F(b/(pD))|^2$ the resulting moments satisfy
$$
 \mathbb E X\le n/\theta=(1+o(1))n,\qquad
 \mathbb E X^2\ge (2-o(1))n^2 .
$$
The second inequality uses the absolute amount $o(n^2)$ removed from the full normalized fourth moment, and passing to the primitive-grid probability can only increase the result of the deletion.

### Why subtracting the constant coefficient does not save the method

For any $c\ge0$, let $\delta=\mathbb E|X^3-c|/n^3$. The elementary bound $|u^s-v^s|\le |u-v|^s$ for nonnegative $u,v$ and $0<s\le1$, followed by concavity of the $s$-power, gives
$$
 |\mathbb EX-c^{1/3}|\le\delta^{1/3} n,\qquad
 |\mathbb EX^2-c^{2/3}|\le\delta^{2/3} n^2 .
$$
If $\delta$ were smaller than a fixed sufficiently small constant, these inequalities would force
$$
 (2-o(1))n^2\le
 \big[(1+o(1)+\delta^{1/3})^2+\delta^{2/3}\big]n^2,
$$
a contradiction. Thus the mean deviation on the primitive grid is $\gg n^3$, even after subtracting $c=Q(0)$. The normalized Gauss amplitude is $\sqrt D/(pD)$; summing over the $\theta pD$ primitive $b$'s pays $\gg\sqrt D\,n^3\asymp n^4$ for each good triple. Averaging the $q,r$ pairs and summing over lengths proves $\mathcal B_{\rm abs}\gg L n^4$.

Sets with $L\asymp n^2$ in this density range exist. For example for an odd prime $s$, let $M=2s^2$ and $A=\{1+2si+(i^2\bmod s):0\le i<s\}$. Equality of two pair sums first identifies the sum of the indices as integers, since the two residue sums differ by less than $2s$. Modulo $s$ the sums of squares then identify the products, so the index pairs agree up to order. This gives $L=\binom{s}{2}$ and $n=s\asymp\sqrt M$. The absolute-value obstruction is therefore nonvacuous even without enlarging the length set.
