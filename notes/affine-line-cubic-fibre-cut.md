# An exact target-scale cut for affine lines in cubic levels

There are genuine nonzero four-root cubic levels containing rational affine lines of nondegenerate blocks. Nevertheless, the contribution of **all pairs of blocks on such a line**, summed over all levels and all directions, is at most the target. This removes only the line stratum; two blocks of equal value do not generally determine a line *contained* in the level hypersurface.

Let $A\subset[1,M]\cap\mathbb Z$, $n=|A|$, and put
$$
P(X)=\alpha X^3+\beta X^2+\gamma X+\delta,\qquad \alpha\ne0,
\qquad \Phi(x)=P(x_1)+P(x_2)-P(x_3)-P(x_4).
$$
Count ordered $(x,x')\in A^4\times A^4$ with both blocks nondegenerate (their opposite-sign coordinates do not agree), such that
$$
                 \Phi(x+t(x'-x)) \textrm{ is constant in }t .
$$
Their number is
$$
                        \boxed{O_{P,\eta}(M^\eta n^5).} \tag{1}
$$
For the pure cube there is no need to fix the common level, its resultant, or its length. For a general cubic the off-centre reflection degeneracy is included in (1), with separate counting below.

## 1. Reduction to four nonzero directions

The case $x=x'$ costs at most $n^4$. In general use the affine depressed coordinates $z_i=3\alpha x_i+\beta$, with $z'_i$ analogously, $v_i=z'_i-z_i$, and write $\epsilon=(+1,+1,-1,-1)$. The identity from [the bilinear sieve note](bilinear-power-class-sieve.md) reduces the line condition to
$$
 \sum_i\epsilon_i v_i^3=0,\qquad
 \sum_i\epsilon_i z_i v_i^2=0,\qquad
 3\sum_i\epsilon_i z_i^2 v_i+C_1\sum_i\epsilon_i v_i=0.
 \tag{2}
$$

If exactly one direction is nonzero, the first equation is impossible. If exactly three are nonzero, the same equation is impossible by integer Fermat exponent three. With just two nonzero directions $i,j$, the first means either equal directions with opposite signs $\epsilon_i=-\epsilon_j$, or opposite directions with the same sign. In the former case the second equation forces $z_i=z_j$ and hence crossed endpoints, forbidden. In the latter it forces $z_i=-z_j$. For positive pure-cube roots this is impossible, but for a general $P$ it is a genuine off-centre reflection family (the two moving same-sign roots have sum $-2\beta/(3\alpha)$ before and after). It costs at most $n^4$: choose the stationary two coordinates and one moving coordinate in each block; reflection determines the remaining two. No bound on the middle of the interval is assumed.

It remains to count directions with all four $v_i\ne0$. The first equation in (2) implies two of the four real nonzero quantities $\epsilon_i v_i^3$ have the same sign. Choose such a pair as positions 3 and 4 for the counting argument, permuting the sign list and summing over a bounded number of choices. Thus
$$
                      \epsilon_3 v_3^3+\epsilon_4 v_4^3\ne0. \tag{3}
$$

## 2. A cubic direction test plus two exact endpoint equations

Choose the actual two ordered endpoint pairs for positions 1 and 2; they supply $z_1,z_2,v_1,v_2$, with at most $n^4$ choices. For position 3 keep **only** the unweighted direction $v_3$ from the actual nonzero difference set $D=\{3\alpha(a-b):a,b\in A,\ a\ne b\}$, whose size is $d\le n^2$. Do not choose a third base root from $A$ at this step.

For these choices $v_4$ is forced by the first equation of (2) if it exists. As necessary condition,
$$
                 (\epsilon_1v_1^3+\epsilon_2v_2^3)+\epsilon_3v_3^3
$$
is a nonzero signed perfect cube. Feed this into the [weighted bilinear power-class sieve](bilinear-power-class-sieve.md) with exponent three. In its first factor, the sample value is $\epsilon_1v_1^3+\epsilon_2v_2^3$ including the actual two endpoint-pair multiplicities; in the second factor each $\epsilon_3v_3^3$ occurs once. The second factor has mass and equality count $d$. Let $w(v)$ be the number of ordered root pairs with difference $v$ in depressed coordinates and $f(\theta)=\sum_{v\ne0}w(v)e(\theta v^3)$, where $e(t)=e^{2\pi it}$. The first factor has mass at most $n^4$ and equality count $\int|f|^4$, independent of signs. By the weighted fourth moment of [Hughes--Wooley, (4.1)](https://arxiv.org/abs/1911.12262),
$$
     \int|f|^4\ll_{P,\eta} M^\eta\left(\sum_v w(v)^2\right)^2
     \ll_{P,\eta} M^\eta n^6,
$$
since $\sum w\le n^2$ and $w(v)\le n$. Thus the sieve gives
$$
        O_{P,\eta}\big(M^\eta(n^4\sqrt d+d n^3)\big)
           =O_{P,\eta}(M^\eta n^5)
$$
candidate choices. This still uses actual source multiplicities and no ordinary Sidon assumption.

Now the second equation in (2) solves linearly for $z_4$ in terms of $z_3$; the third becomes a genuine quadratic in $z_3$. Its quadratic coefficient (ignoring the common factor 3) is
$$
 \epsilon_3 v_3+\epsilon_4\frac{v_3^4}{v_4^3}
   =\frac{\epsilon_3\epsilon_4 v_3}{v_4^3}
              (\epsilon_3 v_3^3+\epsilon_4 v_4^3)\ne0 .
$$
Hence at most two candidate missing coordinate pairs per choice, and all original roots and their membership can then be recovered from the affine lift. This proves (1). Giving a multiplicity to the missing $v_3$ at the sieve stage instead of completing its base afterwards would lose the crucial factor in general.

## 3. A separate exact invariant and examples (pure cubes only)

For a pure-cube nondegenerate line with all four directions nonzero and common level $\ell\ne0$, put $r_i=x_i/v_i$ and $c_i=\epsilon_i v_i^3$, reverting to the actual root coordinates. Expanding the cubic gives $\sum c_i r_i^j=0$ for $j=0,1,2$ and $\sum c_i r_i^3=\ell$. If there were at most three distinct $r_i$, group and invert the three-row Vandermonde system so every grouped coefficient is zero, contradicting $\ell\ne0$. Thus all $r_i$ are distinct. Lagrange interpolation then gives
$$
  c_i=\frac{\ell}{\prod_{j\ne i}(r_i-r_j)},\qquad
  (\textstyle\prod_i v_i)^3=\frac{\ell^4}{\prod_{i<j}(r_i-r_j)^2}.
$$
In particular the direction product is a rational square. This gives a joint condition beyond the existence of a fourth cubic direction, but was not needed for the count. If $\ell=0$, Vandermonde of orders zero through three forces the coefficients of every $r$-group to cancel; either all four ratios coincide (a ray through the origin), or there is an exact opposite-side cancellation along the line (the positive-root nondegeneracy excludes this). There is no need to use this classification in (1).

A line with a nonzero level really can occur. For integers $a,b>0$ with $a\ne b$ and nonzero even $u$, choose $s$ of suitable parity and take
$$
 x_1=(a s+b^2u)/2,\quad x_2=(b s-a^2u)/2,
 \quad x_3=(a s-b^2u)/2,\quad x_4=(b s+a^2u)/2.
$$
At all sufficiently large $s$ the four positive roots are distinct, and their signed cube sum is $(b^6-a^6)u^3/4$, independent of $s$. Thus algebraic approaches to the full sparse fibre must count or remove such curves, not assume the fibre contains none.

## 4. Pointwise $M^\eta n$ for the entire pure-cube line stratum at nonzero level

The estimate (1) is a global pair count. For pure cubes there is also a **uniform count of the actual lines in each given nonzero level**. Let $\ell\ne0$, and count rational affine lines contained in the level and containing two different nondegenerate points of $[1,M]^4\cap\mathbb Z^4$. Then there are $O_\eta(M^\eta)$ such lines. In particular their union accounts for at most $O_\eta(M^\eta n)$ blocks in any $A^4$. No coprimality of the observations or of individual directions is needed.

Choose an integer point $x$ on a line and a primitive integer direction vector $v$ with $\max|v_i|\le M$ (divide an integer difference between two given points by its gcd). All four components are nonzero by the pure-cube argument in Section 1. Let $D_{ij}=x_i v_j-x_j v_i$, $r_i=x_i/v_i$, and $V=\prod_i v_i$. From Section 3 all $D_{ij}\ne0$, $V$ is a positive square, and
$$
 \epsilon_i\prod_{j\ne i}D_{ij}=\ell\prod_{j\ne i}v_j,
 \qquad
 \prod_{i<j}|D_{ij}|=\ell^2 V^{3/2}.\tag{4}
$$
The identity for a specified index follows by inserting the three denominators $v_i v_j$ in the Lagrange formula. The product follows by multiplying over $i$ and taking its positive square root. Neither identity depends on which point on the same line is used.

**Normalize the direction factors and the minors.** A prime can divide at most two of the $v_i$: it cannot divide all by primitiveness, and if exactly three were divisible, reducing the direction cubic equation modulo that prime would leave a single nonzero term. For each pair of positions define $g_{ij}\ge1$ by taking, for each prime dividing both slopes, its minimum exponent there. The six $g_{ij}$ are pairwise coprime. For each $i$ take the positive integer $q_i$ given by
$$
       |v_i|=q_i^2 G_i,\qquad G_i=\prod_{j\ne i}g_{ij}.
$$
These are integers since the sum of the at most two slope exponents of any prime is even. The $q_i$ are pairwise coprime (only the larger slope receives any unshared power); they need not be coprime to the $g_{ij}$. Write $\{k,l\}=\{1,2,3,4\}\setminus\{i,j\}$ and set
$$
        F_{ij}=\frac{D_{ij}}{q_k q_l g_{ij}g_{kl}^2} \in\mathbb Q^\times. \tag{5}
$$
For each fixed $i$, the product of the three normalization denominators incident to $i$ is exactly $\prod_{j\ne i}|v_j|$: each $q_j$ for $j\ne i$ occurs twice; each shared factor incident to $i$ occurs to exponent one, and each shared factor avoiding $i$ occurs to exponent two. Thus (4) gives the stronger normalized identities
$$
                       \prod_{j\ne i}|F_{ij}|=|\ell|\quad\text{for each }i .
\tag{6}
$$
In (6) each unordered $F$ can be given either orientation, since only absolute values are used. Multiplying the two vertex equations at $i,j$ and comparing with the two at $k,l$ shows that $|F_{ij}|=|F_{kl}|$ for every complementary pair of minors.

In fact every $F_{ij}$ is an **integer**. Fix a prime $p$ and choose a position $i$ of maximal slope valuation at $p$. At most two slopes are nonunits there, and any unshared half-power in the $q$'s is assigned to a slope of strictly larger valuation (if the two valuations tie neither receives any). So in a minor incident to $i$, the two complementary $q$'s and the complementary $g_{kl}$ are $p$-units. Its denominator in (5) has $p$-power exactly that of $g_{ij}$, which divides $D_{ij}=x_i v_j-x_j v_i$ directly. This proves $p$-integrality for the three incident minors, and the complementary equality proves it for the other three. This reasoning does not require $x_i$ to be a unit. Now (6) says that every $|F_{ij}|$ divides $|\ell|$. There are only $O_\eta(M^\eta)$ possibilities for the signed array, since $|\ell|\ll M^3$.

**Recover shared factors by a smooth diagonal cubic.** Put $Q=\prod_i q_i$ and $G=\prod_{i<j}g_{ij}$. The plane spanned by the vectors $(\sqrt{|v_i|}x_i)_i$ and $(\sqrt{|v_i|}v_i)_i$ is totally isotropic for the diagonal quadratic with coefficients $\epsilon_i\operatorname{sgn}(v_i)$, by the three vanishing line coefficients. There are two positive and two negative coefficients: their product is positive because $V>0$, and both signs must occur by the direction equation. Order the positive positions 1,2. Projection of the plane onto those two coordinates is an isomorphism; the other two coordinates are a real orthogonal linear map of the first two (the claim follows by comparing their Euclidean squared norms). Hence its minors $J_{ij}=\sqrt{|v_i v_j|}D_{ij}$ satisfy $J_{12}^2=J_{13}^2+J_{14}^2$: divide by $J_{12}^2$ and use the squared norm of the second column of that orthogonal map. Since
$$
 J_{ij}=Q\sqrt G\,(g_{ij}g_{kl})^{3/2}F_{ij},
$$
the three positive factors $b_1=g_{12}g_{34}$, $b_2=g_{13}g_{24}$, $b_3=g_{14}g_{23}$ satisfy
$$
                F_{12}^2 b_1^3=F_{13}^2 b_2^3+F_{14}^2 b_3^3.
$$
They are pairwise coprime and at most $G\le M^2$. For each fixed $F$, [Heath-Brown, *Counting Square-full Solutions to $x+y=z$*, Theorem 1.3](https://arxiv.org/abs/2601.07817) bounds primitive points on this smooth diagonal ternary cubic by $O_\eta(M^\eta)$, uniformly in the nonzero coefficients (clear denominators). One can also obtain the needed polynomial-height version directly from his Lemma 2.1 and [Tran's fixed-$m$ counting theorem](https://arxiv.org/abs/1605.07856): the cube-free part of the coefficient product gives the twist of rank $O(\omega(abc)+1)=o(\log M)$, so choose $m$ fixed sufficiently large for the prescribed exponent. Splitting each $b_i$ into its two $g$'s then costs divisor-many choices. No assumption of rank zero, a generic conductor, or a prescribed prime-free factorization is used.

**Recover directions by a second diagonal cubic.** For fixed $F,g$, use the *rational* scaled plane with basis $(q_i x_i)_i,(q_i v_i)_i$. Its six minors are
$$
                 q_i q_j D_{ij}=Q g_{ij}g_{kl}^2 F_{ij},
$$
known up to the common nonzero factor $Q$. Thus the plane itself is fixed. Its direction vector is $w_i=q_i v_i=\sigma_iG_i q_i^3$ with sign $\sigma_i$. As every minor is nonzero, using the first two coordinates of the plane expresses $w_3$ as a linear combination of $w_1,w_2$ with both coefficients nonzero (and similarly for $w_4$). This is a smooth diagonal ternary cubic relation on the positive, pairwise coprime coordinates $(q_1,q_2,q_3)$. Another application of the same uniform theorem bounds them by $O_\eta(M^\eta)$, and then $q_4$ is uniquely determined if it exists. The signs allow only a fixed factor.

Finally the now prescribed direction and six actual minors determine the line: for fixed nonzero $v$, the equation $x\wedge v=D$ determines $x$ modulo a multiple of $v$. Shrink the intermediate subpower exponents before multiplying the bounds. This proves the claimed uniform line count and hence the pointwise $M^\eta n$ contribution. It does **not** cover isolated points of the cubic level or show that arbitrary dense sparse-root fibres lie predominantly on such lines.

### A single point on a rational line already gives polynomial direction height

The two-point assumption above can be weakened to the existence of just **one** nondegenerate positive integer point in $[1,M]^4$. At such an $x$ with $\ell\ne0$, let $L(v)=\sum_i\epsilon_i x_i^2v_i$, $Q(v)=\sum_i\epsilon_i x_i v_i^2$, and $C(v)=\sum_i\epsilon_i v_i^3$. Any line direction lies in $L=0$, $Q=0$, $C=0$. The restriction of $Q$ to the plane $L=0$ in projective direction space is a smooth conic: the full quadratic is nondegenerate, the hyperplane is the orthogonal complement of $x$, and $Q(x)=\ell\ne0$. The restricted cubic does not vanish identically on this conic. To check this explicitly, solve $v_4=-w_1-w_2-w_3$, with $w_i=(\epsilon_i x_i^2/(\epsilon_4 x_4^2))v_i$ for $i\le3$. Put $S=w_1+w_2+w_3$. In these coordinates the two restrictions have forms
$$
     C=\sum_{i=1}^3 B_i w_i^3-\epsilon_4 S^3,
     \qquad Q=\sum_{i=1}^3 A_i w_i^2+\epsilon_4 x_4 S^2,
$$
where $A_i/(\epsilon_4 x_4)=(\epsilon_i/\epsilon_4)(x_4/x_i)^3$ and every $A_i\ne0$. If $C=Q\sum\lambda_i w_i$, comparison of the $w_i^2w_j$ coefficients for $i\ne j$ would give
$$
       (1+A_i/(\epsilon_4 x_4))\lambda_j+2\lambda_i=-3/x_4 .
$$
Nondegeneracy ensures $1+A_i/(\epsilon_4 x_4)\ne0$: vanishing would give an opposite-sign coincidence with $x_4$. Keeping $i$ fixed and comparing the two $j$'s shows that all $\lambda_i$ are equal. The $w_1w_2w_3$ coefficient then makes each $\lambda_i=-1/x_4$. Substituting back forces $A_i=0$, impossible. Thus the smooth conic and the cubic have a finite projective intersection.

Their equations have rational coefficients of polynomial height in $M$. In each affine coordinate patch the two-variable resultant in either coordinate, after clearing denominators, is a nonzero univariate polynomial of bounded degree and polynomial coefficient height. The two polynomials in the patch are coprime because there is no curve component; each coordinate of a rational intersection point is a rational root of its elimination polynomial (zero roots are harmless). The rational-root theorem bounds each coordinate height by a fixed power of $M$. Converting back to the four original slopes gives a primitive integer vector $v$ of polynomial height. Consequently the previous counting proof goes through with a larger polynomial bound for $g,q$ and with arbitrarily small intermediate exponents. The union of **all rational affine lines meeting the nondegenerate positive integer fibre**, including lines with only one such point, has $O_\eta(M^\eta n)$ blocks. Proving that this accounts for the generic fibre would still require a separate theorem; a finite set of six geometric directions through an integer point does not imply there is a rational direction.

For a fixed general cubic the same pointwise conclusion also holds on the line subfamily where the ordinary defect is constant along the line (the signed slope sum is zero), at a nonzero depressed level. Indeed the signed directions in depressed coordinates then satisfy both vanishing sum and vanishing cube sum, so some opposite pair cancels by the three pair-sum factorization of the cube of a sum; the remaining pair cancels as well. Write the primitive signed directions as $(a,-a,b,-b)$ up to a permutation. If the signed pair sums in the base are $H_a,H_b$ and their paired differences $D_a,D_b$, the quadratic and linear line coefficients yield $H_a=b^2u$, $H_b=-a^2u$, and $bD_a=aD_b$ (the latter when $u\ne0$). In the fixed depressed polynomial $z^3+C_1z$ the common level then obeys
$$
              4\ell_0=u(b^2-a^2)
                    \bigl(u^2(b^4+a^2b^2+a^4)+4C_1\bigr).
$$
For $\ell_0\ne0$, choose $u$ and $b^2-a^2$ as signed divisors, determine $a,b$ by factoring their difference of squares, and the pair-sum/difference equations determine the line. The two-moving directions previously handled by reflection have one fixed original positive pair sum and cost the corresponding simple pointwise count, by the nonexceptional two-root divisor bound for the stationary signed pair or its one $O(n)$ exceptional value. This argument is only for constant ordinary defect; it does not extend the full pointwise line result to a general shifted cubic with varying ordinary defect.

There is a small exact witness outside all rational affine lines. The nondegenerate point $x=(2,3,1,4)$ has level $-30$. Modulo 11 there is no projective direction satisfying $L(v)=Q(v)=C(v)=0$: [the exhaustive regression](../experiments/affine_line_and_integer_grid_witness.py) checks all $11^3+11^2+11+1=1464$ directions by normalizing the first nonzero coordinate to one. A rational direction would give a primitive integer vector and hence a projective solution modulo 11, which is impossible. Every positive dilation gives another such example because the three rational direction equations only scale. This is a counterexample to a universal rational-line covering premise, not to a cardinality bound for the isolated remainder.
