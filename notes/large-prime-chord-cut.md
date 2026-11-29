# Discarding pairs of chord values with a common large prime

Let $A\subseteq[1,M]\cap\mathbb Z$, $n=|A|\ge2$, and work with the pure cube. Write $v(a,b)=a^3-b^3$ for **ordered** chords with $a\ne b$. All counts retain endpoint multiplicity. Let $T_*$ be the number of four-chord collisions
\[
       v_1-v_2+v_3-v_4=0
\]
with all four chords nonzero. (Zero chords already cost $O_\eta(M^\eta n^5)$; see [the scalar bridge](direct-energy-bridge.md).) Fix $\rho>0$ and $P\ge M^\rho$. Let $T_{\mathrm{shared}}(P)$ count those collisions in which *some two* of the four signed values are both divisible by some prime $p\ge P$. This criterion concerns vertical values, not just horizontal lengths.

**Mixed estimate.** For every $\eta>0$,
\[
 T_{\mathrm{shared}}(P)
 \ll_{\eta,\rho} M^\eta n^{5/2}
 \left(1+\frac M{P^2}+\frac M{Pn}\right)^{1/2}\sqrt{T_*}.
 \tag{1}
\]
Consequently, at $P\ge\max(\sqrt M,M/n)$, the target $T_*\ll_\eta M^\eta n^5$ is *equivalent* (after reassigning the small exponents) to this same target for the complement $T_*-T_{\mathrm{shared}}(P)$. This is an **absorption** result, not a claimed independent $M^\eta n^5$ upper bound for the individual mixed count in (1).

## 1. Sum of same-prime four-chord energies

Write $e(x)=\exp(2\pi i x)$, $U=\sum_{a\ne b\in A}e(\alpha v(a,b))$, and $U_p$ for the restriction to $p\mid v(a,b)$. Put $W_p=\#\{a\ne b:p\mid v(a,b)\}$. All sums are finite since only primes dividing a nonzero chord contribute. Each $0<|v|\le M^3$ has at most $3/\rho$ primes at least $P$, whence
\[
 \sum_{p\ge P} W_p\ll_\rho n^2 .
\tag{2}
\]
Decompose $A$ into groups $A_{p,\gamma}=\{a:a^3=\gamma\bmod p\}$ of size $s_\gamma$, and put $F_{p,\gamma}=\sum_{a\in A_{p,\gamma}}e(\alpha a^3)$. Then
\[
 U_p=\sum_\gamma (|F_{p,\gamma}|^2-s_\gamma).
\]
The terms with $s_\gamma=0,1$ vanish. For $\gamma\ne0$, the group is the union of at most three classes $a\bmod p$, all nonzero. Each lies in a primitive arithmetic progression of index diameter at most $M/p$. The [progression estimate](localized-cubic-moments.md), using $J_1\ll1+M/p^2$ alone, gives on each class of size $s$ the eighth moment bound $O_\eta(M^\eta(1+M/p^2)s^5)$. Minkowski combines at most three classes with an absolute factor, then gives
\[
 \big\||F_{p,\gamma}|^2-s_\gamma\big\|_4
 \ll_\eta M^\eta (1+M/p^2)^{1/4}s_\gamma^{5/4}.
\]
Hölder in $\gamma$ gives $(\sum_{s_\gamma\ge2}s_\gamma^{5/4})^4\le n^3\sum_{s_\gamma\ge2}s_\gamma^2\le2n^3 W_p$. Thus **after summing over primes**, the fourth power of the norm of the nonzero-residue portion contributes at most $O_{\eta,\rho}(M^\eta(1+M/P^2)n^5)$.

