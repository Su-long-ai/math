# Tilted physical chord layers and late native residue graphs at the fifth power

**Unrestricted scalar eighth moment OPEN.** The peer [raw-gap cut discussed here](original-hereditary-raw-energy-diffusion.md) is for the integer difference of two true roots. One can tilt the chord to *any* mixed rational linear form, uniformly, including the exceptional isotropic center lines. The resulting Hilbert bound prices a whole new class of **late, native-prime-dependent** relations on two actual shores at the target power, without limiting the input diameter relative to the native prime. It also controls arbitrary forecasts after seeing the whole other four-slot row, even if that forecaster is not algebraic.

## Exact tilted layer budget

Let $f(x)=x^3+\kappa x$ be fixed, $A\subset[-M,M]\cap\mathbb Z$, $|A|=n$, $L=M^{o(1)}$ (read every such bound with arbitrary fixed positive loss). For any coprime **nonzero** integers $u,v$, put $h=u a+v y$ on a true opposite-sign chord. Write $N_{t,h}$ for the number of $(a,y,b,z)\in A^4$ with this label and $t=f(a)-f(y)-f(b)+f(z)$; $N_t=\sum_hN_{t,h}$ and $T=\sum_t N_t^2$ is the unrestricted eighth count. Uniformly in the two slopes,
\[
                          \sum_{t,h}N_{t,h}^{\,2}\ll L n^4. \tag{1}
\]
A different primitive slope can be used on the opposite shore. It may be chosen knowing $A$ but not separately for each unknown lag. If the coefficients exceed $2M$ in absolute maximum, equal labels already imply equal physical ordered pairs, since their difference must be an integer multiple of $(v,-u)$. This case has the same bound. Fixed affine changes of the input give the statement for any fixed integral cubic (and at large measuring primes ignore the finitely many primes dividing that fixed change).

For the proof, let $r(l)$ be the four-slot lag count. It satisfies $r(l)\le r(0)\ll L n^2$ by convolution/Cauchy and the divisor bound on a nonzero binary cubic score; the zero binary score has $O_f(n)$ pairs. Also $\sum_l r(l)=n^4$. Let $q(l)$ count ordered chord pairs of equal tilted label whose scores differ by $l$. Then $\sum_{t,h}N_{t,h}^2=\sum_lq(l)r(l)$ by expanding the integer sums. The value $q(0)\le r(0)$ is harmless.

For $l\ne0$ write $a-a'=vd,\ y-y'=-ud$, so $d\ne0$ divides $l$. With $X=a+a',Y=y+y'$ the exact identity is
\[
       3(vX^2+uY^2)=4l/d-(v^3+u^3)d^2-4\kappa(u+v).  \tag{2}
\]
If the right side is nonzero, divisor-many $d$ and the [uniform nonzero binary quadratic norm estimate](pair-sum-norm-bands.md) give only $L$ possibilities for the two midpoints, hence $q_{\rm reg}(l)\ll L$. Here the coefficients are $\le2M$ by the preliminary split, so the uniform height hypotheses really hold. If the right side is zero, one cannot assert this pointwise bound. If $v^3+u^3=0$ then $u=-v$ and (2) would force $l=0$. Otherwise, fixing the actual $(a,y)$ first gives
\[
              v(2a-vd)^2+u(2y+ud)^2=0
\]
with nonzero quadratic leading coefficient. Hence **all** the nonzero-lag zero-norm exceptions together have at most $2n^2$ actual chord pairs, irrespective of how many occur at an individual $l$. Pair these with $\max r(l)\ll L n^2$. The regular part costs $L\sum_l r(l)$, proving (1). The same statement holds for a fixed finite list of choices of root roles, and on the signed raw pieces for same-sign roles by reflecting one physical root under the odd depressed cubic. Do not take all changing slopes for free.

## Exact graph form, including high common divisors

Represent an eight-tuple as two lag-$t$ rows. Let $K_t(h,h')\ge0$ be an arbitrary weighted bipartite graph on the two *integer* tilted-label sets. All true edges of any subgraph passing this test have weighted total at most
\[
                L n^4\sup_t\|K_t\|_{\ell^2\to\ell^2}.  \tag{3}
\]
Indeed on the completed physical lag product it is $\sum_t\langle N_t^{(1)},K_t N_t^{(2)}\rangle$ with the two vectors indexed by label; apply (1) and Cauchy in $t$. Coupled eight-root deletions cost nothing in this **positive** upper. For signed kernels this is an estimate on the completed product, allowing independent bounded row weights on each shore, not on arbitrary coupled masks after cancellation.

For the ordinary nonzero raw gaps $h,h'$, the union of all $\gcd(|h|,|h'|)\ge G$ has degree at most $L(1+M/G)$ on either side by summing multiples over divisors of one nonzero gap. Its complete count is therefore $\ll L n^4(1+M/G)$. In particular $G\ge M/n$ suffices, improving the $M/\sqrt n$ threshold in the basic [pairwise gcd estimate](length-ratio-mixed-energy.md), without an inherited extremizer or a bound on how many $t$ occur. A chosen pair of chords can be put in opposite lag rows by a fixed permutation and change of sign; this particular integer application does not need any originally assigned prime.

