# Square-root concentration does not imply the inputs to several existing routes

Let $A\subseteq[1,M]\cap\mathbb Z$, $n=|A|$, and let $T(A)$ be the ordered exact four-against-four cube collision count. The regularity hypothesis here is
$$
|A\cap P|\le C\sqrt L
\quad\text{for every integer arithmetic progression }P\text{ with }L\ge1\text{ terms}. \tag{SR}
$$
This includes interval concentration up to replacing an interval length by its number of integers, and residue-class concentration after truncation to $[1,M]$ (at most $1+M/q$ terms in a class modulo $q$). These are obstructions to specific methods under (SR). **None is a counterexample to the exact integrated bound $T(A)\ll_\eta M^\eta n^5$.**

## 1. A square-root-regular family that saturates the cardinality bound

Any ordinary Sidon set, meaning all sums of unordered pairs (repetitions allowed) are different, satisfies (SR) with $C=2$. Indeed, if $m$ of its points lie in $P$, their $m(m+1)/2$ different unordered sums lie in $P+P$, which has at most $2L-1$ terms.

For any odd prime $p$, define $c_i=i+2p[i^2]_p$ for $0\le i<p$, where $[t]_p\in[0,p-1]$ is the standard representative. **Any** choice of lifts $a_i\equiv c_i\bmod 2p^2$ is ordinary Sidon. If $a_i+a_j=a_k+a_l$, reducing modulo $2p$ gives $i+j=k+l$ as integers (each pair sum lies in $[0,2p-2]$). Subtract this equality, divide by $2p$, and reduce modulo $p$ to obtain $i^2+j^2=k^2+l^2$ in $\mathbb F_p$. The sum and sum of squares determine the product since $p$ is odd. The two pairs are thus the same unordered multiset of roots of a monic quadratic over $\mathbb F_p$, and hence also of representatives in $[0,p-1]$. Adding a common shift preserves this property.

In particular $A=\{1+c_i:0\le i<p\}\subseteq[1,2p^2]$ has $n=p\asymp\sqrt M$ and satisfies (SR) with an absolute constant.

## 2. The weighted modular Hölder envelope can be too large in every useful local modulus

For any ordinary Sidon $A$, let $m_r=|A\cap(r\bmod q)|$. Its off-zero ordered differences have no repetitions: $a-b=c-d\ne0$ gives $a+d=c+b$, so Sidonicity forces $a=c,b=d$. Thus
$$
\sum_r m_r^2=n+\#\{(a,b):a\ne b,\ q\mid a-b\}
         \le n+2\lfloor M/q\rfloor.
$$
For the weights in [the modular Hölder envelope](modular-cross-energy.md), write $A_r=A\cap(r\bmod q)$ and $w(c)=\sum_{r^3\equiv c(q)}T(A_r)^{1/8}$. The local permutation diagonal gives $T(A_r)^{1/8}\ge\sqrt{m_r}$. Hölder applied to $\sum m_r=\sum(\sqrt{m_r})^{2/3}(m_r^2)^{1/3}$ yields
$$
\sum_c w(c)\ge\sum_r\sqrt{m_r}
\ge \frac{n^{3/2}}{(\sum_r m_r^2)^{1/2}}.
$$
The zero character in the nonnegative Fourier formula for its four-fold cyclic energy therefore gives the *lower bound on the envelope*
$$
E_4^{(q)}(w)\ \ge\ q^{-1}\Big(\sum_c w(c)\Big)^8
\ \ge\ \frac{n^{12}}{q(n+2\lfloor M/q\rfloor)^4}.
$$
For $n\asymp\sqrt M$ and $q\gtrsim\sqrt M$, the last expression is $\gg n^8/q$. In particular for every $\sqrt M\lesssim q\le M$, the envelope is at least of order $n^6$. This does **not** lower bound the actual collisions: it shows that the inequality $T(A)\le E_4^{(q)}(w)$ cannot prove the intended $n^5$ estimate with arbitrary subpower loss at these moduli. For $q>M$ the classes are singletons; until $q$ approaches $n^3$, the zero-mode lower bound still has a power gap whenever $q\le n^{3-\delta}$ for fixed $\delta>0$. Moduli at or beyond this scale no longer split $A$ into genuinely local classes.

