# Divisor–square detector for the unrecovered horizontal cross term

This is a precise **conditional analytic input**, independent of the private #5737 variables. The divisor enumeration and square-sieve reduction are proved below. The new character-cancellation inequality is **not** proved. Work with pure cubes and positive endpoints.

## 1. Candidates containing every unremoved collision

Let $A\subseteq[1,M]\cap\mathbb Z$, $n=|A|$, and fix a positive $\kappa$ with $n\ge M^\kappa$. A nonzero ordered chord is specified by its signed length $p$ and sum $s$ of its two endpoints; its value is
\[
  v=\frac{p(p^2+3s^2)}4 .
\]
For a scalar equation $v_1-v_2+v_3=v_4$, reverse signs simultaneously if necessary so that $v_4>0$. Let $t=v_1-v_2$, $w=v_3$, and $m=t+w$. Choose the first three chords (with multiplicity), then choose a positive candidate $p$ in $A-A$ dividing $m$. Impose $m>0$ and $4m>p^3$, both necessary, and put $k=m/p$. Let $w_p(k)$ be the resulting weight on $k$ given $p$, i.e. the number of such ordered choices of the first three chords. One may retain any **explicit necessary** cuts known from these first three chords, $m$, and $p$: for instance, both horizontal and scalar common-divisor cuts in the associated notes. Do not assume knowledge of the fourth endpoints to define a prospective sufficient character estimate. The unrestricted weights themselves also give an admissible, potentially stronger version of this criterion.

The positive integer
\[
        N(p,k)=3p(4m-p^3)=3p^2(4k-p^2)
        \tag{1}
\]
has size $O(M^4)$. For a true fourth chord, it equals $(3ps)^2$. Conversely, given $p,k$ a positive square can yield **at most one** fourth chord: $s=\sqrt{N}/(3p)$ is determined positively, and checking parity, integrality, and membership in $A$ can only remove it. To bound a residual with $u\ne v$, just retain the candidate inequality $h_1-h_2\ne p-h_3$ with signs consistently assigned in the collision. The all-nonzero candidates already have at most $O_\eta(M^\eta n^6)$ total weight, since each of the $O(n^6)$ choices of three chords admits only divisor-many $p\mid m$. The square condition promises one further power saving; it does not follow from that first factorization.

## 2. Specific mixed character sum that would suffice

