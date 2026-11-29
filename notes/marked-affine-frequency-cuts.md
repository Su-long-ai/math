# Near-full affine frequency cuts for the actual marked edge

This continues the [membership-aware marked test](marked-length-modular-test.md), not the detector that squares an ambient chord center. Let $A\subset[1,M]\cap\mathbb Z$, $n\ge M^\kappa$ for fixed $\kappa>0$, and fix an integral cubic $P$ of degree three. Write $v_1,v_2,v_3$ for three signed nonzero chord values from $P(A)$. The marked ordered endpoint pair $(x,y)\in A^2$ has $p=x-y>0$ and $v_p=P(x)-P(y)\ne0$. Set $m=v_1-v_2+v_3$ and $\Delta=m-v_p$. Assume that the selected marked lengths have at most one endpoint pair (in particular one may take ordinary Sidon $A$). Let $\mathcal L$ be the set of the selected marked lengths with nonzero value, $L=|\mathcal L|$, and $T^{\rm ex}$ the corresponding exact count. None of the proof requires short $p$: in particular $\mathcal L$ can consist of macroscopic lengths $p\asymp M$.

Choose sieve primes $\mathcal P\subset[n,2n]$ with $Z=|\mathcal P|\asymp n/\log n$; all averages below use the fixed normalization $1/Z$. The endpoint weights and the mark are both retained in the Fourier sum with modulus $pq$ for $q\in\mathcal P$.

## 1. Restricting to $q\nmid p$

For each exact tuple, only $O_\kappa(1)$ of the sieve primes divide its $p$. Hence restricting the **nonnegative modular comparisons** to $q\nmid p$ loses at most $O_\kappa(T^{\rm ex}/Z)$ of the exact contribution. It can only decrease the false contribution, already $O_{\kappa,P,\eta}(M^\eta n^5)$ in the one-prime marked comparison. Therefore the exact count is still bounded by $(1-O_\kappa(1/Z))^{-1}$ times the restricted averaged modular count for sufficiently large $M$. This reduction occurs before taking Fourier slices, not by dropping some signed summands by monotonicity.

## 2. Affine cosets in high reduced denominators

For each $(p,q)$ with $q\nmid p$, prescribe at most $B$ cosets
$$
               a\equiv b\pmod f,\qquad f\mid p,\quad f\ge R_1\ge1 .
$$
The cosets can depend on $A,p,q$ and hence on the marked endpoint pair, but **not** on the unknown first six endpoints of a contributing tuple. Let $\mathcal C(q)$ be the associated Fourier contribution, summing over $p$, where one may sum the coset indicators with multiplicity, or take the union if they are pairwise disjoint. Bounded weights of absolute value at most 1 on these cosets give the same bound. One may optionally intersect every coset with $\gcd(a,p)<R_0$ and $q\nmid a$. Then
$$
       \frac1Z\sum_{q\in\mathcal P}|\mathcal C(q)|
           \ll_{\kappa,P,\eta}
           B M^\eta\left(n^5+\frac{T^{\rm ex}}{R_1}\right).
           \tag{1}
$$
This can concern genuinely near-full reduced denominators. For instance if $p$ is prime, $f=p$ and $b\not\equiv0\bmod p$, all the coset's retained modes after $q\nmid a$ have denominator $pq$ in lowest terms. This is distinct from folding only the zero cosets $f\mid a$. A bounded number of such cosets with $R_1$ a fixed power of $M$ is therefore absorbable.

**Orthogonality.** With the actual marked phase included, the summand for each tuple is $e(a\Delta/(pq))/(pq)$. For any $u\mid p$ and any fixed residue $c\bmod u$, summing over the whole affine coset gives exactly
$$
 \frac1{pq}\!\sum_{\substack{a\bmod pq\\a\equiv c\bmod u}}\!
        e(a\Delta/(pq))
     =\frac1u\,1_{(p/u)q\mid\Delta}\,e(c\Delta/(pq)).
     \tag{2}
