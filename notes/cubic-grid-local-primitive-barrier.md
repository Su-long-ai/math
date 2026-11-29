# Primitive numerical grids with long real lifts and all local lifts

This is a boundary to the [aggregated CRT](cubic-grid-aggregated-crt.md) and [power-class](k33-vertical-powerclass-cuts.md) pruning. It constructs numerical cubic-labelled $K_{3,3}$ grids at arbitrarily large scales, **not positive integral companion chords**. The six outer roots are genuine integers, the nine labels satisfy the exact grid identities, all ten labels (including the optional level chord) have lifts over every $\mathbf Z_p$, and there are simultaneous distinct full-length real lifts. Nevertheless the CRT gcds stay bounded, and even the private power-free factors are as large as the vertical values. No density or eighth-moment lower bound for an integer $A$ is asserted.

## Choosing the six integer outer roles

Write the scale parameter as $R$. Pick six affine-linear forms
\[
             L_u(R)=a_u R+b_u
\]
with pairwise different positive slopes, positive intercepts, and all coefficients divisible by $63$. Identify them with $x_1,x_2,x_3,y_1,y_2,y_3$. Use the nine offsets $t_{ij}=y_j^3-x_i^3$ and, optionally, $t_0=0$. The choices can satisfy all of the following:

* All distinct unordered outer-pair differences $L_u-L_v$ are nonproportional. Likewise their cubic differences $L_u^3-L_v^3$, one orientation per unordered pair, are pairwise coprime in $\mathbf Q[R]$.
* All ten offsets are different at $R=1$.
* For any prescribed finite family of mask pairs with nonzero coefficient sums $U,V$ and different normalized row or column margins, the polynomial $V T_u-U T_v$ is not identically zero. Here $T_u=\sum_e u_e t_e$, including the optional zero offset if wanted, as in the [CRT note](cubic-grid-aggregated-crt.md).

These are finite nonvanishing conditions in the coefficients. Nonproportionality of two distinct outer-pair length forms is a nonzero polynomial condition (e.g. choose $b_u=a_u^2$ with distinct pair sums of slopes). For the cubic resultant condition between any two distinct unordered pairs, choose the two forms of the first pair to be distinct nonzero multiples of $R$. Its difference of cubes then vanishes only at $R=0$. The second pair has at least one role not in the first pair; give that role intercept $1$ and the other role intercept zero, with distinct positive slopes, to avoid vanishing at zero. This proves that the corresponding resultant polynomial is not identically zero, also when the pairs overlap in one role. The evaluations at $R=1$ are nonzero polynomials wherever required, as the values of the six forms there can be varied independently. Finally a nonzero formal mask-resultant has a nonzero coefficient of some $L_u^3$, so its evaluation at $R=1$ is likewise not identically zero. A finite product of nonzero polynomials cannot vanish on the whole positive integer coefficient grid, even after multiplication of all coefficients by $63$ and imposing distinct slopes. This proves the choice assertion. In particular, this variant does not have the removable common large gcd of the outer chords that would occur if all six outer roots were pure multiples of $R$.

## Choosing the common level and private factors

Fix a constant $\Lambda>0$, divisible by $63$, sufficiently large compared with the cubes of all the slopes and with the fixed mask coefficients, so every masked value also has nonzero cubic leading coefficient. Put
\[
       f(R)=\Lambda R^3+\lambda,\qquad P_i(R)=f(R)+t_i(R)
\]
for the ten labels. We will choose $\lambda$ divisible by $63$. Every $P_i$ has nonzero positive cubic leading coefficient. Let $\mathcal D$ consist of the nonzero offset differences, the nonzero mask-resultant polynomials, and the nonzero outer horizontal lengths in either fixed orientation. For each such polynomial, and each $P_i$, the requirement that $P_i$ avoid its finitely many complex roots excludes at most finitely many $\lambda$, because the coefficient of $\lambda$ in $P_i$ is one. Further exclude the finitely many $\lambda$ for which any $P_i$ vanishes at a root of its own derivative, which is independent of $\lambda$. Now all $P_i$ are separable and pairwise coprime: a common root of $P_i,P_j$ would be a root of $t_i-t_j$. Two masked values $U f+T_u,V f+T_v$ are also coprime for every mask pair under consideration: their common roots must be roots of $V T_u-U T_v$ and evaluation of $U f+T_u$ at each excludes at most one $\lambda$.

For each cell choose a fresh prime $p_i>3,7$ not dividing any nonzero difference $t_i(1)-t_j(1)$, with the primes pairwise different. Impose
\[
              \Lambda+\lambda+t_i(1)\equiv p_i\pmod{p_i^2}.
\]
These congruences and $63\mid\lambda$ are compatible by CRT. Choose a sufficiently large positive $\lambda$ in the resulting arithmetic progression that avoids all foregoing finite exceptions. Every $P_i(1)$ is positive and has its own prescribed private prime of valuation one. On any parameter progression $R\equiv1\pmod{\prod_i p_i^2}$ these valuations persist and other cell values still do not have that prime. Hence the ten absolute values are linearly independent modulo $k$-th powers for **every** fixed prime $k$ at once, without any sieve.

