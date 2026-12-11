# A dense squarefree physical grid with genuinely crossed once-prime phases

**The unrestricted cubic eighth moment remains OPEN.** Write $T=T_8(A)=n^{5+\delta}$, $W=n^8/T$ and assume polynomial height. Freeze a true near-full band $E$ of amplitude $n^{1-o(1)}$ carrying at least $T/n^{o(1)}$. A measured overlap below is always on the original $E$, not on a freshly manufactured auxiliary Bohr set. Put $g_E=1_E|F_A|^4$, $H_E(d)=\int g_E(\theta)g_E(\theta+d)d\theta$. Let $p\in[P,2P]$ and $q\in[Q,2Q]$ be primes from disjoint polynomial dyadic intervals (two disjoint comparable subintervals suffice), with $PQ/W$ a fixed positive power of $n$. Both bank sizes have the ordinary prime-dyad order. For almost every pair there is a **primitive** physical shift $d=\ell/(pq)$ with
\[
 H_E(d)\ge T/n^{o(1)},\qquad |F_A(d)|\ge n^{1-o(1)} .
\]
For a fixed typical $p$, almost all primes from the second bank work as far as the two angular assertions go. In particular the actual order of the selected shifts is $pq$, not an unreported divisor. The number of distinct available moduli has size $PQ/n^{o(1)}$, in contrast to the $P/n^{o(1)}$ distinct prime cubes of numerical size $P^3$.

If $p\le n^{1+\delta-\epsilon}$ and is typical, the same physical shift retains a true original proper $p$-divisible ledger of size $\ge T/(p n^{o(1)})$. Crucially its exact phase is $e((t/p)\ell/q)$, a **nonprincipal once-prime** reading at $q$ on the actual divided lag. This works for every $\delta>0$ by letting the second bank be large enough; it need not divide that lag. If both $p,q\le n^{1+\delta-\epsilon}$, both proper ledgers win simultaneously with the opposite primary primes, $e((t/p)\ell/q)$ and $e((t/q)\ell/p)$ respectively. Their *nonzero* intersection can be removed at almost every pair, leaving two disjoint positive original stocks, one with $p\mid t,\ q\nmid t$ and one with $q\mid t,\ p\nmid t$. Two **superlinear** choices in this overlapping range exist when $\delta>1/3$; the condition is $3-\delta<\log_n(PQ)$ and both individual exponents must be below $1+\delta$. These are crossed prime modes, not two independent digits of a single native prime. No assertion is made that almost all $q$ work at **every** $p$ for the intersection deletion: discard exceptional pairs jointly.

*Physical construction and primitive deletion.* Use the [original compact real root star](original-nearfull-one-winner-full-proper-and-two-high-angles.md): one actual $B\subset A$ of size $n^{1-o(1)}$ with small fixed iterated score differences, retaining a shared $E_*\subset E$ of subpower-comparable measure and amplitude to $E$. Set $g'=1_{E_*}|F_B|^4$, $H'(d)=\int g'(\theta)g'(\theta+d)d\theta$. Its nonnegative Fourier measure has mass $\ge T/n^{o(1)}$ on $2f(B)-2f(B)$ by testing against $|F_B|^4$ and using $\int|F_B|^8\le T$. The nonnegative spectrum of $|F_A|^8$ dominates a genuine measure on $4f(B)-4f(B)$ of mass $|B|^8$. Every fixed multiple of their combined support has size $\le W n^{o(1)}$. Their genuine positive joint moment on the grid of order $pq$, after normalization by $T n^8$ and raising to $2k$ for any fixed $k$, has mean at least $1/(W n^{o_k(1)})$ by Parseval and Cauchy. The physical factors are nonnegative and at most their normalizations.

To exclude **both** nonunit axes, a per-point bound is insufficient. Take the single fixed, nonnegative, finite Fourier polynomial
\[
 U(\theta)=(c_B |B|)^{-4}|F_B(\theta)|^8,\qquad
 |F_B|\ge c_B|B|\quad\hbox{on }E_*,\quad c_B\ge n^{-o(1)} .
\]
On the entire circle $0\le g'\le U$; $\int U\le n^{o(1)}T/n^4$, $\int U^2\le n^{o(1)}T$. For typical primes $v$ in either bank,
\[
 \sum_{j\bmod v}H'(d_0+j/v)
 \le \sum_{j\bmod v} H_U(d_0+j/v)
 \le v\sum_{v\mid t}|\widehat U(t)|^2
 \le T n^{o(1)}(1+v/W)
\]
at **every real offset** $d_0$, where $H_U$ is its genuine autocorrelation. The zero coefficient is bounded separately; the nonzero coefficients have polynomial height so actual divisor averaging applies. Exceptional sets can be taken of vanishing relative density by a slowly growing loss; all the bounds are independent of the numerators. In the joint moment use one factor $H'/T$ to pay each forbidden axis. The unwanted mean is $\ll n^{o_k(1)}(2+(P+Q)/W)/(PQ)$, i.e. its ratio to the desired $1/W$ is $\ll n^{o_k(1)}(2W/(PQ)+1/P+1/Q)$. Thus some unit $\ell$ survives with both factors at near-natural scale, by taking $k$ sufficiently large for any fixed exponent loss. On $E_*$, $g'\le n^{o(1)}g_E$, proving the physical bounds.