$$
In the optional gcd cut, the indicator of $\gcd(a,p)\ge R_0$ is a sum over $d\mid p,d\ge R_0$ and $e\mid p/d$ of $\mu(e)1_{de\mid a}$. Intersecting $de\mid a$ with the original $f$-coset gives the empty set or exactly one coset modulo $u=\operatorname{lcm}(de,f)\mid p$, with $u\ge R_1$. For each $p,q$ and $u$ there are at most $B(1+\tau(p)^2)$ terms, with coefficients of absolute value at most 1. Thus folding first and then applying the triangle inequality is legitimate. To impose $q\nmid a$, subtract $q\mid a$: since $q\nmid p$, this changes the coset modulus to $uq$, the prefactor to $1/(uq)$, and the divisibility test in (2) to $p/u\mid\Delta$.

**True and false tuples.** Exact tuples contribute to this absolute bound with weight at most $B M^\eta/R_1$, by $\sum_{u\mid p,\,u\ge R_1}1/u\le\tau(p)/R_1$. For false tuples with $m\ne0$, fix the first six endpoints and put $t=p/u$. Both kinds of folded congruence require $t\mid m$ since $t\mid p\mid v_p$; there are divisor-many choices of $t$. For each $t$, each $u\le M/t$ determines $p=tu$ and hence at most one actual marked pair. The sum of $1/u$ over these choices is $O(\log M)$. For the first kind of congruence, the nonzero integer $\Delta/t$ has size $O_P(M^3)$, so only $O_{P,\kappa}(1)$ of the sieve primes divide it; this gives the $1/Z$ saving. For the subtracted kind, the explicit $1/q$ gives the same saving up to logarithms, even though the sieve prime need not divide $\Delta/t$. These bounds dominate all possible coset choices, so hold even when they depend on $q$. When $m=0$ there are $O_{P,\eta}(M^\eta n^4)$ six-endpoint tuples by the ordinary sixth-moment estimate $ \int |F|^6\le n^2\int |F|^4$, $F(\alpha)=\sum_{a\in A}e(\alpha P(a))$. Append at most $L\le n^2$ marks and the same divisor and prime budgets in each row (now $\Delta=-v_p\ne0$). This proves (1).

The condition of a small chosen coset family is substantive. For prime $p$, covering all the nonzero residue classes $b\bmod p$ by $f=p$ costs $p-1$ cosets; (1) does not bound their whole union at the target scale.

## 3. Exact obstruction to discarding the marked phase

Assume now $L\asymp n^2$, and fix $R_0=M^\delta$ with a constant $\delta>0$. Let
$$
 Q_0=\int_{\mathbb T}|F|^6,\qquad
 \mathcal A_{\rm near}
 =\frac1Z\sum_{q\in\mathcal P}\sum_{\substack{p\in\mathcal L\\q\nmid p}}
       \frac1{pq}\!\!\sum_{\substack{a\bmod pq\\\gcd(a,p)<R_0,\ q\nmid a}}
          |F(a/(pq))|^6 .
$$
This is exactly what termwise magnitudes produce from the full six-endpoint weight, since each genuine marked endpoint pair has phase of modulus one. For every fixed $\eta>0$,
$$
 \mathcal A_{\rm near}
  =LQ_0+
      O_{\kappa,P,\eta}\left(M^\eta n^5+
           LQ_0\left(\frac{M^\eta}{R_0}+\frac1Z+\frac1n\right)\right).
       \tag{3}
$$
In particular by shrinking the intermediate exponent below $\delta$, the error multiplying $LQ_0$ is $o(1)$ times that term. Thus a target bound by this frequencywise absolute-value method is equivalent to $Q_0\ll_\eta M^\eta n^3$ (for all $\eta>0$), the sharp sixth moment restricted to these input sets. This is not a proof or disproof of that moment bound. Unlike the absolute square-detector estimate, no extra $\sqrt D$ Gauss factor is present here.

