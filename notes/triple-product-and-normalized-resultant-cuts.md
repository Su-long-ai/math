# Predicting a signed ordinary sum and bounding normalized-resultant bands

Work with pure cubes and $A\subset[1,M]\cap\mathbb Z$, $n=|A|$. These are two independent mixed-cut mechanisms. No claim is made that a collision must meet either condition.

## 1. A product obstruction predicts a signed ordinary sum

Let $X_i=\epsilon_i x_i$ for $x_i\in A$, $\epsilon_i\in\{-1,1\}$ and $i=1,2,3$, and set
$$
  C=X_1^3+X_2^3+X_3^3,\quad S=X_1+X_2+X_3,\quad
  \Pi=X_1X_2X_3,\quad \Gamma=(X_1+X_2)(X_1+X_3)(X_2+X_3).
$$
Impose $\Gamma\ne0$, automatic when the actual roots are all distinct. Knowing $C,S$ gives only divisor-many signed triples: $S^3-C=3\Gamma$, and three ordered signed factors determine $X_1,X_2,X_3$.

A different identity is
$$
 C-3\Pi=S\,(X_1^2+X_2^2+X_3^2-X_1X_2-X_1X_3-X_2X_3).
$$
Suppose $C$ is known and an integer $B$ of polynomial size in $M$ is prescribed **without seeing the three unknown roots**, with $B\ne C$. The cut
$$
 S=0\qquad\text{or}\qquad
 S\ne0,\qquad \frac{|S|}{\gcd(|S|,|3\Pi-B|)}\le J
$$
allows only $O_\eta(M^\eta J)$ triples for $J\ge1$. Indeed for $S\ne0$, $g=\gcd(|S|,|3\Pi-B|)$ divides $C-B$ by the identity. Thus $S$ is a signed divisor $g$ of $C-B$ times an integer of magnitude at most $J$. For each of these sums the first factorization gives divisor-many lifts. The case $S=0$ is one specified sum and obeys the same factorization. At $J=1$ the condition is the congruence $3\Pi\equiv B\bmod S$, not equality of the products. The exclusion $B=C$ is essential: that congruence would be automatic.

For example, in a three-against-three cubic equality, take $B$ to be three times the product of the known signed triple (or orient it to have the same cube sum as the unknown one). The assumption $C\ne B$ holds if the known roots are all distinct and all positive, by the displayed quadratic form. The two ordinary sums need not agree, and the unknown roots may have three different residues modulo their sum.

## 2. Pair-sum products give another modulus, with singular primes included

Suppose $d$ is a divisor of a nonzero, polynomial-size integer known from the visible endpoints, and require $d\mid\Gamma$. Then $S^3\equiv C\bmod d$. The following effective modulus is sufficient to count the possible $S$'s, with no common unit square condition on the unknown roots.

For $p^e\Vert d$, put $a=v_p(C)$, with $a=\infty$ if $C=0$. If $a\ge e$, one has $S\equiv0\bmod p^{\lceil e/3\rceil}$; take $p^{\lceil e/3\rceil}$ as the effective factor. If $a<e$, there are no solutions unless $a=3b$ for some $b\ge0$. In this case write $S=p^b U$, reducing to a unit cube-root congruence modulo $p^{e-3b}$. There are at most three unit cube roots: the kernel of cubing in the units modulo an odd prime power has order at most three, and in the units modulo a power of two it has order one. Hence there are at most three classes of $S\bmod p^{e-2b}$; this is the effective factor for this prime. Let $d_{\rm eff}$ be the product of these factors (conflicting valuations mean the fibre is empty). The Chinese remainder theorem gives at most $3^{\omega(d)}$ classes modulo $d_{\rm eff}$. Since $|S|\le3M$, after enumerating the divisor-many allowed $d$'s whose effective modulus is at least $D_*$, this predicts
$$
 O_\eta\bigl(M^\eta(1+M/D_*)\bigr)
$$
possible sums and the same bound on all lifts. Powers of 2 and 3 are allowed. In particular an unknown **squarefree** divisor $d\ge M$ of both the known invariant and $\Gamma$ suffices, with no restriction on $C$ being a unit. A natural choice of known invariant is the pair-sum product of a known triple. The common factors may occupy different pair sums; neither triple need be locally of one common signed ratio.