For $\gamma=0$, the group consists of the endpoints divisible by $p$. Dividing them by $p$ preserves the cubic collision count (all phases are scaled by $p^3$). The [Hughes–Wooley cubic eighth moment, Theorem 4.1](https://arxiv.org/abs/1911.12262) on the smaller interval bounds the eighth moment by $O_\eta(M^\eta (M/p)s_0^4)$ for $p\le M$; there is no zero class when $p>M$. Each positive endpoint belongs to at most $1/\rho$ such zero classes, so $\sum_{p\ge P}s_0^4\ll_\rho n^4$. The triangle inequality in $L^4$, and $(x+y)^4\le8(x^4+y^4)$, now yield
\[
 \sum_{p\ge P}\int_0^1 U_p^4
 \ll_{\eta,\rho} M^\eta\left((1+M/P^2)n^5+(M/P)n^4\right).
 \tag{3}
\]
In particular, **all four** values sharing a large prime are bounded at the target scale unconditionally when $P\ge\max(\sqrt M,M/n)$. This also covers *three* values sharing such a prime, since the equation puts the fourth in the same divisibility class.

## 2. Two divisible chords, arbitrary partners

The coefficient $r_p(t)$ of $e(\alpha t)$ in $U_p^2$ counts two-chord pairs at level $t$. Only primes dividing $t$ contribute when $t\ne0$, and $|t|\le2M^3$. Hence weighted Cauchy gives
\[
 \sum_{t\ne0}\left(\sum_{p\ge P}r_p(t)\right)^2
 \ll_\rho \sum_{p\ge P}\sum_t r_p(t)^2.
\]
At $t=0$, the divisor bound for the representability of a nonzero difference of cubes gives $r_p(0)\ll_\eta M^\eta W_p$. Equation (2) handles this separate coefficient. Parseval and (3) therefore bound $\|\sum_{p\ge P}U_p^2\|_2^2$ by the right-hand side of (3). The sign symmetry of the chords allows the selected two to be placed in the $U_p^2$ factor, at a cost of at most six choices. Another Cauchy, in $\alpha$, proves
\[
 T_{\mathrm{shared}}(P)
 \le 6\int_0^1 U^2\sum_{p\ge P}U_p^2
 \le6\sqrt{T_*}\Big\|\sum_{p\ge P}U_p^2\Big\|_2 .
\]
This proves (1). When the parenthesis in (1) is bounded, Young's inequality gives $T_{\mathrm{shared}}\le T_*/2+O_\eta(M^\eta n^5)$ by shrinking intermediate exponents. The claimed reduction follows.

The conclusion holds in particular for the off-diagonal of the horizontal defects, though the proof intentionally bounds a larger count. It gives no bound on collisions whose four nonzero scalar values share no large prime in pairs. It does not equate horizontal coprimality with vertical coprimality, nor require a bound for the number of primes just from the number of candidate moduli.


## Extension to an arbitrary fixed integral cubic

The same absorption assertion holds for nonzero values $v(a,b)=P(a)-P(b)$ of any fixed $P(X)=A_3 X^3+B_2X^2+C_1X+D_0$ with $A_3\ne0$. Constants may depend on $P$. The parameter in (1) may be replaced by $1+M/P_0^2+(1+M/P_0)/n$, where $P_0$ is the cutoff for sieve primes (now distinguished from the polynomial). Thus the removability threshold $P_0\ge\max(\sqrt M,M/n)$ is unchanged. Here are the modifications, including the exceptional derivative residues.

First, a nonzero difference $v$ has $O_{P,\eta}(M^\eta)$ representations by the usual divisor factorization of $P(a)-P(b)$, and the number of zero chords is $O_P(n)$ since a specified polynomial value has at most three roots. The previously justified zero-chord count and $r_p(0)$ bounds therefore persist. Remove the finitely many positive integer roots of $P'$: the collisions that contain any such fixed endpoint cost $O_{P,\eta}(M^\eta n^5)$ independently. To see this, choose five further slots, leaving two unknown on the opposite side; their prescribed sum of $P$-values has divisor-size multiplicity on the positive domain by [the depressed two-value factorization](quadratic-projection-lines.md#strengthening-every-real-affine-line-and-every-fixed-integral-cubic).

At each prime $p\ge P_0$, group endpoints by $\gamma=P(a)\bmod p$. There are at most three residue classes $r\bmod p$ in each group, once $p$ avoids the finite set of primes dividing the leading coefficient (automatically for sufficiently large $M$). A group with only one actual value of $P$ contributes nothing to the nonzero chords. In every remaining group of size $s_\gamma$, the number of ordered pairs with different polynomial values is at least a fixed positive multiple of $s_\gamma^2$, since each polynomial value has at most three preimages (the cases $s_\gamma\le5$ can be checked directly). Thus the $W_p$ argument in (2) and the Hölder weighting of the groups remain valid.

* If $P'(r)\not\equiv0\pmod p$, write every endpoint $a=r+px$ in that residue, with the nonnegative index $x$ of diameter $L\le M/p$. In a same-residue eight-point equality, Taylor expansion, division by $p$, and reduction modulo $p$ give $P'(r)S_1=0\bmod p$, where $S_1$ is the defect of the index sums. There are $O(1+M/p^2)$ candidate $S_1$. For each, there are $O_{P,\eta}(M^\eta s^5)$ collisions in a class of size $s$: fix one side and one endpoint of the other, leaving three positive endpoints with fixed linear sum and fixed sum of $P$-values. Depress the cubic by $y=3A_3 a+B_2$; both the sum of $y$ and the sum of $y^3$ are then fixed. The identity for their difference from the cube of the sum bounds the triple by divisors. In its zero case a pair sum of shifted endpoints vanishes, fixing an original positive pair sum at a constant depending on $P$, and the third endpoint is fixed.
* If $P'(r)\equiv0\pmod p$, use the bound $O_{P,\eta}(M^\eta(1+M/p)s^4)$ for that class. For completeness the index polynomial $Q(x)=P(r+px)$ can depend on $p,r$ but has polynomially bounded coefficients in $M$ (nonzero chords constrain $p\ll_P M^3$). Here the standard mixed-fourth-moment foliation is coefficient-uniform: split an eight-point collision into two four-blocks of equal level, and first bind the ordinary index defect of one block by zero. Fourier positivity bounds any specified slice by this zero slice, allowing $O(1+M/p)$ slices. At zero defect and nonzero level $\lambda$ write $S=x_1+x_2=y_1+y_2$; the identity $\lambda=(3\alpha S+2\beta)(y_1y_2-x_1x_2)$, where $\alpha,\beta$ are the leading and quadratic coefficients of $Q$, fixes $S$ from a nonzero signed divisor of $\lambda$. The two nonzero factors $(x_1-y_1)(x_1-y_2)=y_1y_2-x_1x_2$ then determine the four endpoints up to divisor-many choices. At level zero use the coefficient-uniform fourth moment $O_\eta(M^\eta s^2)$ from the difference-of-values divisor factorization (there are at most $3s$ ordered vanishing differences). This proves the stated bound for $Q$. Crucially an endpoint in this exceptional residue satisfies $p\mid P'(a)$; we already removed all actual derivative roots. Each remaining endpoint belongs to only $O_{P,\rho}(1)$ critical classes over all primes $p\ge P_0$, since $|P'(a)|\ll_P M^2$ is a nonzero integer.

To combine even a group containing both types of residues, use $\|\sum_{r}F_r\|_8^2\le 3\sum_{r}\|F_r\|_8^2$ since at most three $r$ occur per group. Subtracting its zero chords costs $O_P(s_\gamma)$ and can be included in the same regular-type budget. The regular contributions use $n^3\sum_\gamma s_\gamma^2\ll_P n^3 W_p$ on active groups just as in Section 1. The exceptional contributions, after summing over $p$, use
$\sum_{p,r:\ P'(r)=0\bmod p} s_{p,r}^4\le n^3\sum_{p,r} s_{p,r}\ll_{P,\rho} n^4$.
The triangle inequality and the at most two critical residues at each prime justify this separation. Thus (3) persists with the indicated replacement of the last term, and Section 2 is unchanged. Removing derivative roots was already an independent target-cost operation, so the absorption statement is for arbitrary input sets of positive endpoints, not only those avoiding the critical points.



## Common composite divisors on regular residue classes

This also extends to integers $g\ge P_0$ instead of primes, with no smoothness restriction, **provided the selected endpoints are regular for $g$**. Call a nonzero chord regular and divisible by $g$ if
\[
  g\mid P(a)-P(b),\qquad \gcd(g,P'(a)P'(b))=1.
\]
Let $T_{\mathrm{reg}}(P_0)$ count collisions having two such chords for some common integer $g\ge P_0$. Then
\[
 T_{\mathrm{reg}}(P_0)
    \ll_{P,\eta} M^\eta n^{5/2}
       \left(1+\frac M{P_0^2}\right)^{1/2}\sqrt{T_*}.
\]
In particular this is removable by absorption when $P_0\ge\sqrt M$, even if the common divisor is smooth and has no comparably large prime factor. The other two chords are unrestricted.

Indeed for fixed $g,\gamma=P(a)\bmod g$ keep only roots with invertible derivative. Modulo each prime factor $s$ of $g$ there are at most three roots with nonzero derivative; this is true even for a prime dividing the leading coefficient, since a constant reduction has no such roots. A simple root has a unique lift at every power of $s$ by Hensel's lemma (or the one-step linear congruence). CRT therefore gives at most $3^{\omega(g)}\ll_\eta M^\eta$ regular classes in each group. Within each residue, the same expansion as above gives $g\mid S_1$, so each contributes $O_{P,\eta}(M^\eta(1+M/g^2)s^5)$. Combining all those residue classes by Minkowski costs only a further arbitrarily small power of $M$, since any contributing $g$ has $g\ll_P M^3$. Apply the group-size fourth-power inequality from Section 1 to get
$\|U_g\|_4^4\ll_{P,\eta}M^\eta(1+M/g^2)n^3 W_g$, where $U_g$ and $W_g$ have now restricted to regular chords. For each nonzero chord value only divisor-many $g$ appear, so $\sum_g W_g\ll_{P,\eta}M^\eta n^2$. Likewise at each nonzero two-chord level $t$ only divisor-many $g\mid t$ appear. Handle $t=0$ by the same nonzero individual-chord multiplicity bound. Parseval, then Cauchy exactly as in Section 2, give the claimed absorption estimate.

The regularity is substantive: after deleting the prime factors dividing the derivatives, there must still be a large enough common divisor. This argument says nothing about an arbitrary smooth common divisor supported entirely on such critical factors.