For the proof, let $Q(m)$ be the coefficient of $e(\alpha m)$ in $|F|^6$, so $Q(m)\ge0$, $\sum_m Q(m)=n^6$, and its value at $m=0$ is $Q_0$. Write $E_6(k)=\sum_{k\mid m}Q(m)$ for the normalized sixth moment on the $k$-grid. Summing $E_6(pq)$ over all $p,q$, and averaging over $q$, gives
$$
           LQ_0+O_{\eta,P}(M^\eta n^6/Z).
$$
Each nonzero $m$ allows divisor-many $(p,q)$ because both divide $m=O_P(M^3)$. Removing $q\mid p$ costs $O_\kappa(LQ_0/Z)$ at $m=0$; at $m\ne0$ the same alias upper bound applies. Removing $q\mid a$ costs at most the average of $\sum_p E_6(p)/q$, which is $O_{\kappa,P,\eta}(LQ_0/n+M^\eta n^5)$ by divisor enumeration of $p\mid m$. The removed modes with $\gcd(a,p)\ge R_0$ are covered by $d\mid a$ with $d\mid p,d\ge R_0$. Their nonnegative mass is at most
$$
 \frac1Z\sum_{p,q}\sum_{\substack{d\mid p\\d\ge R_0}}
       \frac1d\,E_6((p/d)q).
$$
The zero term again costs $\ll_\eta LQ_0M^\eta/R_0$. For each $m\ne0$ the new denominator $p/d$ and the prime $q$ are divisors of $m$; the sum over candidate $d$ costs just $O(\log M)$. This leaves the same $O_{\kappa,P,\eta}(M^\eta n^5)$ error after the $q$-averaging, with smaller intermediate exponents absorbing logarithms. This verifies (3).

The same diagnostic holds for precisely the nonzero first three chords: put $r_0=\#\{(a,b)\in A^2:P(a)=P(b)\}=O_P(n)$, $X=|F|^2$, and use $|(X-r_0)^3|$ instead of $X^3$. The difference of magnitudes is at most $O_P(n X^2+n^2 X+n^3)$. Its total cost on all these grids is $\ll_{\kappa,P,\eta} M^\eta n^5$: repeat the preceding divisor average for the fourth and second moments, whose exact zero coefficients are $O_{P,\eta}(M^\eta n^2)$ and $O_P(n)$ respectively, with nonzero alias masses $n^4$ and $n^2$ before the pair-divisor saving. Exact fourth-moment boundedness follows from the divisor-size representations of a nonzero difference of fixed cubic values, with $r_0=O_P(n)$ for the zero difference.

Finally even **exact centering** at $Q_0$ before taking magnitudes cannot avoid this diagnosis. Use the full-grid averaging measure $\frac1{Zpq}$ on each tuple $(p,q,a)$. The near-full domain has mass $(1-o(1))L$ by the same counting of deleted fractions. On the whole domain $\int X\ll_{\kappa,P,\eta} Ln+M^\eta n^2/Z=O_{\kappa,P}(Ln)$ for sufficiently small fixed $\eta$, using $L\asymp n^2$. By Markov, a positive proportion of the near-full domain has $X\le C_P n$ for a fixed sufficiently large $C_P$. Thus if $Q_0\ge 2 C_P^3 n^3$ the centered magnitude sum is $\gg LQ_0$, and if $Q_0=O_P(n^3)$ the target already holds for that surrogate. Its upper bound is $O(LQ_0+M^\eta n^5)$ by the triangle inequality and (3). Centering the nonzero-chord weight at its own zero coefficient changes these comparisons only by $O_{\kappa,P,\eta}(M^\eta n^5)$ using the same fourth-moment calculation and $r_0=O_P(n)$. Consequently the obstruction is not an artifact of zero modes.

The affine cuts bound some actual signed modes, and the absolute diagnosis identifies the moment estimate that would be needed to bound the whole remaining range without signs. Neither gives a bound for the generic signed near-full contribution.
