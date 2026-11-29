# A quantitative bridge from the actual eighth moment (and its numerical limit)

This component does not depend on the private extraction called #5737. It works for the full pure-cubic collision count on a positive integer set $A$ of size $n$, **not** for an unspecified private six-chord statistic. The explicit exponents show precisely why a generic inverse-energy step followed by planar expansion does not complete the proof.

## Equivalence at the target scale

Let $C=\{a^3-b^3:a,b\in A,\ a\ne b\}$, $L=|C|$, and $r(v)$ the number of ordered pairs with difference of cubes $v$. Then $r(0)=n$, and for $v\ne0$ we have $1\le r(v)\ll_\eta M^\eta$ on $C$ (choose the divisor $a-b$, then solve a quadratic). For $n\ge2$, $M^{-\eta}n^2\ll_\eta L\le n^2$. Write $E(C)=\#\{v_1+v_2=v_3+v_4:v_i\in C\}$. The eight-endpoint count $T$ is exactly the same convolution with all four multiplicities $r(v_i)$, now allowing zero. Thus
\[
 E(C)\le T\ll_\eta M^\eta\big(n^5+E(C)\big).
\]

**Zero terms:** with exactly one zero, fix its slot and choose two of the remaining three values (at most $L^2$); the third is determined and the weight of the zero is $n$. With two zeros there are $O(L)$ value choices and weight $n^2$ times divisor factors. With three there is no term and with four the contribution is $n^4$. For the nonzero terms absorb the four divisor factors into a single freely rescaled $M^\eta$. This proves the comparison. In particular an $M^\eta n^5$ bound for every $\eta>0$ is equivalent for $T$ and $E(C)$. No assumption of uniformly small fixed cubic levels is needed.

## What generic BSG extraction gives and what it does not give

Write $E(C)=L^3/K$. By the [Reiher–Schoen theorem](https://arxiv.org/abs/2308.10245), some $C'\subset C$ has $|C'|\gg L/\sqrt K$ and $|C'-C'|/|C'|\ll K^4$. Suppose $T$ exceeds its zero-slot budget and is around $n^{5+\delta}$, ignoring explicitly subpower factors at polynomial density. Then $L=n^{2+o(1)}$ and $K\le n^{1-\delta+o(1)}$. **At the threshold** $\delta\downarrow 0$ this only guarantees cardinality of order at least $n^{3/2-o(1)}$ and an upper bound as large as $n^{4+o(1)}$ on the doubling ratio. The latter is weaker than the trivial ratio upper bound $|C'|\le n^2$. Equivalently, the two quoted BSG conclusions *alone* guarantee a doubling ratio better than the lower size guarantee only when $K^{9/2}\ll L$. At the desired eighth-moment threshold $K$ is permitted to be about $L^{1/2}$, far larger than $L^{2/9}$. These comparisons concern the strength of the estimates, not lower bounds for the *actual* doubling.

The scalar column bound in [the long-chord note](long-chord-bridges.md) gives $E(C)\ll_\eta M^\eta L^3\min(1,(m/L)^{2/9})$ with $m$ occupied signed lengths. At $n\asymp \sqrt M$, $m$ can be as large as $O(M)$ and $L\le n^2\asymp M$; this bound can pay $n^6$ rather than $n^5$. Thus even before accounting for a private six-chord extraction there is a **full power of $n$** that this route can fail to save. This is not a statement that the eighth moment itself takes that size.

## Why a planar lift does not fix the scalar loss

Select representatives of a positive-orientation subset of $C'$ at $p=1$; scalar values need not encode the horizontal differences. For a subset $B$ whose horizontal coordinates occupy an interval of width $H$ one only has the crude implication
\[
 |B-B|\le (2H+1)\,|\pi_y B-\pi_y B|.
\]
Merely pigeonholing a window after small scalar doubling can incur an additional inverse density factor $|C'|/|B|$. In a window at the upper width $H\asymp M^{3/5}$ for $X\asymp M,r=5$, even the factor $H$ alone exceeds the maximum possible gain $|B|^{1/31}\le M^{2/31}$ in [Lai–Wu Proposition 5.9](https://arxiv.org/html/2611.32210v1#S5). Nor does the nonzero-chord formulation imply that its excessive energy already involves four *long* chords: that would require a separate extraction or a bound for the mixed short/long terms.

**Frontier.** It would suffice to control the scalar chord energy in the generic off-diagonal, *on average rather than pointwise*. Alternatively one needs a new inverse result at the $K\asymp L^{1/2}$ threshold, with a quantitative bound on the number of horizontal differences above a scalar difference and enough mass retained in short windows. Nonemptiness of separated collisions, the small checked examples, and the cited planar expansion theorem prove none of these inputs.
