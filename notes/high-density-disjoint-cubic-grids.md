# Near-maximal cubic levels force simultaneous rectangular grids

The [simple-cycle transfer](quantitative-disjoint-cycle-transfer.md) works down to sparse level graphs near the target. A different reduction is useful for the narrower goal of saving any fixed power below $n^6$ at critical density: near-squared-size levels force much richer **complete bipartite grids**, rather than just one cycle. The arithmetic upper bound for the genuinely simultaneous grid is open.

Let $A\subset[1,M]\cap\mathbb Z$, $n=|A|\ge1$, and let $\mathcal S$ be any per-block admissible family of ordered four-distinct blocks $(x,y,c,d)\in A^4$. Write $r_t$ for the number of blocks of value $t=x^3-y^3+c^3-d^3$. For fixed $r,s\ge2$, let $G_{r,s}$ count all ordered integer arrays
\[
(x_1,\ldots,x_r,y_1,\ldots,y_s,(c_{ij},d_{ij})_{i\le r,j\le s})
\]
with all $r+s+2rs$ roots pairwise distinct, and with every indicated block admissible and of one and the same value $t$. The level is determined by any block. Then
\[
 \boxed{\displaystyle
 \sum_t r_t^2\ll_{r,s,\eta} M^\eta\left(
 n^{6-1/(rs)}+
 n^{6-(r+s+2)/(rs-1)}G_{r,s}^{1/(rs-1)}\right).}
 \tag{1}
\]
The respective power floors in (1) are intended for **weak savings** below $n^6$. In particular $G_{r,s}\ll M^\eta n^{r+s+2-\rho}$ for fixed $\rho>0$ would yield a $\min(1/(rs),\rho/(rs-1))$ saving below $n^6$. The trivial bound is $G_{r,s}\ll M^\eta n^{r+s+2}$: choose all $x_i,y_j$, then one pair of label roots, which fixes $t$ and every other numerical label value; their lifts are divisor-bounded. An estimate of the full grid cannot be substituted by counting unrelated simple cycles.

## Proof of the extraction and interpolation

Color the roots into the four endpoint roles, retaining at least a fixed fraction of $r_t$. Make a simple bipartite graph of $(x,y)$ pairs and choose one complementary label $(c,d)$ per edge; each such labelled edge had at most $M^{o(1)}$ lifts because the unknown pair has an exact nonzero cubic difference. At any vertex a fixed root in either label slot appears in at most $M^{o(1)}$ incident edge labels: fixing the root and the incident vertex leaves a prescribed two-root nonzero difference or a positive sum of cubes. If a nominal difference is zero, the disjoint slot colors make that impossible. Both cases have divisor-sized fibres. Greedy thinning of incident label conflicts makes each label component proper. Consequently for any $\nu>0$ this graph can retain at least $c_\nu M^{-\nu}r_t$ edges $e$, after resizing the divisor exponents.

Pad each side with isolates to size $n$. The total ordered, not necessarily injective bipartite homomorphism count of $K_{r,s}$ is at least
\[
 n^{r+s}(e/n^2)^{rs}.
\]
For example average $|\bigcap_{i=1}^r N(x_i)|^s$ over the ordered $x$-choices; Jensen and then Jensen on the degrees on the other side give the result. A repeated vertex anywhere within a side has $O_{r,s}(n^{r+s-1})$ possibilities. For a repeated $c$-label (or $d$-label) on two distinct edges of an injective copy, incident positions are impossible by proper coloring. For two disjoint positions, fix all ordered vertices except one endpoint of the second position. The first position then determines the repeated label, and the fixed incident vertex of the second position has at most one edge with that label. Again there are $O_{r,s}(n^{r+s-1})$ possibilities. Thus if
\[
             r_t\ge C_{r,s,\nu}M^\nu n^{2-1/(rs)}
\]
the asserted lower homomorphism bound exceeds twice the bad-copy bound. There are at least a constant times $M^{-rs\nu}n^{r+s-2rs}r_t^{rs}$ genuine ordered grids at that level, all distinct across levels. The remaining low levels contribute at most $O(M^\nu n^{6-1/(rs)})$ directly since $\sum_t r_t\le n^4$. For the high levels use
\[
 \sum_{\rm high}r_t^2\le
 \left(\sum_{\rm high}r_t\right)^{(rs-2)/(rs-1)}
 \left(\sum_{\rm high}r_t^{rs}\right)^{1/(rs-1)},
\]
insert the grid bound, and shrink $\nu$. This proves (1). Removing four-block repeated endpoints, if needed for the full pure cubic moment, is already handled in the [cycle argument](quantitative-disjoint-cycle-transfer.md).