Take the odd primes $\mathcal P\subset[n,2n]$ (omit 3 if needed) and put $Z=|\mathcal P|$. For sufficiently large $M$ depending on $\kappa$, $Z\gg n/\log n$ and every nonzero $N$ in (1) is divisible by only $O_\kappa(1)$ of these primes. If $N$ is a square, then $\sum_{q\in\mathcal P}(\frac Nq)\ge Z-O_\kappa(1)$. Squaring, summing with the weights, and bounding the diagonal gives the elementary weighted [Heath–Brown square-sieve inequality](https://doi.org/10.1007/BF01475576) in this setup:
\[
 \text{retained collision count}\ll_{\kappa,\eta}
 M^\eta n^5+\frac1{Z^2}\sum_{\substack{q,r\in\mathcal P\\q\ne r}}
 |\mathcal S(qr)|,
 \quad
 \mathcal S(D)=\sum_{\substack{p\\(p,D)=1}}\sum_k w_p(k)
    \left(\frac{3(4k-p^2)}{D}\right).
 \tag{2}
\]
Each $p$ not coprime to $D$ contributes zero to the corresponding Jacobi symbol of $N$. Each remaining $p^2$ disappears from that symbol. Logarithms are absorbed into $M^\eta$ with intermediate exponents decreased. Thus controlling the **average** in (2) at $M^\eta n^5$ would prove the desired count for this retained class. A pointwise bound on a fixed cubic level is not required. For the whole main target, the already controlled regimes and (if applied) previously proved cuts must also be accounted for. Do not assume an arbitrary restriction of the weights inherits cancellation; positivity permits upper bounding with a suitable larger candidate set before applying (2), not transferring a signed bound to an arbitrary subcollection.

## 3. A stronger sufficient variance target, with full exponents

For $D=qr$ let
\[
 W_{p,D}(a)=\sum_{k\equiv a\bmod D}w_p(k),\qquad W_p=\sum_k w_p(k),
 \qquad
 \mathcal V(D)=\sum_p\sum_{a\bmod D}\left|W_{p,D}(a)-W_p/D\right|^2 .
\]
For $D$ odd and coprime to 3, the reduced Jacobi character as a function of $a$ has zero complete sum and squared norm at most $D$. There are at most $n^2$ values of $p$, and $D\ll n^2$. Thus two Cauchy inequalities give
\[
       |\mathcal S(D)|\le O(n^2)\sqrt{\mathcal V(D)}.
\]
It is more than sufficient to prove the weighted second moment condition
\[
 \boxed{\quad
    Z^{-2}\sum_{q\ne r\in\mathcal P}\mathcal V(qr)
          \ll_{\kappa,\eta} M^\eta n^6
    \quad}
 \tag{3}
\]
by one more Cauchy. Explicitly $\mathcal V(D)$ counts same-length pairs of **three-chord sums** matching modulo $pD$, after subtraction of their constant-residue contribution: expand the square to obtain $\sum_p (\sum_{k\equiv k'(\mathrm{mod}\,D)} w_p(k)w_p(k')-W_p^2/D)$. At $n\asymp\sqrt M$, the sieve moduli are $D\asymp M$; long $p$ can also have size close to $M$. Replacing the variance by an unweighted complete character sum, or by the number of input chords in each length class, is not justified. These are *sparse, divisor-selected* weights on $k$, not arbitrary coefficients to which a square-root cancellation statement applies.

Equations (2) and (3) separate an explicit missing estimate from the already proved local arithmetic. (3) is stronger than necessary; proving it by bounding all sixth-moment weights pointwise would recreate an earlier bottleneck. The main theorem is **not** claimed here. Next testable step: remove exact repeated-endpoint families in $w_p$, measure their contribution to $\mathcal V(D)$, and estimate the remaining twisted sum directly, so that excessive variance in directions orthogonal to the Jacobi character is not paid. Any numerical experiments on these weights are not proofs of the indicated asymptotic cancellation.

## 4. Counterexample to a uniform Poisson-scale variance bound

The sufficient variance estimate (3) is **false** for the broad weights, even if only candidates with six distinct endpoints, all four macroscopic horizontal lengths, and unequal horizontal defects are kept. This is a counterexample to (3), **not** to the signed Jacobi estimate (2) or to the cubic eighth moment. It does not show that (3) fails after *every* more specialized arithmetic pruning.

Take a large integer $L$, a power of two $g$ with $L\le g<2L$, and $M=gL$. Use a core $A_0=g[1,L]$. Add a Sidon set of size $\asymp L^{4/5}$ in $[1,M]$ and let $A$ be the union. Concretely, for an odd prime $a\asymp L^{4/5}$ take $\{1+2ai+(i^2\bmod a):0\le i<a\}$ (as in [the nonlinear-fibre note](nonlinear-fixed-h-counterexample.md)); it fits, and its pair sums are distinct up to order. Thus $n=L+O(L^{4/5})\asymp\sqrt M$ and $|2A-2A|\gg L^{8/5}$. The public middle-density and expansion conditions both hold for all fixed $0<\varepsilon\le1/2$ at sufficiently large $L$.

Consider the candidate lengths $p=g j$ for primes $j\equiv2\pmod 3$ in $[0.91L,0.94L]$. There are $\gg L/\log L$ such $j$ by the prime number theorem in a fixed progression, and $p\in A-A$. A core choice of the first three chords gives $m=g^3 m_0$ with $0<m_0\le3L^3$; since $j$ is odd, $p\mid m$ is exactly $j\mid m_0$. Thus the values of $k=m/p$ reached by core candidates lie in $g^2[1,\lfloor3L^3/j\rfloor]$, a set of size at most $3.30L^2$.

For each such $j$, the **mass** of core candidates for $p$ is $\gg L^5$, even with the indicated nondegeneracy cuts. Write
\[
  m_0=x_1^3-y_1^3+x_2^3-y_2^3+x_3^3-y_3^3
\]
(the second chord is oriented negatively in $v_1-v_2+v_3$). Choose distinct $x_i\in[0.90L,L]$ and $y_1,y_2\in[0.10L,0.20L]$, with $y_1\ne y_2$. The condition modulo $j$ uniquely determines $y_3$ in $[1,j]$ because cubing is a permutation modulo $j$. For each $x_1,x_2,x_3,y_1$, as $y_2$ ranges over its interval the output $y_3$ is injective: both its cube and $y_2^3$ determine the relevant residue. Exclude $y_3$ equal to one of the other five endpoints, $|x_3-y_3|<0.01L$, or $|p/g-(x_3-y_3)|<0.01L$. Equality $y_3=y_2$ costs at most one further choice, since it fixes $2y_2^3$ modulo the odd prime $j$. Thus at most $0.04L+O(1)$ choices of $y_2$ are lost, leaving $\gg L$ choices per quadruple. The remaining first two gaps have absolute lengths at least $0.70L$ in indices and the third at least $0.01L$. Moreover $m_0\ge[3(0.90)^3-2(0.20)^3-1]L^3>L^3$, so $4m>p^3$. The first horizontal defect is $(x_1-y_1)+(x_2-y_2)\ge1.4L$, whereas the second is $j-(x_3-y_3)\le j<0.94L$ (the third gap is positive since $x_3\ge0.90L$, except possibly $y_3>x_3$ by at most $0.04L$, which still leaves the second defect $<0.98L$). Their scaled separation is a fixed multiple of $M$, and both can be taken macroscopic. This proves the mass lower bound. The proof works for the full weights, or for the choice restricting all four lengths and both ordinary defects to exceed $M^{1-\sigma}$ in absolute value for any fixed $\sigma>0$, and requiring these six endpoints distinct.

Fix sieve primes $q,r\in[1.95n,2n]$, $q\ne r$, so $D=qr>3.8L^2$ for large $L$. A positive fraction of ordered sieve pairs lies here by the prime number theorem. For each selected row $p=g j$, let $B_p$ be the possible core residues of $k\bmod D$. Its complement contains a fixed positive fraction of the residues, since $|B_p|\le3.30L^2<0.87D$. Every weight in that complement comes from the padding. The total candidate mass from choices using a padding endpoint, summed over **all** rows $p$, is $O_\eta(M^\eta n^5 L^{4/5})=o(L^6/\log L)$ upon taking sufficiently small fixed $\eta$. This follows just by choosing the other five endpoints then enumerating divisors of $m$. By contrast, the total core mass on the selected rows is $\gg L^6/\log L$. Hence
\[
 -\sum_{p=g j}\sum_{a\notin B_p}
       \left(W_{p,D}(a)-W_p/D\right)
 \gg L^6/\log L.
\]
Cauchy on at most $O(LD)=O(L^3)$ row--residue cells proves $\mathcal V(D)\gg L^9/(\log L)^2$. Averaging over the positive proportion of sieve pairs proves the same lower bound for the left-hand side of (3). This violates (3) for all sufficiently small $\eta$.

The obstruction is meaningful for choosing the next proof input: an unrestricted approximation by flat residue weights is too strong, whereas the signed Jacobi characters could be nearly orthogonal to this nonuniformity. Also, stripping repeats among the first six endpoints is harmless **before** sieving: a repeated pair of slots reduces the mass to $O_\eta(M^\eta n^5)$ by fixing the common value and four remaining endpoints, then choosing a divisor. It does not fix the above variance obstruction.


## 5. Signed complete Fourier form without positivity truncation

There is also a clean way to keep the *sign* of the sieve average. It changes the analytic problem and avoids assuming the false variance bound. Allow all first six endpoints (including repeats) and all $m$ of either sign. Use the detector $\big|\sum_{q\in\mathcal P}(\frac{N}{q})\big|^2$, whose weights are nonnegative even when $N\le0$. Every original true lift with $N>0$ is still detected, and the enlargement requires no estimate for arbitrary subcollections of a signed sum.

Let $F(\alpha)=\sum_{a\in A}e(\alpha a^3)$ and let $Q(m)$ be the coefficient of $e(\alpha m)$ in $|F(\alpha)|^6$. Use weights $w_p(k)=Q(pk)$ for every positive length $p\in A-A$ and all integers $k$. The mass with nonzero $m$ is at most $O_\eta(M^\eta n^6)$ by the divisor bound. At $m=0$ use $Q(0)=\int |F|^6\le n^2\int|F|^4\ll_\eta M^\eta n^4$ and at most $n^2$ choices of $p$; the diagonal budget therefore stays unchanged. If desired, take the sieve primes $\mathcal P$ with equal numbers in the two reduced classes modulo $3$ (still $\gg n/\log n$ by the prime number theorem in those fixed progressions). At $m=0$, $N=-3p^4$ and each prime not dividing $p$ has Legendre symbol equal to $+1$ for $q\equiv1\bmod3$ and $-1$ for $q\equiv2\bmod3$. Thus, for each $p$, the squared detector is only $O_\kappa(1)$ there, not $Z^2$. With the $Z^{-2}$ normalization the entire $m=0$ contribution is $O_{\kappa,\eta}(M^\eta n^4)$.

Fix $D=qr$ with distinct primes $q,r>3$, put $\chi_D=(\frac{\cdot}{D})$, and denote the primitive quadratic Gauss sum by $\tau_D=\sum_{x\bmod D}\chi_D(x)e(x/D)$. For $(p,D)=1$, the function
\[
 K_{p,D}(m)=1_{p\mid m}\chi_D\bigl(3(4m/p-p^2)\bigr)
\]
is periodic modulo $pD$. Its normalized Fourier coefficient at $b\bmod pD$ is exactly
\[
 \widehat K_{p,D}(b)=\frac{\tau_D}{pD}\,
             \chi_D(-3b)\,
             e\!\left(-\frac{\overline4\, b p^2}{D}\right),
 \tag{4}
\]
where $\overline4$ is the inverse of $4$ modulo $D$. To check this, put $m=pk$ in the finite transform and substitute $x=4k-p^2$; multiplication by $\overline4$ is by a square in the quadratic character. In particular $\widehat K=0$ unless $(b,D)=1$ and $|\tau_D|=\sqrt{D}$. Exact Fourier inversion gives the complete version of the mixed twisted sum:
\[
 \mathcal S_{\rm full}(D)=
 \sum_{\substack{p\in (A-A)\cap\mathbb Z_{>0}\\(p,D)=1}}
 \ \sum_{b\bmod pD} \widehat K_{p,D}(b)\,
       \left|F\!\left(\frac b{pD}\right)\right|^6 .
 \tag{5}
\]
There is **no absolute value on each summand** in the actual sieve average: it is enough to bound the signed ordered-pair sum $Z^{-2}\sum_{q\ne r}\mathcal S_{\rm full}(qr)$ from above by $M^\eta n^5$. The conjugation pairing in (5) makes each $\mathcal S_{\rm full}(D)$ real. Section 4 does not refute this different, weaker target. Bounding separately by the absolute value of the Gauss coefficient in (4) costs $\sqrt D$ times the normalized sixth moment at each modulus $pD$; it does not express the cancellation needed at $D\asymp n^2$. Formula (5), with the phase $\chi_D(-3b)e(-\overline4 b p^2/D)$ kept intact, is a concrete input for a subsequent signed large-sieve or restriction argument.

