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


## Removing a structured chord family even in mixed collisions

The narrow-family estimate from [long chords](long-chord-bridges.md) was initially stated only when *all four* chords lie in the same narrow family. It yields a stronger absorption consequence for *one* chord in the family.

Work with a symmetric subfamily $\mathcal B$ of nonzero oriented endpoint pairs from $A$, and write $G_{\mathcal B}(\alpha)$ for its sum of vertical exponentials (with endpoint multiplicity). Let $U$ be the sum for all nonzero pairs and $T_*=\int U^4$. The count of collisions involving some $\mathcal B$ chord is at most
\[
       4\int G_{\mathcal B} U^3
       \le4\,\|G_{\mathcal B}\|_4\,T_*^{3/4}.
\]
The integral has nonnegative counting coefficients, and the inequality also follows by applying Hölder to absolute values in the integral. For any fixed $\xi>0$, Young bounds the right side by $\xi T_*+C_\xi\|G_{\mathcal B}\|_4^4$. Hence if the restricted fourth energy is $O_\eta(M^\eta n^5)$, all collisions using that family can be removed by absorption even when the other three chords are unrestricted.

Several concrete thresholds follow. Let $W_h$ be the number of chords of signed length $h$ in $\mathcal B$, $W=\sum_hW_h$. Divisor multiplicity of a nonzero vertical value gives the trivial value bound $\|G_{\mathcal B}\|_4^4\ll_\eta M^\eta W^3$. The exact signed column estimate gives the distinct bound
\[
             \|G_{\mathcal B}\|_4^4
              \ll_\eta M^\eta \left(\sum_h\sqrt{W_h}\right)^4 .
\]
Thus any family with $W\le n^{5/3}$ is removable, and so is an arbitrary family of at most $n^{3/4}$ signed lengths. In particular without structural assumptions one may keep only chords of absolute length larger than $n^{3/4}$ (constant factors are immaterial here). If $A$ is ordinary Sidon, all chords of absolute length at most $n^{5/3}$ are removable: each signed length appears at most once. These cutoffs are relative to $n$, not a substitute for the much stronger private long-chord cutoff.

If $A$ has the square-root interval bound $|A\cap I|\le C_0\sqrt{|I|+1}$ for integer intervals $I$, the family of positive-height chords $0<|a^3-b^3|\le V$ contains at most $O(C_0^2 V^{1/3}(1+\log M))$ oriented endpoint pairs for $V\ge1$. To see this, dyadically fix the larger endpoint $a\asymp L$. The larger endpoint has $O(C_0\sqrt L)$ choices; a partner must satisfy $1\le a-b\ll V/L^2$ because $a^3-b^3\ge (a-b)a^2$. The partner lies within the smaller of the intervals of length $O(L)$ and $O(V/L^2)$, or there is no admissible integer partner. The product is $O(C_0^2\min(L,V^{1/2}L^{-1/2}))$ in each nonempty dyadic range, at most $O(C_0^2V^{1/3})$. Summing both orientations proves the claim. In particular when $C_0=M^{o(1)}$, chords of vertical size at most $n^5$ can be removed by the $W^3$ criterion up to the allowed subpower loss. This is a genuine mixed bound for low vertical values on regular inputs; it makes no claim about the substantial large-value complement.