## The actual arithmetic successor

For $r=s=3$, we must bound the count of **nine** actual nonzero marked cubic differences
\[
      t-x_i^3+y_j^3,\qquad i,j=1,2,3,
\]
each with a lift using two more roots of $A$ and all twenty-four roots distinct. The desired fixed-saving threshold is below $n^8$ for this simultaneous array. Each row-pair forces the same cubic change across every column, and each column-pair similarly; one can preserve these shared changes and use the anchor/modular-square cuts before generic counting. Positivity of the table's additive constraints alone is insufficient: real cube roots of an arbitrary integer Sidon source reproduce the generic additive obstruction, so the integer height must enter.

A possible refinement of the proof allows additional pairwise conflict restrictions on labels: if at any fixed graph vertex at most $O(M^\eta n^{1-\beta})$ incident edges conflict with any fixed edge, the bad-copy count for each such pair is $O(M^\eta n^{r+s-\beta})$. The same Jensen comparison permits a threshold $n^{2-\beta/(rs)}$ instead, after a suitable subpower factor. Such a conflict condition must be proved using actual endpoint arithmetic or congruences; it is not inferred merely from all six values being nonzero. Neither this refinement nor the grid transfer assumes a new global graph bound.

## A cut for prescribed companion-length ratios

Fix the six outer roots and two cells with distinct offsets $a_1,a_2$. Write their oriented ordinary lengths $h_1=c_1-d_1$ and $h_2=c_2-d_2$. If the signed ratio $h_1/h_2$ belongs to a list of at most $J$ rational numbers depending only on the outer roots, this stratum costs $O_\eta(M^\eta J n^7)$, and its nonresonant part costs $O_\eta(M^\eta J n^6)$. Ratios need not be positive or approximately one.

Set $\Delta=a_1-a_2\ne0$. For each candidate reduced ratio write $h_1=g r$, $h_2=g s$ with coprime nonzero signed integers $r,s$ and $g>0$ (there are at most two choices of signed direction). Since $h_1$ divides the first chord value and $h_2$ the second, $g$ divides $\Delta$. Thus $g$ is chosen from a divisor-size list. With $S_1=c_1+d_1$, $S_2=c_2+d_2$, subtraction of the two chord formulae gives
\[
  3g(rS_1^2-sS_2^2)=4\Delta-g^3(r^3-s^3).
\]
When the right side is nonzero, this is a nonzero binary norm equation (after dividing out $3g$ if integral). The coefficient-uniform [binary norm bound](pair-sum-norm-bands.md#why-the-norm-estimate-is-uniform) gives $O_\eta(M^\eta)$ choices, including the definite and split cases. The endpoint height, and all coefficients and right-hand sides, are polynomial in $M$; discard ratios whose reduced numerator or denominator exceed $M$. The two chosen lengths and centers then determine a level, and all other cell values and lifts follow. When the right side is zero one may instead fix either root of the first chord from $A$; its partner follows from the fixed length, so there are at most $n$ levels. In particular equal signed lengths ($r=s$) are always nonresonant, and opposite signed lengths ($r=-s$) have a definite quadratic form and thus no solutions in positive centers in the zero case. So repeated absolute lengths alone cost $O_\eta(M^\eta n^6)$.

If offsets are equal, use the stronger repeated-shift cut in [the joint CRT note](cubic-grid-aggregated-crt.md). These estimates use a list known before the companion chord roots are chosen, not the list of all available ratios from the finished grid.