For an exact example of the envelope, take the explicit family of Section 1 with $p\equiv2\bmod 3$, and $q=p$. Every residue occurs once, and cubing permutes $\mathbb F_p$, so $w(c)=1$ for all $c$ and $E_4^{(p)}(w)=p^7$. Anti-concentration of the ordinary roots does not supply the needed three-sum or fourth-energy condition on the cubic residues.

## 3. Separated-center clustering has a capacity obstruction

Suppose a set satisfying (SR) is covered by $K$ intervals of width $H\ge1$, with centers $r_j\in[1,M]$. Then $n\ll_C K\sqrt H$. If the center cubes obey the three-sum separation hypothesis in [the separated-center theorem](random-and-separated-benchmarks.md), with gap $\gtrsim M^2H$, then its $\binom{K+2}{3}$ unordered triple sums pack into a range of length $O(M^3)$, so $K^3\ll 1+M/H$. Hence for $1\le H\le M$,
$$
n\ll_C M^{1/3}H^{1/6}.
$$
For the theorem's local widths $H=O(\sqrt M)$ this upper bound is $O_C(M^{5/12})$, strictly below the saturated square-root size of Section 1. Thus the existing separated-center condition cannot cover the whole square-root-regular class. This concerns exact separation at one uniform cluster scale, not the possibility of a different multiscale argument.

The failure is not just a bound on how many centers fit. One can have many **approximate** cube collisions even under (SR). Take an odd prime $p$, $M=p^4$, $n=p$, and let
$$
\beta_i=\left(M^3/8+iM^3/(8p)\right)^{1/3}\quad (0\le i<p).
$$
Choose $a_i$ to be the smallest integer $\ge\beta_i$ with $a_i\equiv c_i\bmod 2p^2$, using the classes from Section 1. These are distinct positive integers in $[1,M]$ for all large $p$: $\beta_i\le 4^{-1/3}M$ and $0\le a_i-\beta_i<2p^2=2\sqrt M$. Their set is ordinary Sidon by the lift property. Yet $|a_i^3-\beta_i^3|\le6M^{5/2}$, and the $\beta_i^3$ form an exact arithmetic progression. Each of the $\gg p^7$ ordered eight-index tuples of equal first moments (Cauchy--Schwarz on four-fold sums of $[0,p-1]$, with at most $4p-3$ possible sums) therefore gives
$$
\left|\sum_{j=1}^4 a_{i_j}^3-\sum_{j=1}^4 a_{i'_j}^3\right|\le48 M^{5/2}.
$$
So there is no $O_\eta(M^\eta n^5)$ bound under (SR) for the count with error tolerance $48M^{5/2}$ (take $\eta<1/2$ along this family). This is on the natural cube scale $M^2H$ of root intervals of width $H\asymp\sqrt M$. It does not imply an equally large count at zero tolerance.

## 4. A predetermined minor arc need not satisfy any pointwise saving

Let $\alpha_0$ be any predetermined point of $\mathbb T$, including a point in a prescribed minor-arc region. Start with the saturated Sidon set $B$ of Section 1. Partition the phases $\alpha_0 b^3\bmod1$ into ten equal arcs and retain the points of a most populated arc. The resulting subset $A$ has $n\ge |B|/10\asymp\sqrt M$, still satisfies (SR) with $C=2$, and
$$
\left|\sum_{a\in A}e(\alpha_0 a^3)\right|\ge \cos(\pi/10)\,n
$$
by projecting onto the direction of the center of that arc. The same idea can impose this lower bound at any fixed finite list of frequencies by pigeonholing the vector of phases, losing a factor at most $10$ per frequency. Thus a uniform pointwise minor-arc power saving cannot follow from (SR) for arbitrary indicator coefficients, independently of the frequency. **This does not preclude an integrated restriction bound:** the example gives no lower bound on the measure of the whole large-value set that would force a large eighth moment. On an individual neighborhood of width $O(M^{-3})$, even a peak of height $n$ costs only $O(n^8/M^3)$.

For related primary literature, [Chang, de Dios Pont, Greenfeld, Jamneshan, Li and Madrid, *Decoupling for fractal subsets of the parabola*, Theorem 1.1](https://arxiv.org/abs/2012.11458) controls decoupling on the parabola in terms of a **one-dimensional decoupling exponent of a specified Cantor construction**. Its input is not just a square-root occupancy bound, and its output does not directly control the single-coordinate projection $a\mapsto a^3$. The obstacles above rule out several direct substitutes for that missing control, not integrated large-value estimates with genuinely stronger arithmetic input.