The marked conclusions now follow **without** an independence assumption: on the same $d$, the full nonnegative autocorrelation projected onto $p\mid t$ is at least $H_E(d)/p$ by the $i=0$ physical lift; subtract the $n^{4+o(1)}$ exact self and the typical $n^{5+o(1)}/p$ true nonproper stock. The same works at $q$ when in range. For nonzero $t$ the number of ordered pairs in these banks with $pq\mid t$ is bounded at polynomial height; hence its entire unsigned mass is at most $T n^{o(1)}/(PQ)$ for typical pairs, power-small compared to either primary scale. This controls the disjoint subtraction after the winning displacement is chosen. The proper $p\nmid t$ full complement similarly has size $\ge T/n^{o(1)}$ when $p$ is of fixed positive power size and in the marked range.

## Solid band: phase control on the whole genuine host at the very same numerator

If the original band has **fixed positive relative amplitude and eighth-weight fraction**, choose the fixed-rank true $B$, shared $E_*$ and integer progression $P_0$ from [the solid-band extraction](original-solid-high-band-constant-rank-and-true-anchors.md). Thus $|B|\gg n$, $|E_*|\gg T/n^8$, and $f(B)$ is in a translate of $P_0=\sum_{i\le r}g_i[0,H_i-1]$ of coefficient volume $O(W)$. For fixed $\alpha>0$ with
\[
 \alpha r/2<\min\{\log_n(PQ/W),\log_n P,\log_n Q\}
\]
by fixed margins, the primitive displacement above can in fact be chosen with
\[
 H_E(d)\gg T,\quad |F_A(d)|\gg n,\qquad
 (H_i-1)\|g_i d\|\ll \sqrt{\log n/n^\alpha}\quad(1\le i\le r).
\]
Constants may be very small but independent of $n$. This has **no bounded multiplier and no discarded short axes**. It says all actual score differences on $B$ are aligned to a power precision, not just their weighted mean. All bounded-length true lag populations on $B$ (including any proper or prime-marked subpopulation) therefore have real phase within $O_k(\log n/n^\alpha)$ of 1 in normalized average at that *same* $d$. This last statement is about $B$, not every original $A$-lag. The $p$- and $q$-marked positive original $A$-ledgers above now have fixed relative lower bounds $cT/p,cT/q$ in their ranges, by the same positive lift. An individual numerator need not lie outside every imaginable retuning of a deep major arc.

