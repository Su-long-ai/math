# Multilevel cubic score boxes

A near-maximal moment forces simultaneous grids across **many different actual score levels**, not merely single-level grids. This is a stronger structural reduction from the point of view of arithmetic correlation, but the general box count remains open.

Use the same signed four-root block model and admissibility as in [the one-level grid proof](high-density-disjoint-cubic-grids.md). Fix $r,s,k\ge2$ and let $B_{r,s,k}$ count arrays of $r+s+2rsk$ pairwise distinct roots in $A$, with $k$ distinct levels $t_1,\ldots,t_k$, satisfying
$$
       x_i^3-y_j^3+c_{ijm}^3-d_{ijm}^3=t_m
       \qquad(i\le r,\ j\le s,\ m\le k),
$$
and with each individual block admissible. For $r_t$ the counts of admissible four-distinct blocks and $n=|A|$, one has
$$
 \boxed{\;
 \sum_t r_t^2\ll_{r,s,k,\eta} M^\eta
 \left(n^{6-1/(rsk+1)}+
 n^{6-(r+s+2k)/(k(rs-1))} B_{r,s,k}^{1/(k(rs-1))}\right).\;} \tag{1}
$$
The trivial box bound is $B_{r,s,k}\ll M^\eta n^{r+s+2k}$: fix all outer roots, choose any one label pair per level, and use the divisor bound on all other labels. A fixed power below this bound in any fixed format gives a weak global eighth-moment improvement. This is not enough by itself for $n^5$.

## Extraction across levels

Let $E=\sum r_t^2$. The nonzero levels have polynomial height and $r_t\ll M^{o(1)}n^2$ by the two-root divisor bound (zero is at most this too); there are $O(\log(2M))$ dyadic ranges. Keep one dyadic class $T$ of $L$ levels with $R\le r_t<2R$ and $LR^2\gg E/\log(2M)$. Then $LR\ll n^4$. Color the roots once into four disjoint slot colors so that a constant fraction of the total $\gg LR$ blocks across these levels survive. For each surviving triple $(x,y,t)$ use just one label pair. The number of lifts of a triple is divisor-size by nonzero score of the complementary chord; hence the density $\delta$ of this array on $[n]\times[n]\times T$ after padding both vertex sets is at least $M^{-o(1)}R/n^2$.

For a $0$--$1$ array $f$ of density $\delta$, the number of homomorphic $r\times s\times k$ boxes, allowing repeated vertices in their own sets, is at least
$$
       n^{r+s}L^k\delta^{rsk}.
$$
Apply Jensen first over the $r$ copies of the first coordinate and then the lower bound for $K_{s,k}$ in each fixed first-coordinate slice; a final Jensen in that slice density gives the claim. More explicitly, the conditional expectation over the first-coordinate choices, for fixed second- and third-coordinate tuples, is the $r$-th power of the expectation for one first coordinate. Pull the $r$-th power outside their expectation using Jensen, then apply the bipartite bound within the remaining expectation.

There are $O(n^{r+s}L^k(1/n+1/L))$ boxes with repeated outer roots or repeated levels (unconstrained vertex count). For a repeat of one label coordinate within a level on two distinct injective positions, keep all variables except one row or one column vertex of the second position not in the first. The first position supplies the repeated label. In the second position, that leaves a prescribed difference or sum of two cubes with at most $M^{o(1)}$ possibilities for the outer vertex in question. A zero difference would demand the same root in different slot colors, so cannot occur; a sum of two positive cubes is nonzero. Thus these bad boxes cost $O(M^{o(1)} n^{r+s}L^k/n)$. Finally, for a repeat of one label coordinate *between* two levels, fix everything except the second level's $t$. The first cell determines the repeated label; in the other cell at most $n$ choices for the opposite label remain, so at most $n$ choices of $t$ remain. This bad count is $O(n^{r+s}L^k n/L)$. The slot colors exclude repeats between unlike coordinates. No factor $n$ is lost to greedy thinning across levels.

Suppose $E\ge M^\nu n^{6-1/(rsk+1)}$ with a sufficiently generous fixed subpower allowance and with smaller auxiliary losses in the preceding bounds. Then
$$
    R\gg M^{-o(1)}E/n^4,\qquad
    L\gg M^{-o(1)}E/n^4
$$
by $LR\ll n^4$ and $R\ll M^{o(1)}n^2$, respectively. Writing $p=rsk$, the lower bound on $\delta^p$ exceeds the bad proportions (choose the auxiliary powers smaller than the assumed $M^\nu$). In fact the power of $n$ in the critical comparison is $-p/(p+1)$ on both sides for $n/L$, and $-p/(p+1)>-1$ for $1/n$. We obtain
$$
 B_{r,s,k}\gg M^{-o(1)}n^{r+s-2rsk}L^k R^{rsk}
 \gg M^{-o(1)} n^{r+s-2rsk-4k(rs-2)} E^{k(rs-1)}.
$$
Rearrange this, and absorb the dyadic loss by choice of intermediate powers. If the starting lower bound on $E$ fails, the first term in (1) suffices. This proves (1).

## Arithmetic cuts across the new axis

* Condition on the outer roots and all but one score level. A finite list of $J$ remaining scores (allowed to depend on that context) gives $M^\eta J n^{r+s+2(k-1)}$ boxes, since all labels at the final score lift divisor-many. In particular a relation confining the difference of two levels to a set of $J$ allowed differences has that cost if the list does not depend on the missing level.
* If two labels at different levels have the same absolute ordinary length, expose all but one of the levels, including the other label. The remaining length is fixed, and one of its actual roots determines its partner and hence the level. Thus this stratum costs $M^\eta n^{r+s+2k-1}$, irrespective of overlap in their outer offsets. Within one level use the [stronger ratio argument](high-density-disjoint-cubic-grids.md#a-cut-for-prescribed-companion-length-ratios). If the outer sextuple has repeated offset values, treat those outer choices separately by the [repeated-offset estimate](cubic-grid-aggregated-crt.md).
* For a fixed prime $q$, any multiplicative dependence of the absolute chord-value classes modulo $q$-th powers has a fixed saving at critical density. Expose all levels except one having a participating label; all factors from the other levels become known, and hence prescribe a single power-free class for the participating values on the missing level. If two or more labels participate there, use [the two-shift power-class cut](k33-vertical-powerclass-cuts.md#1-a-product-relation-among-two-or-more-cell-values-costs-n6), which actually uses only two distinct shifts, regardless of grid format. If exactly one participates, use the singleton [Eisenstein/Thue estimate](k33-vertical-powerclass-cuts.md#2-a-prescribed-power-class-on-only-one-cell), costing $M^\eta n^{1+1/(2q-1)}$ marked pairs instead of $n^2$ when $n\asymp\sqrt M$. Repeated offsets can be excluded: equality comes from distinct rows and columns, fixes an outer cube given the other outer roots, and saves at least a factor $n$.
* The [weighted two-factor power sieve](bilinear-power-class-sieve.md) also cuts a predictable class of an affine score difference or a bounded-degree nonlinear transformation of one unexposed level when the transformed polynomial is not a constant times a power. The two independent roots of one companion chord are the factors; this gives $M^\eta n^{3/2}$ possible pairs instead of $n^2$.

These conditions are removable strata, not an assertion that a genuine box must have a dependence. The generic boxes now require multiple levels and every repeated or commuting arithmetic condition must survive both the residue counts and actual membership in $A$.