Even the private part can grow like the complete value. Let $\mathcal B$ be a finite prime set containing primes at most $30$, the prescribed primes, the prime factors of all $P_i(1)$, and those dividing any of: the leading coefficients of $P_i$; the nonzero resultants of $P_i$ with $\mathcal D$ or one another; discriminants of $P_i$. Take $K$ supported on $\mathcal B$, with $v_p(K)>\max_i v_p(P_i(1))$ for every $p\in\mathcal B$, also $p_i^2\mid K$. Set $R=1+Ks$ and put
\[
 m_i=\prod_{p\in\mathcal B}p^{v_p(P_i(1))},\qquad
 Q_i(s)=P_i(1+Ks)/m_i .
\]
The polynomials $Q_i$ have integer coefficients by expansion and their values are all units at every prime of $\mathcal B$, by the frozen valuations. Their product $H=\prod_i Q_i$ is separable, with all irreducible factors of degree at most three. It has no fixed prime divisor: for $p$ outside $\mathcal B$, its leading coefficient is nonzero modulo $p$ and $p>\deg H$, while at primes in $\mathcal B$ every value is a unit. By [Booker and Browning, *Square-free values of reducible polynomials*, Theorem 1.1](https://arxiv.org/abs/1511.00601), infinitely many positive $s$ give squarefree $H(s)$. Along these values the $Q_i(s)$ are squarefree and pairwise coprime.

Let $\Omega=\prod_{i<j}|t_i(R)-t_j(R)|$ (including or omitting the optional cell). No prime outside $\mathcal B$ can divide both $P_i(R)$ and $\Omega$, by the choice of resultants, and $Q_i(s)$ is coprime to every prime in $\mathcal B$. Thus each $Q_i(s)$ is itself a private squarefree factor of $P_i(R)$, with
\[
                     Q_i(s)\asymp R^3\asymp M^3
\]
for any fixed choice $M\asymp R$. It contributes in full to every private $k$-power-free part, $k\ge2$. On the other hand all pairwise vertical gcds, the chosen mask gcds, and all gcds of $P_i(R)$ with the anchored outer lengths, divide fixed nonzero pairwise resultants, hence are uniformly bounded. In particular any hypothetical integral companion length, a divisor of its own cubic difference $P_i(R)$, would have bounded gcd with each anchored outer length. This last implication does not claim such an integral length exists.

## Local and real solvability

Every label $P_i(R)$ is divisible by $63$. For any integer $w\in63\mathbf Z$, the equation $c^3-d^3=w$ has a solution over every $\mathbf Z_p$:

* At $p=3$, set $d=1$ and $c=1+3z$. Since $(1+3z)^3=1+9(z+3z^2+3z^3)$, one can solve for $z$ by simple-root lifting modulo $3$.
* If $p\ne3$ and $p\mid w$ (in particular $p=7$), use $c=d=1\bmod p$ and lift through a nonzero derivative.
* If $p\equiv2\bmod3$ and $p\nmid w$, cubing permutes $\mathbf F_p$ and a root for $c$ with $d=0$ lifts.
* If $p\equiv1\bmod3$ and $p\nmid w$, the remaining primes satisfy $p\ge13$. The smooth genus-one projective curve $C^3-D^3=wW^3$ has at least $p+1-2\sqrt p$ points by the Hasse bound, and at most three points have $W=0$. An affine point exists and it lifts because at least one of $c,d$ is nonzero modulo $p$.

The local solution set has infinitely many points at each prime: the regular lifts can be varied in one variable in a small $p$-adic ball; at $p=3$, the same construction works for each $d\equiv1\bmod3$ after solving $c^3=d^3+w$. Fixing any one root excludes only finitely many pairs on this curve. Thus the local companion pairs can be chosen successively, with distinct coordinates as $p$-adic integers and avoiding the six outer roots. No assertion of distinct **reductions** at small primes is intended.

For the real lifts take $M=\lceil2\Lambda^{1/3}\rceil R$ and $R$ sufficiently large, using the choice of large $\Lambda$. The outer roots are all distinct positive real numbers below $M/10$, and each $P_i(R)/M^3$ lies between fixed positive constants close to $1/8$. Choose different $d_i\in(M/10,M/5)$, and set $c_i=(d_i^3+P_i(R))^{1/3}$. They lie below $M$, above all the $d$'s, and $c_i-d_i\gg M$. The choices can be made successively to avoid every previous $c_j$, by strict monotonicity. Hence all real companion chords are full-length and all real endpoint values are distinct.

**What this separates.** No argument using only the exact numerical grid identities, the stated gcd and power-class identities, and existence of solutions over every local field (or compatible finite congruences) can force the corresponding cuts to cover all candidates. The difficult condition that is *not supplied* here is common membership in a single finite set of positive integer roots of height $M$. In particular this is not a counterexample to a possible structural theorem that genuinely uses the actual integral companion roots, or to the desired energy saving.