## The *same assigned native prime*; arbitrary field graphs and forecasts

Now restrict to $t\ne0$. Each retained true edge is marked by an actual $p\mid t$; there are at most $L$ eligible primes at each $t$. Suppose both shores' two roots used in each tilted label come from specified sets on which reduction modulo $p$ is injective, of size at most $n$, as on the signed-injective native bank. Dependence of these sets on $t,p$ or on the slot is harmless; what is required is an actual injection *across* readings in this group, not just distinct roots within an octet. Other non-factored old native masks may be retained for the positive bound. At $(t,p)$ fix an arbitrary nonnegative residue graph $B_{t,p}$ on $\mathbb F_p\times\mathbb F_p$. Then
\[
  \#\{\hbox{weighted marked edges scored by }B_{t,p}(h,h')\}
       \ll L n^5\sup_{t,p}\|B_{t,p}\|_{\ell^2(\mathbb F_p)\to\ell^2(\mathbb F_p)}. \tag{4}
\]
Edge count here means unit mass, or arbitrary weights bounded by one in absolute value in the positive domination. Indeed for each residue of $h\bmod p$ there are at most $n$ actual **integer label names** on each side: one of $u,v$ is a unit and for each root in the other slot there is at most one partner by genuine injection. The column compression from integer labels to residue sums thus has norm $\le\sqrt n$ on each shore. The uncompressed $\ell^2$ budget over $t,p$ is at most $L$ times (1), because the true counts are dominated by $N_{t,h}$ and $p\mid t\ne0$. This explains both losses in (4) and why the result would not automatically transfer to the old $C$-cut where $p$ need not divide $C$. If the actual maximum number of integer names over one residue is $D_i$ on side $i$, the factor $n$ multiplying $Ln^4$ can instead be $\sqrt{D_1D_2}$; for bounded slopes the raw span alone gives $D_i\ll1+M/p$ even if residue injectivity is unavailable.

In particular any partial permutation or union of $d$ partial matchings, *chosen after seeing the entire exact $t$ and the very $p$ actually assigned*, costs $L d n^5$. This includes arbitrary curved relations with fibre degrees at most $d$ in both directions, coefficients depending arbitrarily on $t,p$, not just an early globally bounded-height polynomial. A union of $J$ such graphs is not free. Similarly a contraction kernel with varying signs has this bound for the completed product of the two separately weighted true rosters, **not** after arbitrary coupled deletions.

Finally, even if each actual upper row $X$ supplies its *own* arbitrary list of $J$ lower residues after seeing $p,t$ and all four true upper roots, hits of a lower tilted label cost at most
\[
                              L\sqrt{J n^5 T}. \tag{5}
\]
For each $X$, the lower mass hit is $\le\sqrt J\|N^{(2)}_{t,p,\bmod p}\|_2$. Sum over $\le N_t$ true upper rows per $t,p$, then Cauchy over groups using $\sum_{t,p} N_t^2\le LT$ and the $Ln^5$ compressed budget. For **integer** labels the same price is $L\sqrt{J n^4T}$ without native injection. Consequently a fixed-power excess on these original records cannot be explained by a short menu on the full opposite four-slot row. Ratios to a thin selected weight must still use its true lower, not replace full $T$ in (5) by selected mass.

[Physical regression](https://github.com/Su-long-ai/math/blob/e8821acabf1c3f2d64c04e3715f725848ed9b1ed/experiments/original-native-adaptive-tilted-gap-operators.js) checks 18 sparse signed fixtures, 6 genuine nonzero-score zero-norm pairs, the exact Fourier ledger, and 4,133 true marked hits of varying $t,p$ permutation graphs over 1,152 tagged cases. No candidate relation or sparse menu covering the unrestricted remaining octets is supplied.

**Elementary comparison for one modular forecast.** On the proper nonzero-lag native chart, each *individual* intersection with one residue supplied after the entire opposite quartet is also bounded by $L n$ partner quartets directly: at most $n$ chords with that residue by the two-slot injection, and the remaining exact binary score has $L$ actual representations unless it is zero. In the zero case the exposed chord has score $t\ne0$ ($L$ choices) and the other has $O_f(n)$ choices. Thus for $J$ residues use the better of (5) and $LJn^5$. This elementary direct argument does not give the tilted integer $\ell^2$ ledger, row-specific signed contractions, the $M/G$ large-gcd improvement, or the sharper $1+M/p$ compression at small height.