**Mixed use.** Fix any five of the eight genuine endpoints of a scalar cubic collision. They fix the signed cubic sum of the remaining triple. In Section 1, choosing one $B$ as a function of those five gives $O_\eta(M^\eta J n^5)$ for the resulting branch. Section 2 gives $O_\eta(M^\eta(1+M/D_*)n^5)$, independently of the orientations of the remaining slots. Both have target scale for respectively subpower $J$ and $D_*\ge M^{1-o(1)}$. More generally these are two interchangeable prediction mechanisms in the [two-triangle counting rule](primitive-rectangle-packing-and-planar-cut.md#saving-from-two-predictable-triangle-ordinary-defects): start with three known roots and, before the second unknown triple, choose one further root. The products of the two prediction losses multiply and the base cost is $n^4$ rather than $n^5$. There is no condition that the moduli or the product constants agree between the triangles.

## 3. A thick normalized band in the resultant plane

For a four-point block let $(h,q,\ell,R)$ denote the usual ordinary, square and cubic defects and cross resultant, with $12R=h^4+3q^2-4\ell h$. We work with true blocks $R\ne0$. For every prescribed $(h,q,\ell)$ there are divisor-many such blocks, by [the fixed resultant shape count](fixed-resultant-shapes.md). All allowed shifts and parameters below may depend on the full first block.

Here is the necessary norm lemma: for a fixed rational $\lambda=m/(4k)$ with polynomial-size integers $m,k$, $k\ge1$, there are only $O_\eta(M^\eta)$ integer pairs in the ambient polynomial-size ranges with $H\ne0$ and
$$
       \frac{H^4+3Q^2}{4H}=\lambda.
       \tag{4}
$$
If $m=0$ there are no points. Otherwise put $H=\sigma r f^2$, where $\sigma=\pm1,\ r>0$ squarefree and $f>0$. Multiply $k(H^4+3Q^2)=mH$ by $k$; this gives $f^2\mid3(kQ)^2$, hence $f\mid kQ$ even at 3. Divide the square-norm equation by $f^2$:
$$
          (k r^2 f^3)^2+3(kQ/f)^2 = m k\,\sigma r.
$$
The right hand side is positive. For a prime $p\mid r$, $p\ne3$, reducing modulo $p$ gives $p\mid kQ/f$, and then comparing modulo $p^2$ gives $p\mid mk$. Thus $r\mid3|mk|$. For each divisor $r$ and sign, the standard divisor bound for representations as $X^2+3Y^2$ holds by factorization of $X+Y\sqrt{-3}$ in the Eisenstein integers. More explicitly, in the Eisenstein maximal order there are six units; over a split prime to exponent $j$ there are $j+1$ allocations of its exponent between the conjugate factors, and over an inert or ramified prime at most one. This gives at most $6\tau(|mk|r)$ representations. The positive first coordinate $k r^2 f^3$ fixes $f$, and the second fixes $Q$. This proves (4) with constants uniform for each fixed polynomial height bound.

**Adaptive bands.** For each first block prescribe integer shifts $h_0,q_0$ of polynomial size, a real center $\lambda_0$, a width $B\ge0$, and a denominator bound $K\ge1$. Let a partner at the same cubic level satisfy $H=h'-h_0\ne0,\ Q=q'-q_0$ and
$$
        \left|\frac{H^4+3Q^2}{4H}-\lambda_0\right|\le B,
        \qquad
        \operatorname{den}\!\left(\frac{H^4+3Q^2}{4H}\right)\le K .
$$
Here $\operatorname{den}$ is the positive denominator in lowest terms. There are $O(K+BK^2)$ possible rationals: for each denominator $k\le K$, the allowed numerator interval contains $O(1+Bk)$ integers. Their heights may be assumed polynomial in $M$, since only attained labels matter and the denominator then divides $4H$. With (4) and the fixed projected shape bound, the total mixed count is
$$
             O_\eta\bigl(M^\eta(K+BK^2)n^4\bigr).
$$
Thus $K+BK^2\ll n$ suffices. If the possible denominators lie in a divisor-size list, replace $K+BK^2$ by $M^\eta(1+BK)$. A prescribed exact rational label instead costs $O_\eta(M^\eta n^4)$.

When $h_0=q_0=0$, the normalized label is $\ell+3R'/h'$. In particular, at $h,h'\ne0$ the band $|R'/h'-R/h|\le B$ with denominator of $R'/h'$ bounded by $K$ has the corresponding estimate up to constants. It includes true resultant off-diagonals and need not force $|R'-R|$ small: normalization compares slopes, not absolute resultant values. The denominator condition is indispensable to this proof. It is not a claim that the actual residual is supported on such bands.

### The unshifted normalized band does not cover all re-splits

The [earlier all-long primitive eight-point identity](length-ratio-mixed-energy.md#a-primitive-long-witness-outside-the-large-gcd-and-near-ratio-cuts) also escapes the unshifted low-denominator $R/h$ comparison in every one of its 36 two-versus-two re-splits. Its positive-side roots are $12x+1,x-8,x+8,12x-1$, and its negative-side roots are $9x+2,9x-2,10x+2,10x-2$. In each split let $h,R$ be the first block's quantities and $h_2,R_2$ the second block's *before* reversing its sides. Reversal gives a common cubic defect, changes $h_2$ to $-h_2$, and does not change $R_2$. For all the splits, both ordinary defects have nonzero linear leading term; both pairs $(h,R),(h_2,R_2)$ have a nonzero signed integer polynomial resultant. Finally the unshifted separation numerator $R h_2+R_2 h$ has degree five with nonzero leading coefficient in every split, so the normalized separation is of order $M^3$ as $x\to\infty$. The fixed resultants imply the reduced denominators of both quotients are of order $M$, even after $x=s^2$ and Sidon padding to $n\asymp\sqrt M$. The short exact [coefficient certificate](../experiments/normalized_resultant_witness_checks.py) enumerates these 36 polynomial choices using integer resultants. This does not test every adaptive shifted band, and does not violate the conjectural energy bound.
