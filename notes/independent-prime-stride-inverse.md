# Independent prime-stride tests with actual endpoint memberships

Let $A\subset[1,M]\cap\mathbb Z$, $n=|A|\asymp\sqrt M$, and $F(\alpha)=\sum_{a\in A}e(\alpha a^3)$, with $e(s)=\exp(2\pi i s)$. This note gives a necessary arithmetic structure if $\int|F|^8$ approaches the critical elementary bound $n^{6+o(1)}$. It does **not** exclude that structure. The two moduli are chosen independently before any roots are counted, and each retained level is represented by actual endpoints of $A$.

## The result

Fix $0<\delta<1/100$ and let $n$ be sufficiently large in terms of $\delta$ and the constants in $n\asymp\sqrt M$. Suppose
\[
 \int_0^1|F(\alpha)|^8\,d\alpha\ge n^{6-\delta}.\tag{1}
\]
Independently choose two real scales $P_1,P_2$ with $n^{2/3}\le P_j\le n^{1-8\delta}$. There are at least $n^{2-12\delta}$ distinct signed integer levels $t$ with $n^{2-12\delta}<|t|\le2M^3$ having the following properties:

* There are distinct primes $p\in[P_1,2P_1]$, $q\in[P_2,2P_2]$, both $\equiv2\pmod3$, with $pq\mid t$.
* At least $\lfloor n^{1-18\delta}\rfloor$ ordered quadruples on each side represent $t$ as $(a^3-b^3)+(c^3-d^3)$. All these quadruples can be chosen pairwise endpoint-disjoint, including across the two sides and within individual quadruples.
* On the $p$ side, $p$ divides both ordinary chord lengths $a-b,c-d$, and all four roots are nonzero modulo $p$. Neither length nor either vertical chord value is divisible by $q$. The $q$ side has the reversed conditions.
* On each side, no chord is sourced from a residue class of $A$ modulo its own prime larger than $\lceil n^{1+4\delta}/P_j\rceil$. In particular high multiplicity here cannot be explained by a single dense root residue class.

The prime pair can depend on the level; the same prime pair is **not** asserted to work for all the levels. Level sets for differing choices of $P_1,P_2$ are not asserted to intersect.

## Pointwise signed test and the mixed Fourier identity

