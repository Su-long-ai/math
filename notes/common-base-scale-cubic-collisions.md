# Marked large common base scales without tangency

Let $A\subseteq[1,M]\cap\mathbb Z$, $n=|A|$, and $\Phi(x)=x_1^3+x_2^3-x_3^3-x_4^3$. For ordinary eight-point collisions write the blocks as $x,y\in A^4$ with $\Phi(x)=\Phi(y)$. Suppose that a marked integer $d\ge1$ divides all four roots of $x$. The other four roots need not be multiples of $d$, and there is **no tangency condition** in any of the following cuts.

## 1. The effective modulus of one actual partner root

Put $n_d=|A\cap d\mathbb Z|$. For fixed cubic level the number of base blocks is $O_\eta(M^\eta n_d^2)$: choose the two positive roots of the block, then factor the prescribed positive sum of the two other cubes. All their possible levels are multiples of $d^3$.

Fix three roots of a possible partner block. The remaining root $y_i$ has its cube prescribed modulo $d^3$. For each $p^e\Vert d$, if this residue vanishes modulo $p^{3e}$, then $y_i$ is divisible by $p^e$. Otherwise its valuation must be $3b<3e$, and the root has $p$-valuation $b$. Dividing by $p^{3b}$ yields a unit cube-root congruence modulo $p^{3e-3b}$ with at most three unit classes. This follows from the unit-group kernel of cubing, including powers of $2$ and $3$ (or the same root-count argument as in [the scalar progression bound](cubic-scalar-progression-cuts.md#a-uniform-bound-with-height-for-cubes-in-a-translated-progression)). Restoring the root valuation gives at most three classes modulo $p^{3e-2b}$. Thus all solutions for this residue are in $M^{o(1)}$ classes modulo
$$
                       d_{\rm eff}=\frac{d^3}{\gcd(d,y_i)^2},
$$
where the denominator is fixed by the prescribed valuation choices, including the saturated cases.

It follows that all collisions with any such marked root satisfying $d_{\rm eff}\ge M$ have exact target cost $O_\eta(M^\eta n^5)$, even summed over all $d$. Indeed there are only $O_\eta(M^\eta n^3)$ partner blocks per marked $d$ and slot meeting this condition, and at most $O_\eta(M^\eta n_d^2)$ matching bases per block. Finally
$$
        \sum_d n_d^2
        \le\sum_{a,b\in A}\tau(\gcd(a,b))
        \ll_\eta M^\eta n^2 .
$$
Any fixed subpower loss in the modulus is harmless after reassigning the epsilon budget.

## 2. Relative primitivity yields the condition from the actual congruence

Let $h=\gcd(d,y_1,y_2,y_3,y_4)$. Since $d^3\mid\Phi(y)$, for any $p^e\Vert d$ the minimum $m=\min(e,\min_i v_p(y_i))$, if $m<e$, must occur at least twice among the four roots: otherwise the unique least-valuation cube cannot cancel modulo $p^{3m+1}$. It follows, including the saturated case $m=e$, that
$$
                  \prod_{i=1}^4\gcd(d,y_i)\le d^2h^2 .
$$
At least one slot has $\gcd(d,y_i)\le(dh)^{1/2}$, so that its effective modulus is at least $d^2/h$. The cut in Section 1 therefore covers all marked collisions with $h\le d^2/M$. In particular it covers a base divisor $d\ge\sqrt M$ when the partner is collectively primitive relative to $d$ ($h=1$). A single partner root need not be a unit modulo every prime factor of $d$.

If all eight roots share a marked divisor $h\ge M/n$, then the ordinary [Hughes–Wooley cubic eighth moment](https://arxiv.org/abs/1911.12262) after dividing them all by $h$ gives $O_\eta(M^\eta(M/h)n_h^4)$ per common divisor, which is also target-scale after summing using $\sum_h n_h^4\ll_\eta M^\eta n^4$. This last bound concerns genuine common scaling, not absorption of an unrelated pair condition.

## 3. An unconditional large-base-scale range at critical density

Assume $n\asymp\sqrt M$. For a fixed $d$, enumerate the divisor-size tuple $(\gcd(d,y_i))_{i=1}^4$ and choose a slot where its minimum $u$ is attained. Fix the other three actual roots: there are at most $\min(n,1+M/u)^3$ choices. The effective congruence count costs $O_\eta(M^\eta(1+Mu^2/d^3))$ for the last root. Thus the partner count, with no relative primitivity restriction, is
$$
   O_\eta\!\left(M^\eta
       \max_{1\le u\le d}
         \min(n,1+M/u)^3(1+Mu^2/d^3)\right)
    \ll_\eta M^\eta n^3(1+M^2/d^3).
$$
For $u\le\sqrt M$ the last inequality is immediate. Above $\sqrt M$, use $O((M/u)^3)$ for the first factor; the resulting terms $M^3/u^3+M^4/(u d^3)$ are each maximized at the boundary of that range. All quantities are ordinary integer counts, and the outer three root choices use the sparse input bound $n$ whenever stronger.

For all marked base divisors $d\ge D$, sum the product with the base fibre bound from Section 1. As $n_d\le M/d$ and $\sum_d n_d\ll_\eta M^\eta n$, this is
$$
 \boxed{\quad O_\eta\!\left(M^\eta n^4\,\frac MD
                     \left(1+\frac{M^2}{D^3}\right)\right).\quad}
$$
In particular **every** collision whose first block has gcd at least $M^{5/8}$ costs at the $M^\eta n^5$ scale in total. This includes all valuations in the partner. Smaller common base scales without the relative condition of Section 2 are not covered by this argument.