Here is why one can align **every** gap generator, rather than just the bulk of the true roots. In addition to the original angular factors, use the explicit nonnegative auxiliary
\[
 {\cal D}(d)=\prod_{i\le r}\left|H_i^{-1}\sum_{0\le j<H_i} e(jg_i d)\right|^2.
\]
This is a normalized positive Fourier probability in $P_0-P_0$, never a substitute for the true $H'$ or $|F_A|$. In its $m$-fold convolution ($m=\lfloor n^\alpha\rfloor$), centered coordinate differences of independent box samples have variance $O(mH_i^2)$, so fixed mass is inside the coefficient box of side $O_r(\sqrt m H_i)$ simultaneously, by Chebyshev. The normalized measures of $H'$ and $|F_A|^8$ have **constant** (not just subpower) mass on fixed multiples of the same box. For $k=\lfloor c_0\log n\rfloor$ with $c_0>0$ sufficiently small, their $k$-fold convolution retains mass $\ge c_1^{2k}$ in side $O_r(k H_i)$; adding the diffusive part gives at most $O_r(W m^{r/2})$ integer outputs (no expanded properness is needed). Consequently the grid mean of
\[
   (H'/T)^{2k}(|F_A|^8/n^8)^{2k}{\cal D}^{\,2m}
\]
is at least $c_1^{4k}/(C_r W m^{r/2})$. The same nonunit-axis deletion uses only one $H'$ factor, all others $\le1$, and retains a fixed-power margin by choosing $c_0$ small. At a remaining unit the displayed product is $\ge n^{-C}$; thus $H'/T\gg1$, $|F_A|/n\gg1$, and each Dirichlet factor has deficit $O(\log n/m)$. For $H\ge2$, $1-|H^{-1}\sum_{j<H} e(jx)|^2\gg\min(1,H^2\|x\|^2)$: for $\|x\|\le1/H$ use pairs with differences between $H/4$ and $H/2$ (adjust absolute constants for $H\le4$), and above $1/H$ use the geometric series. Sides of length one need no constraint. This proves the required simultaneous coordinate bound; multiplying it by any fixed number of actual chords preserves the order of precision.

These estimates also permit additional small test menus with their *actual* costs: a single forbidden physical point costs $\le1/(pq)$ of normalized moment; a forbidden congruence fiber modulo $p$ costs $\ll n^{o(1)}(1+Q/W)/(pq)$, with $p,q$ swapped for a fiber modulo $q$. Deduct both kinds against the stated lower before claiming avoidance. A detuning list originally defined for $p^2$ is not an automatically identical list on $q$.

## Any fixed number of prime factors: exact original divisibility patterns

More generally let $J$ be the product of a fixed number $b$ of primes from disjoint polynomial banks, with $J/W$ a fixed power large. For almost every tuple there is a primitive physical winner $\ell/J$ as above, with the same conclusion in the solid case if $\alpha r/2$ is below both $\log_n(J/W)$ and every prime-size exponent. To see primitivity, a nonunit lies on at least one of the $b$ grids of order $J/p_i$. For a typical product $v=J/p_i$ the identical majorant estimate $\sum_{j\bmod v} H'(j/v)\le Tn^{o(1)}(1+v/W)$ holds: its bank has $v/n^{o(1)}$ distinct moduli, and each fixed nonzero Fourier index of polynomial height contributes to at most $n^{o(1)}$ of them. Intersect these finitely many good-product conditions; the normalized excluded sum has relative cost $n^{o(1)}\sum_i(W/J+1/p_i)$ before the solid moment costs. This is not an assertion that the factors are stochastically independent.

At that single displacement, for **every subset** of the chosen primes with product $v\le T/n^{4+\epsilon}$ (also $v=1$), there is a positive proper real ledger of scale $T/(v n^{o(1)})$ on the disjoint true nonzero lags divisible by all the primes of the subset and by **none of the other chosen primes**. In the solid case the scale is $cT/v$. First use the positive $v$-average of the true physical autocorrelation, then subtract the exact self and the usual nonzero bad stock $n^{5+o(1)}/v$ at typical products. For each missing prime $p_i$, the extra intersection on $vp_i\mid t$, $t\ne0$, has total absolute mass at most $Tn^{o(1)}/(vp_i)$ outside a negligible set of tuples, by averaging over that actual product bank. There are finitely many labels to remove. The test on $t/v$ has genuine primitive order $J/v$. The classes are disjoint **populations**, not simultaneous mutually incompatible labels on one octet.

For **every** $\delta>0$ one can take three distinct superlinear banks with their individual exponents strictly between $1$ and $1+\delta$. Their product is above $W=n^{3-\delta}$ and the three singleton divisibility patterns, as well as the unmarked complement, all win together. Their cofactor tests have order the other two primes' product; for the two-prime once-prime reciprocity retain the $\delta>1/3$ all-superlinear threshold above. Likewise any combination of smaller factors may be used only if its actual product is below the stated self-term threshold. These crossed-coprime results don't turn a prime cube into independent prime digits.

## Remaining numerical barrier

The number of distinct squarefree orders now matches their numerical size up to logarithms, and **for fixed $p$ the test of the actual $p$-divided lag is on a dense bank of once-primes $q$**. Frequency precision is still critical. For the full solid rank-two box the supplied phase width approaches $\sqrt{W/(PQ)}$ with an arbitrarily small fixed exponent loss, whereas the [robust four-root inverse](original-robust-modular-progression-four-root-receiver.md) needs a strict improvement (or sufficient logarithmic saving) at its rank-two threshold. For fixed $p$, occurrence weights conditioned on $p\mid t$ also differ from unconditioned occurrences, and any root-transfer through three fixed heads must pay for this. The construction is not an unrestricted upper and does not identify a single nonzero lag as divisible by all primes.


**Independent checks.** [Separate exact symbolic/true-root audit](https://github.com/Su-long-ai/math/blob/d2a20294a2fe38c420844882cf378785677f046a/notes/support-direct-squarefree-two-prime-grid.md), [reproducible GitHub run](https://github.com/Su-long-ai/math/actions/runs/48795978128/job/150021126729). On pure cubes from $[1,16]$ the unit $925/(23\cdot47)$ has the two genuine crossed exclusive proper transforms $+870.70,+980.31$; intentionally interchanging the two quotient denominators gives $-1150.17,-496.21$. The script separately certifies positive continuum angular overlap and whole-generator alignment of a true short-sided host at the same lift. The finite host test uses its documented smaller root subset and is not an asymptotic proof.
