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
