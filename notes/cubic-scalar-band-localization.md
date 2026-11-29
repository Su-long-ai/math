# Scalar cubic-value bands give mixed removal without regularity

The [length-band argument](cubic-length-band-energy.md) can also exploit a band in the **scalar cubic value**. This is different from requiring a narrow range of ordinary lengths. The main input is the graph of admissible pairs of height bins, with different widths allowed at the two endpoints.

Let $A\subset[1,M]\cap\mathbb Z$, $n=|A|$, and mark arbitrary nonzero ordered chords subject to
\[
 X\le a<2X,\quad Y\le b<2Y,\quad a^3-b^3\in J,
\]
where $J$ is a specified real interval of width $W\ge1$. Write $n_X=|A\cap[X,2X)|$, $n_Y=|A\cap[Y,2Y)|$, and
\[
 H_X=1+\min(X,W/X^2),\quad H_Y=1+\min(Y,W/Y^2).
\]
If $G$ is their actual endpoint-weighted scalar phase, then
\[
 \boxed{\displaystyle
 \|G\|_4^4\ll_\eta M^\eta (H_XH_Y)^{1/2} n_X^2n_Y^2.}
 \tag{1}
\]

Partition the two dyadic ranges into integer bins of respective widths comparable to $H_X,H_Y$. In a range where $W/X^2<1$ use singleton bins; then the variation of $a^3$ inside one bin is zero. Otherwise the variation is $O(X^2 H_X)=O(W)$; the same statements hold at $Y$. Once a bin for $a$ is fixed, the band condition restricts $b^3$ to a fixed interval of width $O(W)$ and hence $b$ to an interval of width $O(W/Y^2)$, since $b\ge Y$. This hits only $O(1)$ bins on the other side (if $W/Y^2\ge Y$, there are only $O(1)$ bins total on that side). The analogous out-degree bound holds starting from a bin for $b$. Let $D$ be the bipartite bin adjacency matrix; its $\ell^2$ operator norm is therefore bounded, including when one direction uses singleton bins.

Enlarge the selected chord set to all pairs in the compatible bins and use coefficientwise monotonicity of the $L^4$ fourth moment. For the enlarged sum, pointwise in the Fourier variable we have
\[
 |G_{\rm enlarged}|\ll
 \left(\sum_i|F_{X,i}|^2\right)^{1/2}
 \left(\sum_j|F_{Y,j}|^2\right)^{1/2}
\]
by the operator bound, where $F_{X,i}$ and $F_{Y,j}$ are actual cube sums in each bin. Hölder between the two factors, Minkowski within each factor, and the [uniform localized bound](cubic-length-band-energy.md#uniform-localized-bound-with-ambient-height) give
\[
 \|G_{\rm enlarged}\|_4\ll_\eta M^\eta
 H_X^{1/8}H_Y^{1/8}\sqrt{n_X n_Y},
\]
which proves (1) with adjusted epsilon.

## Exact and six-chord consequences

* For both endpoints macroscopic ($X,Y\asymp M$), a single scalar band of width $W\ll M^2 n$ is removable at the exact target scale by the [mixed norm removal](direct-energy-bridge.md#removing-a-structured-chord-family-even-in-mixed-collisions). Its ordinary lengths may fill a wide range. The band can be reflected so the removed chords are sign-symmetric. This improves the scalar-width threshold $M^2n^{2/3}$ obtained by using endpoint count and a trivial third power alone.
* If only the larger endpoint is macroscopic, use dyadic summation in the smaller endpoint. Since $H_Y\ll1+W^{1/3}$ uniformly, the corresponding union costs
  $$
  \ll_\eta M^\eta \big((1+W/M^2)(1+W^{1/3})\big)^{1/2} n^4
  $$
  in its fourth moment. Thus at $n\asymp\sqrt M$, width $W\ll M^{9/4}$ suffices to remove that mark at exact target scale even if the other endpoint is small. In particular a scalar band at distance $\gg M^3$ from zero automatically has a macroscopic endpoint. There is no claim for a general band near zero with both endpoints small; (1) remains valid height by height.
* Mark one edge of the six-chord rectangle in such a band; as in the [length-band consequence](cubic-length-band-energy.md#consequences-for-the-original-tasks), complete it into a four-cycle and apply Hölder. At $n\asymp\sqrt M$, both endpoints macroscopic and $W=M^{3-\sigma}$, $0<\sigma\le1$, this costs $M^\eta n^6(W/M^3)^{1/4}=M^\eta n^{6-\sigma/2}$ for one marked edge. Marking two different edges in such bands uses the exponent $1/2$ instead of $1/4$, even when the two band centers differ. This is a fixed saving only for the marked subcount.

## Why this is not a universal band decomposition

The [Brüdern–Myerson cube expander](https://arxiv.org/abs/2409.16795v2) exploits short **actual values** forcing short root gaps for complete cubes at comparable heights. It does not directly apply when the cubic support is arbitrary and sparse. Formula (1) is an endpoint-aware bound for a single value band or a controlled collection of bins. There can be a polynomial number of such value bands in the complement, and their mixed contributions or the common spectrum of an arbitrary extracted small-doubling set cannot all be bounded by summing (1). A structure statement showing that most of the excessive energy lives in subpower many of these bands would be sufficient in the indicated thresholds, but has not been proved.