For distinct roots write $v(a,b)=a^3-b^3$. Put $D=\max(1,\sup_{v\ne0}\#\{(a,b)\in A^2: v(a,b)=v\})$. Factoring out $a-b$ and solving a quadratic gives $D\ll_\eta M^\eta$ for every $\eta>0$. Take the divisor exponent small enough that $D\le n^{\delta/100}$ for large $n$. Also
\[
 \int |F|^4=\sum_v r(v)^2\le (1+D)n^2,
\]
where $r(0)=n$. Thus the contribution of $|F|<n^{1-\delta}$ to the eighth moment is at most $(1+D)n^{6-4\delta}$, and (1) implies that $\mathcal E=\{\alpha:|F(\alpha)|\ge n^{1-\delta}\}$ has measure at least $\tfrac12n^{-2-\delta}$.

For each prime in the two ranges, let $W_p$ count ordered distinct pairs in $A$ congruent modulo $p$. Every nonzero length has $O(1)$ prime divisors at least $n^{2/3}$, because $M\asymp n^2$. In either range $\sum_p W_p\ll n^2$. Hence there are $Z_j\gg P_j/\log n$ good primes $p\in[P_j,2P_j]$ with $p\equiv2\pmod3$ and $W_p\le n^{2+\delta}/P_j$ (discard $O(P_jn^{-\delta})$ primes from the prime number theorem in a fixed progression). From $A$ delete for a good $p$ all residue classes of size greater than $B_j=\lceil n^{1+4\delta}/P_j\rceil$, and delete residue $0$ as well. This leaves $A_p$, with
\[
 |A\setminus A_p|\le W_p/B_j+B_j\ll n^{1-3\delta}+n^{1/3+4\delta}=o(n^{1-\delta}).
\]
All constants, or harmless integer rounding, may be absorbed by making $n$ large.

Let $r_p(v)$ count the nonzero chords from $A_p$ whose roots agree modulo $p$. The real signed sum
\[
 S_p(\alpha)=\sum_v r_p(v)e(\alpha v)
 =\sum_{u\bmod p}|F_{A_p\cap(u+p\mathbb Z)}(\alpha)|^2-|A_p|
 \ge |F_{A_p}(\alpha)|^2/p-|A_p|
\]
therefore satisfies $S_p\gg n^{2-2\delta}/P_j>0$ on $\mathcal E$, since $p\le2n^{1-8\delta}$. This is not a completion over all roots in a residue class: the polynomial inside each class retains the actual set $A_p$.

Set $D_p(t)=(r_p*r_p)(t)\ge0$. Then $D_p(t)=D_p(-t)$ and $D_p(t)=0$ unless $p\mid t$. Moreover
\[
  D_p(t)\le D W_p\quad\hbox{for every }t,\qquad \sum_tD_p(t)\le W_p^2.
\]
For any two distinct primes the mixed moment is genuinely coupled:
\[
 \int S_p^2S_q^2=\sum_t D_p(t)D_q(t)=\sum_{u\in\mathbb Z}D_p(pqu)D_q(pqu).\tag{2}
\]
Both chord pairs must yield the **same** integer level; no separate modular proxy is substituted. This pointwise simultaneous test also works without hypothesis (1) for any specified large-value set of positive measure.

## Global counting, low-level elimination, and private prime labels

For distinct primes in the two ranges write $W_{pq}$ for the number of ordered nonzero ordinary differences divisible by $pq$. Each difference contributes to $O(1)$ ordered prime pairs, so $\sum_{p\ne q}W_{pq}\ll n^2$. Keep only pairs satisfying $W_{pq}\le n^{2+\delta}/(P_1P_2)$; the bad pairs and pairs with $p=q$ are $o(Z_1 Z_2)$. The pointwise lower bound remains valid for every retained pair. Consequently (2), summed over retained pairs, is
\[
 \gg \frac{n^{6-9\delta}}{P_1P_2(\log n)^2}.\tag{3}
\]

For any $W\ge0$ there is the unconditional bound on the contribution of small levels $|t|\le W$ to the same sum:
\[
 \ll D^2 n^4\left(1+\frac W{P_1P_2}\right),\tag{4}
\]
by the support $pq\mid t$, the pointwise bound $D_p(t)\le DW_p$, and $\sum W_p\ll n^2$ in each range. This includes $t=0$, which must not be assigned a bounded number of prime divisors. Relative to (3), the ratio is $\ll D^2 (\log n)^2 n^{-2+9\delta}(P_1P_2+W)$. At $W=n^{2-12\delta}$ it tends to zero. Normalizing by the tests' pointwise amplitude and number gives a contribution to the large-set estimate of at most
\[
 \ll D^2(\log n)^2 n^{-4+8\delta}(P_1P_2+W),
\]
which is below $n^{-2-\delta}$ in this range. This is a cut on the moment estimate, **not** a bound on the total high-frequency measure without controlling the remaining terms.

On a nonzero level $t$, only $O(1)$ contributing primes can occur, since $|t|\le2M^3$ and each prime is $\ge n^{2/3}$. Inside a $p$-side quadruple with a repeated endpoint, each of the other two (unrepeated or repeated) roots lies in the same residue class as the shared one. Indeed each of the two chords has congruent ends and the only possible repetitions join two different chords. The total number of such quadruples over all $t$ is $\ll B_1 W_p$, by choosing the position of the repeat and the remaining two roots in its class. Hence their contribution to the sum in (3) with $t\ne0$ is at most
\[
 \ll D B_1\left(\max_q W_q\right)\sum_p W_p
 \ll \frac{D n^{5+5\delta}}{P_1P_2},
\]
using the $O(1)$ eligible $q$ per $t$. The same applies to repeats within the $q$ side.

For each retained $p,q$ and fixed $t$, $p$-side quadruples with either chord length additionally divisible by $q$ number at most $2D W_{pq}$: choose the marked chord, then the other chord's nonzero value is fixed. Put $L_j=n^{2-13\delta}/P_j$. The pointwise loss $2DW_{pq}=o(L_j)$ for either side follows from $P_i\ge n^{2/3}$. More generally the whole contribution of any subcount on the $p$ side uniformly bounded by $O(L_1)$ for each retained $p,q,t$ is at most
\[
 \ll L_1\sum_q\sum_t D_q(t)\ll L_1\left(\max_q W_q\right)\sum_q W_q
 \ll \frac{n^{6-12\delta}}{P_1P_2}\quad(t\ne0),\tag{5}
\]
again using that only $O(1)$ $p$ can divide $t$. Thus one can first discard all the additional-divisibility quadruples and all internally repeated quadruples, and then discard all terms where either remaining $D$-count falls below $L_j$. The sums of these costs are $o((3))$. As the cube map is injective modulo each chosen prime, the private ordinary prime labels are also private vertical labels.

For each fixed surviving $t$, there are $O(1)$ possible $(p,q)$ and its total contribution is $\ll D^2 n^{4+2\delta}/(P_1P_2)$. Comparing with (3) gives $\gg D^{-2}n^{2-11\delta}/(\log n)^2\ge n^{2-12\delta}$ distinct levels. For each use a retained $p,q$ with both cleaned counts $\ge L_j$.

Finally any fixed root $a$ can occur in at most $4DB_j$ quadruples on side $j$ for a fixed $t$: choose its position, the other root in its chord from the same prime residue, then the other chord has fixed nonzero value. Write $U_j=4DB_j$. Select $k=\lfloor \min_j L_j/(16U_j)\rfloor$ disjoint quadruples on the $p$ side greedily. These use at most $4k$ roots and eliminate at most $4kU_2$ candidate $q$-side quadruples. Now greedily select $k$ disjoint quadruples on the $q$ side, eliminating at most another $4kU_2$. Thus $k\ge\lfloor n^{1-18\delta}\rfloor$ works for sufficiently large $n$. This uses actual endpoint incidence, not support counts for scalar levels alone.

## Why two cheap substitutes do not finish it

1. In the standard shift version of van der Corput with stride one and triangular cutoff length $H$ one has
   \[
   |F(\alpha)|^2\le\frac{M+H}{H}\left(n+\sum_{0<|h|<H}(1-|h|/H)\sum_{a,a+h\in A}e(\alpha((a+h)^3-a^3))\right).
   \]
   The diagonal alone masks $|F|\ge n^{1-\delta}$ unless $H$ is larger than a constant multiple of $n^{1+2\delta}$ at critical density. The diagonals of a *product* can also overrun a bound that ignores short local clustering: take $A=[1,n-1]\cup\{M\}$ and both $n<H_i=o(M)$. The zero-level contribution to the mixed fourth moment of the two centered short-chord sums is $\gg n^4$ if $H_i\ge 2n$, versus the scale $H_1^2H_2^2/n^2$ needed for the near-critical large-value tail test. This is a true $A$ example and only obstructs a blanket mixed bound when $H_1H_2=o(n^3)$, not the eighth-moment target. Prime strides avoid this particular diagonal after averaging (see (4)).
2. [Gabdullin–Konyagin v2, Theorems 1.1 and 2.2](https://arxiv.org/pdf/2311.14937v2) give a uniform weighted $\Lambda(4)$ bound on cubes in one positive short interval, and a useful short-divisor count. They do not give independent $\Lambda(4)$ control of chord phase polynomials or mixed cross-prime agreement. A legitimate local consequence for chord values is the following. For $t>0$, roots $y\asymp X$, positive length $h\asymp X^\theta$ with $0\le\theta\le1$, and $y$ restricted to an interval of length $\le X^{(2-\theta)/(2+\theta)-\varepsilon}$, there are $O_\varepsilon(1)$ lifts $(y,y+h)$ of $t$. To see this, on the real curve $h(y)=(y^3+t)^{1/3}-y$ one has $|h'(y)|\ll h/X$, so the complementary divisor $t/h$ lies in a window of length $O(X\cdot\text{interval length})$ around a number $\asymp X^2$. With $t\asymp X^{2+\theta}$, set $\alpha=\log(\text{window's lower endpoint})/\log t=2/(2+\theta)+O(1/\log X)$ and use Theorem 2.2 with $\beta<\alpha^2$ separated by a constant multiple of $\varepsilon$. If necessary move the lower endpoint down to an integer $\ge1$; when it equals $t$ there is only one possible divisor (the case $h=1$), and if the window crosses $t$, truncate and handle the $h=1$ divisor separately. This local improvement in multiplicity does not rule out many disjoint representations across the full root range.

The unresolved estimate in this route is the offdiagonal sum in (2) on the large levels, with independent private stride labels and true endpoints. Merely observing $p,q\mid t$ loses exactly the correlation that the two simultaneous signed tests retain.

## Weighted normalization: a pair is not required to be near its maximum

For any $p,q$, put $W_{p,r}^*=\sum_{v\equiv r\bmod q}r_p(v)$. Since $r_p$ is even, the identity (2) and $D_q(t)\le D W_q$ give
\[
 \sum_t D_p(t)D_q(t)
 \le D W_q\sum_{t:q\mid t}D_p(t)
 =D W_q\sum_{r\bmod q}(W_{p,r}^*)^2.\tag{6}
\]
A bound close to $DW_qW_p^2$ could force a heavy residue of the actual $p$-chord values modulo $q$. But the **average** mixed lower bound needed at $P_1=P_2=P$ and $\mu(\mathcal E)\asymp n^{-2}$ is only $n^{6-O(\delta)}/P^4$. At the natural chord mass scale $N\asymp n^2/P$ this is $N^3/P$ up to the threshold losses, consistent with the right side of (6) for uniformly distributed residues, not with an $N^3$ near-maximum test. In particular (3) cannot simply be fed into a near-maximum inverse theorem for two independent scalar supports.

## A genuine same-level test for three or more primes, and its diagonal barrier

For any fixed integer $k\ge3$, choose $0<\delta<1/(1000k^2)$ and assume (1). Let $P_1,\ldots,P_k$ be arbitrary scales with
\[
 n^{1/(2k)}\le P_j\le n^{1-8\delta},\qquad R=\prod_{j=1}^k P_j\le n^{2-(8k+5)\delta}.
\]
Then there are at least $n^{2-(9k+5)\delta}$ distinct signed levels $|t|>n^{2-(8k+5)\delta}$, each admitting **$k$ distinct** prime strides $p_j\in[P_j,2P_j]$, $p_j\equiv2\bmod3$, such that $\prod p_j\mid t$. For each $j$ there are at least $\lfloor n^{1-(9k+10)\delta}\rfloor$ actual ordered two-chord representations of $t$ satisfying the light-residue and root-regularity conditions above, with both chord lengths divisible by their own prime and not by **any** of the other chosen primes. The same vertical privacy holds. All representatives can be chosen jointly endpoint-disjoint. Allowing different scales does not assert intersection of the level sets obtained by changing the whole list of scales.

The new input is a genuine additive-overlap property of the **same** large-value set $\mathcal E$. Let $u=1_{\mathcal E}$, $\mu=\int u$, and let $V$ be the nonzero cube-chord support. From $\int u(|F|^2-n)\gg \mu n^{2-2\delta}$, $|V|\le n^2$, and $r(v)\le D$, Hölder gives, for every fixed $m\ge2$,
\[
 \sum_{t\in\mathbb Z}|\widehat u(t)|^m
 \gg_m \mu^m n^{2-2m\delta}/D^m.\tag{7}
\]
The full set $\mathcal E$ need not be a subgroup. It is symmetric, so if $k$ is even then $u^{*k}(0)=\sum|\widehat u|^k$. If $k$ is odd, average $u^{*k}(\gamma)$ over $\gamma\in\mathcal E$: this gives $u^{*(k+1)}(0)/\mu$. In either case there is a **single** $\gamma$, independent of all prime choices, with
\[
 u^{*k}(\gamma)\gg_k \mu^k n^{2-2(k+1)\delta}/D^{k+1}.
\]
The identities can also be justified by approximating $u$ in $L^2$: each relevant even Fourier expansion is absolutely convergent because $|\widehat u|\le1$ and $\widehat u\in\ell^2$.

Now set $f_p=S_p^2\ge0$. For distinct primes, the convolution identity
\[
 (f_{p_1}*\cdots*f_{p_k})(\gamma)
 =\sum_t e(t\gamma)\prod_j D_{p_j}(t)
 \le\sum_t\prod_j D_{p_j}(t)
\]
forces **one and the same** level across all $k$ strands. By contrast $\int\prod f_{p_j}(\alpha)\,d\alpha$ only forces a sum of $k$ potentially different levels to vanish. Since each $f_{p_j}\gg n^{4-4\delta}u/P_j^2$ pointwise, the convolution is bounded below by the product of those amplitudes times $u^{*k}(\gamma)$. Root deletion, good prime mass, and all pairwise tests $W_{p_i p_j}\le n^{2+\delta}/(P_iP_j)$ work exactly as before; the number of main-range primes dividing each nonzero length or level is now bounded in terms of $k$. The admissible tuples of distinct primes thus number $\gg_k R/(\log n)^k$. Summing the convolution lower bound over them and using $\mu\ge\tfrac12 n^{-2-\delta}$ gives
\[
 \sum_{\text{admissible }\mathbf p}\sum_t\prod_j D_{p_j}(t)
 \gg_k \frac{n^{2k+2-(7k+2)\delta}}{D^{k+1}R(\log n)^k}
 \ge \frac{n^{2k+2-(8k+2)\delta}}R\tag{8}
\]
for sufficiently large $n$.

The pruning checks, included to distinguish a proved $k$-way conclusion from a heuristic pointwise intersection, are as follows. The raw $|t|\le W$ contribution is $O_k(D^k n^{2k}(1+W/R))$, by the modulus $\prod p_j$ and independent sums of $W_{p_j}$. This is negligible against (8) at $W=n^{2-(8k+5)\delta}$. At nonzero $t$ there are only $O_k(1)$ choices of every competing prime. Repeats at side $i$ have total mass $O(B_i\sum W_{p_i})$, so their contribution is $O_k(D^{k-1}n^{2k+1+(k+3)\delta}/R)$. Set $L_i=n^{2-(9k+4)\delta}/P_i$. On any admissible tuple and fixed level, the number of representations rejected on side $i$ for any foreign prime is $\sum_{j\ne i}2D W_{p_i p_j}=o(L_i)$. The total contribution of any count bounded by $O_k(L_i)$ on side $i$ is
\[
 O_k\left(\frac{D^{k-2} n^{2k+2-(8k+5)\delta}}R\right):
\]
choose another index $j$, use $\sum_{p_j,t}D_{p_j}(t)\le n^{4+\delta}/P_j$ up to a fixed constant, bound the other $k-2$ at $D\max W_{p_\ell}$, and use the bounded choices of all the remaining primes at each $t\ne0$. Thus all repeats, foreign primes, and then all levels with a remaining count below $L_i$ on any side can be removed. Per $t$ the surviving mass is at most $O_k(D^k n^{(2+\delta)k}/R)$, implying the claimed number of levels. The incidence bound $4DB_i$ permits choosing $\lfloor\min_i L_i/(8k\cdot4DB_i)\rfloor$ disjoint representatives on each side greedily, giving the stated matching size.

**Barrier to piling up larger prime products.** In a bounded-amplitude positive convolution test, $u^{*k}(\gamma)\le\mu^{k-1}$ for every $\gamma$. Even assuming this maximal overlap and disregarding all $n^{-O_k(\delta)}$ losses, at $\mu\asymp n^{-2}$ the test only provides a raw positive mass of scale at most $n^{2k+2}/R$. Before removing its diagonal, the $k$-way expression can have zero-level mass on the natural scale $n^{2k}$: $D_p(0)=\sum_v r_p(v)^2$ lies between $\sum_v r_p(v)$ and $D\sum_v r_p(v)$, and the retained mass $\sum_v r_p(v)\gtrsim n^2/P_j$ even just by Cauchy on the surviving $\asymp n$ roots. Hence this positivity argument cannot force nonzero levels at prime products $R\gg n^2\asymp M$, let alone above the full level height $O(M^3)$. This is a limitation of the positive same-level lower-bound method; it is not an upper bound on the real offdiagonal signal or a counterexample to the original energy estimate. A signed diagonal-removal argument that preserves a joint pointwise gain, or an extra independent level constraint, would be needed to go beyond it.

## Separate same-prime inverse on a compressed score support

Although (6) does not force near-maximal energy of an individual *mixed* pair, (3) does force near-maximal energy on many *individual* stride supports. Take $P_1=P_2=P$. For each nonzero $t$ only $O(1)$ good primes divide $t$, so Cauchy gives
\[
 \sum_{p\ne q}\sum_{t\ne0}D_p(t)D_q(t)\ll\sum_p\sum_{t\ne0}D_p(t)^2.
\]
The left side meets (3), since even the smaller small-level-pruned sum does. The individual upper bound is $\sum_tD_p(t)^2\le D W_p^3\le D n^{6+3\delta}/P^3$. Discard all primes whose right-side summand is less than $n^{6-11\delta}/P^3$: their total is $O(n^{6-11\delta}/(P^2\log n))$. Therefore at least $P n^{-13\delta}$ distinct good primes have $\sum_t D_p(t)^2\ge n^{6-11\delta}/P^3$ for sufficiently large $n$.

For each such $p$, set $C_p=\{v/p:r_p(v)>0\}$. Dividing by $p$ preserves equations, and the multiplicity at a value is at most $D$, so $E_+(C_p)\ge D^{-4}n^{6-11\delta}/P^3$. In particular $|C_p|\ll n^{2+\delta}/P$ and $E_+(C_p)\ge D^{-4}n^{-14\delta}|C_p|^3$. By [Reiher–Schoen](https://arxiv.org/abs/2308.10245), each $C_p$ has a subset of size $\gg K^{-1/2}|C_p|$ and doubling $O(K^4)$ with $K=D^4 n^{14\delta}$ (take their auxiliary parameter fixed). The trivial reverse bound $E_+(C_p)\le|C_p|^3$ makes this size at least $n^{2-11\delta}/P$ for large $n$. Thus many separate near-maximum inverse problems already occur on the **compressed** genuine scores of cardinality about $n^2/P$, from light root residue classes. No assertion yet rules out this small doubling. In the range $P>n^{2/3+\varepsilon}$, an equidistribution-scale modular bound $E(C_p\bmod p^2)\ll |C_p|^{2+o(1)}+|C_p|^4/p^{2-o(1)}$ would be a power below $|C_p|^3$; it must be justified for actual sparse chord memberships, not assumed.

## Unconditional square-stride pruning, including the actual level

For any fixed $\rho>0$, a dyadic prime range $[P,2P]$ with $n^\rho\le P\le\sqrt M$ obeys the unconditional bound
\[
 \sum_{p\in[P,2P]} W_{p^2}\ll_{\eta,\rho} M^\eta n^{3/2}\frac{M}{P^2},\tag{9}
\]
where $W_{p^2}$ counts ordered distinct roots in $A$ congruent modulo $p^2$. To see this, put $K=\lfloor M/P^2\rfloor$ and $\mathcal H=\{\pm kp^2: 1\le k\le K,\ p\in[P,2P]\}$. For $d\ne0$, the overlap $|\mathcal H\cap(\mathcal H+d)|$ is $O_\eta(M^\eta K^2)$. For each fixed pair of signed coefficients $k,l$ one counts integer pairs $p,q$ in $kp^2-lq^2=d$ using the [uniform nonzero binary norm bound](pair-sum-norm-bands.md#why-the-norm-estimate-is-uniform); upgrading the count to prime pairs is not needed. In the graph on $A$ joining roots at a difference in $\mathcal H$, any two distinct vertices have codegree at most this overlap. If $W$ is the ordered edge count, Cauchy gives $W^2/n\le W+O_\eta(M^\eta n^2 K^2)$, thus $W\ll_\eta M^\eta n^{3/2}K$ with a reassigned exponent. Finally any fixed nonzero difference has only $O_\rho(1)$ squared prime divisors in the range, so (9) follows. For $P>\sqrt M$ the sum is zero.

* **Each chord can have exact own-prime valuation one.** If both $P_i\ge n^{3/4+\nu}$ with fixed $\nu>2\delta$, (9) and $M\asymp n^2$ allow discarding $o(Z_i)$ primes with $W_{p^2}>\varepsilon n^{2-2\delta}/P_i$, for any sufficiently small fixed $\varepsilon>0$. Indeed the fraction discarded is $O_{\eta,\varepsilon}(M^\eta n^{3/2+2\delta}\log n/P_i^2)=o(1)$ for a suitably small $\eta$. On the remaining primes, remove all $p^2$-divisible lengths from the signed polynomial. The pointwise change is at most $W_{p^2}$, so the test on $\mathcal E$ stays valid. All surviving roots are $p$-units, and for $p>3$, $a^3-b^3=(a-b)(a^2+ab+b^2)$ with the second factor congruent to $3b^2\not\equiv0\pmod p$. Thus both ordinary and vertical chords have exact own-prime valuation one. All earlier upper estimates still hold because the deletion reduces the nonnegative Fourier coefficients.
* **The shared level can have exact own-prime valuation one as well.** Assume $n^{5/6+\nu}\le P_i\le n^{1-12\delta}$ for $i=1,2$, and $\nu>2\delta$. Instead discard primes with $W_{p^2}>n^{1-2\delta}$. The fraction is $O_\eta(M^\eta n^{5/2+2\delta}\log n/P_i^3)=o(1)$ by (9). On each remaining prime, delete all roots in classes of $A_p$ modulo $p^2$ of size at least two (at most $W_{p^2}$ roots). This costs $o(n^{1-\delta})$ in the pointwise Fourier lower bound, because the stride Cauchy argument is rerun on the smaller root set. It leaves a root set injective modulo $p^2$. For each $y$ in it, with $p\nmid y$, and a prescribed residue of $(x^3-y^3)/p$ modulo $p$, the Taylor congruence
  \[
   (x^3-y^3)/p\equiv3y^2(x-y)/p\pmod p\quad(x\equiv y\bmod p)
  \]
  determines one class $x\bmod p^2$, hence at most one actual partner. Therefore each residue of the compressed chord values has total weight at most $n$, giving $\sum_{t:p^2\mid t}D_p(t)=\sum_{r\bmod p}(\sum_{v/p\equiv r\bmod p}r_p(v))^2\le n W_p$. The contribution with $t\ne0$ and $p^2\mid t$ to the raw two-prime sum is $\ll D(\max_q W_q)n\sum_p W_p\ll D n^{5+\delta}/P_2$, by the at most $O(1)$ eligible $q$ per $t$. This is $o((3))$ because $P_1\le n^{1-12\delta}$; interchange the two indices for $q^2\mid t$. It follows that the two-scale theorem retains its exponents with both $v_p(t)=1$ and $v_q(t)=1$, with all prior chord privacy, regularity, and light-residue conditions. Formula (9) and this lift do not amount to equidistribution modulo $p^2$ of the *compressed* set $C_p$: they give a bound on its single residues modulo $p$ that is sufficient to prune the $p^2$-divisible original levels, not its full modular energy.
