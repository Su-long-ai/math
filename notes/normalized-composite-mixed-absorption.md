# Root scale and normalized composite divisibility in the exact energy

This concerns the exact nonzero four-chord energy $T_*$ of an arbitrary $A\subset[1,M]\cap\mathbb Z$ with $n=|A|\ge1$. Like the original [mixed cut](large-prime-chord-cut.md), removal means an absorption inequality against $T_*$, not a claim that the marked contribution is already independently bounded by $M^\eta n^5$.

## A single scaled chord

For $d\ge1$ let $n_d=|A\cap d\mathbb Z|$, and let $G_d$ be the phase polynomial of all nonzero chords whose two endpoints are multiples of $d$. There are two independent bounds
\[
 \|G_d\|_4^4\ll_\eta M^\eta\min\left(n_d^6,(1+M/d)n_d^4\right).
\]
The first is the fourth moment of the endpoint cube sum times the fourth power of its supremum; for the second, divide out $d$ and use [the uniform shorter-interval foliation](cubic-length-band-energy.md#uniform-localized-bound-with-ambient-height). Removing the zero chord can only reduce the collision norm by coefficient monotonicity. Let $G^{\ge D}$ be the chord phase restricted to pairs with root gcd at least $D$. The nonnegative coefficients of $\sum_{d\ge D}G_d$ dominate it, and
\[
 \|G^{\ge D}\|_4^4\ll_\eta M^\eta n^4
       \max_{d\ge D,\,n_d\ge2}\min(n_d^2,1+M/d).
\]
This follows by Minkowski and $\sum_d n_d\le M^\eta n$. The maximum over no such $d$ is interpreted as zero. Thus one scaled chord with gcd $\ge M/n$ is removable at the target scale, and so is the full family $d\ge D$ when for each contributing $d$ either $d\ge M/n$ or $n_d\ll\sqrt n$. The same proof applies to any fixed integral cubic by using the index polynomial $P(dx)$ of coefficient height $M^{O(1)}$ in the foliation rather than homogeneity.

## Two chords and a common composite modulus, without invertible original derivatives

For pure cubes, write $d=\gcd(a,b)$ for a chord and $v=a^3-b^3\ne0$. Select two chords in a collision, and suppose some integer $g\ge1$ divides both vertical values. For each of the two chords separately set
\[
 q=\frac{g}{\gcd(g,d^3)}.
\]
If both meet the condition $q\ge\sqrt{M/d}$ with their respective $d$, this family is removable at target scale, irrespective of the prime factors of $g$ or whether they divide the original roots.

Here are the bounds with the entire common $g$ kept as the ordering variable. For each $g$ and each $d\le M$, define $q$ as above and select this scale only when $q\ge\sqrt{M/d}$. In the divided input $A_d=\{a/d:a\in A,\ d\mid a\}$ keep **all** nonzero chords with unit endpoints modulo $q$ and vertical difference divisible by $q$, not only gcd-exact pairs. Multiply those values back by $d^3$, taking their ordinary endpoint-weighted Fourier polynomial $U_{g,d}$. Each original value in its support is divisible by $g$. Every qualifying original chord is included at $d=\gcd(a,b)$, since its normalized endpoints are primitive and the cube-difference congruence rules out a nonunit when one of the roots is a unit.

Let $W_{g,d}$ be its endpoint count. The [unit CRT group estimate](5737-structure-audit.md#2-composite-common-divisors-including-smooth-ones) with ambient height $\lfloor M/d\rfloor$ gives
\[
 \|U_{g,d}\|_4^4\ll_\eta M^\eta n_d^3 W_{g,d},
\]
because $1+(M/d)/q^2=O(1)$. The norm does not change on scaling integral frequencies by $d^3$. For $U_g=\sum_d U_{g,d}$ and $W_g=\sum_d W_{g,d}$, Minkowski and Hölder then give
$\|U_g\|_4^4\ll_\eta M^\eta n^3 W_g$. In this step use $\sum_d n_d\ll M^{o(1)}n$. Also $\sum_g W_g\ll M^{o(1)}n^2$, since for an original pair $(a,b)$ the contributing $d$ divide $\gcd(a,b)$ and the contributing $g$ divide its own nonzero **original** vertical value. Keeping this last property is why the common modulus should not be reindexed by the two generally different normalized $q$.

At nonzero two-chord level $t$ the coefficient of $U_g^2$ is supported on $g\mid t$, so the divisor bound yields
\[
 \left\|\sum_g U_g^2\right\|_2^2\ll_\eta M^\eta n^5.
\]
For completeness the zero coefficient is bounded separately: individual nonzero value multiplicity in a pooled $U_g$ is $M^{o(1)}$ (the divisor bound on original lifts times the divisor bound on duplicate scales). Thus its zero-pair coefficient is at most $M^{o(1)}W_g$, whose sum costs at most $M^{o(1)}n^2$. Then positivity and Cauchy give the claimed mixed estimate
\[
 T_{\mathrm{marked}}\ll_\eta M^\eta n^{5/2}\sqrt{T_*}.
\]
No derivative condition is needed at the original endpoints, and the normalized $3$-adic unit case is included via the CRT estimate.

As crude sufficient raw thresholds, first remove any chord with $d\ge D=M/n$. For the others $q\ge g/d^3$, so every common vertical divisor $g\ge\sqrt{M D^5}=M^3/n^{5/2}$ qualifies. A common horizontal divisor $g\mid a-b$ can instead use the normalized **horizontal** modulus $q=g/\gcd(g,d)$, which also divides the normalized vertical difference and forces a unit pair at the exact root gcd. Keep original support on $g\mid v$ and use the same proof. This recovers removability at raw horizontal threshold $g\ge\sqrt{M D}=M/\sqrt n$ (the [separate norm argument](length-ratio-mixed-energy.md) also gives this threshold). These sufficient thresholds leave smaller common divisors and the generic primitive complement open; they do not imply that all high-energy pairs meet a normalization condition.
