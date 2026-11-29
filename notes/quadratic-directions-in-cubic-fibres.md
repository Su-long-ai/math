# Directions of degree one and two in a nonzero cubic fibre

Let
$$
       X_\ell:\quad X_1^3+X_2^3-X_3^3-X_4^3=\ell T^3\subset\mathbb P^4,
       \qquad \ell\ne0.
$$
For $A\subset[1,M]\cap\mathbb Z$, $n=|A|$, the positive nondegenerate integral points $(x_1,x_2,x_3,x_4,1)$ at a nonzero level for which some line through the point in $X_\ell$ is defined over a field of degree at most two contribute **$O_\eta(M^\eta n)$ per level**. The remaining directions can all have degree six, even at a small actual integer point. This is an unconditional pointwise cut but not a proof of the full fibre or of the full eighth moment.

The line of degree two need not be rational and need not carry any other rational points. The proof first strengthens [the rational line count](affine-line-cubic-fibre-cut.md#4-pointwise-metan-for-the-entire-pure-cube-line-stratum-at-nonzero-level) to rational lines with small projective equations **without** requiring an integral point on them. This matters in the application.

## 1. Counting rational lines without an integer point

Fix a constant $C$ and $0<|\ell|\le 4M^3$. Consider an affine rational line in $X_\ell$ with a rational base point of coordinate heights $\le M^C$ and a nonzero primitive integer direction $v$ of height $\le M^C$. Here the height of a rational number is the maximum of the absolute numerator and positive denominator in lowest terms. There are $O_{C,\eta}(M^\eta)$ such lines, allowing even those without an integral point.

Lines with fewer than four nonzero slopes cost this already. With one or three active slopes the direction equation is impossible (Fermat exponent three); with two, the active signed coordinates cancel along the line by the quadratic and cubic line coefficients. The two stationary rational coordinates satisfy a signed binary cube equation with value $\ell$. Clear their denominators and apply [the uniform diagonal ternary cubic theorem](https://arxiv.org/abs/2601.07817) to the primitive projective triple of polynomial height. This determines the two constants and hence the line. At infinity $T=0$ there are only three rational lines, corresponding to the three pairings of signed coordinates into cancelling pairs. For example choose one basis direction with every coordinate not identically zero nonzero. The Vandermonde identities of orders zero to three from [the affine line note](affine-line-cubic-fibre-cut.md#3-a-separate-exact-invariant-and-examples-pure-cubes-only), now with cube level zero, show that the rational ratios must occur in blocks with group coefficients cancelling: the one-group case gives only a projective point, and a singleton group is impossible. If one coordinate is identically zero, Fermat for three cubes rules out three remaining nonzero forms, again leaving at most a projective point.

Now let all four slopes be nonzero, with signed cube coefficients $\epsilon=(1,1,-1,-1)$, and let $x$ be a rational base point. The Lagrange and direction formulas from the [line proof](affine-line-cubic-fibre-cut.md#4-pointwise-metan-for-the-entire-pure-cube-line-stratum-at-nonzero-level) do not assume an integer base point. In particular $r_i=x_i/v_i$ are distinct, $D_{ij}=x_i v_j-x_j v_i$ are nonzero, $\prod_i v_i$ is a positive integer square, and
$$
       \epsilon_i\prod_{j\ne i} D_{ij}=\ell\prod_{j\ne i}v_j .
\tag{1}
$$
Normalize $|v_i|=q_i^2\prod_{j\ne i}g_{ij}$ as before: each prime divides at most two slopes; if it divides two, put its shared minimum exponent in $g_{ij}$ and its residual half-exponent in the $q$ of the larger slope, and if it divides one put the full half-exponent in that $q$. Then the six $g$'s are pairwise coprime, the $q_i$ are pairwise coprime, and $F_{ij}=D_{ij}/(q_kq_lg_{ij}g_{kl}^2)$ for complementary pairs obey the vertex identity
$$
          \prod_{j\ne i}|F_{ij}|=|\ell|,qquad
          |F_{ij}|=|F_{kl}|.
\tag{2}
$$
These normalized minors may now be rational with denominators.

### Which denominator pattern can occur

Fix a prime $p$. Write $u=v_p(\ell)\ge0$, $e_i=v_p(v_i)$ and $w_{ij}=v_p(r_i-r_j)$. By (1),
$$
           \sum_{j\ne i} w_{ij}=u-3e_i.
\tag{3}
$$
If some normalized minor has negative $p$-valuation, complement it if necessary so that it is incident to a position $i$ with maximal $e_i$. Its normalization denominator then has $p$-valuation $\min(e_i,e_j)$, by construction of the $g$'s and $q$'s. Thus $w_{ij}+e_i$ is negative, and $m=\min_{i<j}w_{ij}<-\max e_i$.

Partition the four distinct ratios by the equivalence relation $w_{ij}>m$ (and equality of indices). At least two clusters occur and the ultrametric inequality applies over $\mathbb Q_p$. A singleton would have row sum $3m<u-3e_i$, violating (3). Therefore there are exactly two clusters of two. Each pair within a cluster has equal row sums (the two cross valuations are $m$), hence equal exponent $e_i$. Since there are at least two unit slopes, one cluster is all units and the other has a common exponent $e\ge0$; if all are units, choose either as the latter. Write $m=-e-s$ with $s>0$. Internal valuations of $r_i-r_j$ in the two clusters are respectively $u-3e-2m$ and $u-2m$ by (3). At this prime the $q_i$ are all units; any shared factor belongs to the one internal pair of slope exponent $e$. It follows that the two *internal* normalized minors have valuation $u+2s$, and the four crossing ones have valuation $-s$. This conclusion does not assume any $r_i$ is a $p$-adic integer.

### Remove the denominators inside the diagonal cubic

Reorder the four positions as in the line proof so that indices 1,2 are the two positive coefficients of the split quadratic form $\operatorname{diag}(\epsilon_i\operatorname{sgn}v_i)$. Let $f=(|F_{12}|,|F_{13}|,|F_{14}|)$ and $b=(g_{12}g_{34},g_{13}g_{24},g_{14}g_{23})$. The orthogonal-plane identity is
$$
                   f_1^2 b_1^3=f_2^2 b_2^3+f_3^2 b_3^3.
\tag{4}
$$
The $b_i$ are positive and pairwise coprime. Use positive rational/integer labels
$$
                      f_i=\lambda d_i a_i^3,
\tag{5}
$$
defined prime by prime. At a prime with no negative $f$-valuation, use $\lambda$ of exponent zero, $a_i$ exponents zero, and simply put all the $f_i$ valuations into $d_i$. They sum to $u$. At a prime with negative valuation, the three $f$-valuations are a permutation of $(u+2s,-s,-s)$. Put exponent $-s$ in $\lambda$; in the one singled-out position put exponent $u\bmod3$ in $d_i$ and $s+\lfloor u/3\rfloor$ in $a_i$. Leave the other two positions unchanged. Thus each $d_i$ divides $|\ell|$. Crucially, the singled-out position is also the **only** one whose $b_i$ can contain this prime, because shared slopes at this prime are precisely an internal pair. Therefore $B_i=b_i a_i^2$ are still pairwise coprime.

The original rational point and direction have polynomial height, hence so do the $F$'s and every $a_i$, since their growth outside $\ell$ is bounded by the product of the negative denominators from (5). Thus $B_i$ have polynomial height. Equation (4) becomes
$$
                 d_1^2 B_1^3=d_2^2 B_2^3+d_3^2 B_3^3.
\tag{6}
$$
Choose the $d_i$ from divisors and use the same uniform primitive diagonal-cubic bound as before to count the $B_i$. Each $B_i$ yields divisor-many choices of $(b_i,a_i)$, and $(f_1 f_2 f_3)=|\ell|$ determines the remaining positive $\lambda$, if it exists. Complements and signs supply all $F_{ij}$, and the $b_i$ give the $g_{ij}$ up to divisor-many choices. No prime outside $\ell$ is being enumerated as a free denominator: it has been absorbed into the primitive unknowns $B_i$ of (6).

Finally recover the $q_i$ and the line by the **second** diagonal cubic of the line proof: the plane with basis $(q_i x_i)_i,(q_i v_i)_i$ has known minors up to common scaling; one of its nontrivial linear relations yields a smooth ternary diagonal cubic on $(q_1,q_2,q_3)$, and $q_4$ is unique if it exists. The six actual minors and $v$ determine the line. This proves the polynomial-height line count.

## 2. Convert conjugate lines into a rational residual line

At a nondegenerate positive integer point the direction conic and cubic intersect in a finite degree-six scheme of polynomial coefficient height by [the tangent calculation](affine-line-cubic-fibre-cut.md#a-single-point-on-a-rational-line-already-gives-polynomial-direction-height). Suppose one direction is quadratic irrational. The original line and its distinct quadratic Galois conjugate span a rational projective plane $\Pi$ through the point. Their lines are different and both lie on the cubic. Its plane equation therefore factors into the two lines and a third **rational line** $L$ (possibly at infinity). The plane cannot lie entirely in the smooth cubic threefold: in coordinates where a contained plane is $X_3=X_4=0$, the partial derivatives along the plane vanish and the two transverse partial derivatives are homogeneous quadrics, which have a common projective zero over $\mathbb C$ and would make the threefold singular. The rational third line is different from each of the conjugate lines. Thus in the projection from $L$ the point is the distinct-pair node of the residual conic.

All data of $L$ have polynomial height. Indeed take an affine patch of the conic-cubic direction intersection and use the two elimination polynomials of bounded degree and polynomial coefficient height. Integer polynomial root bounds (equivalently the standard polynomial bound for root Weil heights in terms of the coefficient maximum) give height $M^{O(1)}$ for each algebraic direction coordinate. If $\omega$ is a degree-two coordinate, express the direction as $a+b\omega$, with rational $a_i,b_i$ recovered from conjugate differences and hence of polynomial height as well. In the rational plane direction basis $a,b$, the restricted equation is
$$
                Q(s,t)(3T+L_0(s,t))
$$
for a nonzero rational quadratic $Q$ and rational linear $L_0$, since both conjugate distinct direction lines vanish in $Q$ and in the homogeneous cubic part. This identity follows by expanding about the given integral point; the linear term in the affine directions vanishes by tangency. Find the two coefficients of $L_0$ by comparing the bounded-degree polynomial coefficients; their heights are polynomial. The third line is $3T+L_0=0$ in the rational plane, so either it is at infinity, or one can choose a rational affine base and a primitive direction of polynomial height. Section 1 counts all possibilities uniformly.

## 3. At most a bounded number times $n$ nodes for a fixed rational line

Fix any one of the counted rational lines $L$ on $X_\ell$. Put it at $y_0=y_1=y_2=0$ in projective coordinates $(u_0,u_1,y_0,y_1,y_2)$. For a plane through $L$ choose its base point $y=(y_0:y_1:y_2)$. Its cubic restriction, after taking off $L$, is a conic in $(u_0,u_1,s)$, with symmetric matrix
$$
       H(y)=\begin{pmatrix}L_{00}(y)&L_{01}(y)&Q_0(y)\\
                             L_{01}(y)&L_{11}(y)&Q_1(y)\\
                             Q_0(y)&Q_1(y)&C_0(y)\end{pmatrix},
$$
where $L$-entries are linear, $Q$-entries quadratic and $C_0$ cubic. This is the usual [projection-from-a-line conic bundle of a smooth cubic threefold](https://arxiv.org/abs/1510.08891), with nonzero plane quintic discriminant $\det H=0$. Nonvanishing also follows from generic smoothness in characteristic zero for the projection morphism from the blow-up of the smooth threefold along the line, whose general fibre is this conic.

If the conic has rank two and its node is outside $L$, the third coordinate $s$ of its kernel vector is nonzero. Since the adjugate of a rank-two symmetric matrix is a nonzero multiple of the square of a kernel vector, its third column gives a kernel vector (its last entry is nonzero). Mapping back gives coordinates $(u_0,u_1,s y_0,s y_1,s y_2)$ all homogeneous of degree three in $y$. Composing with the fixed projective coordinate change retains this degree, and on any irreducible plane-discriminant component the image is either a point or a curve. In the second case, choose one original affine coordinate that is nonconstant on the image. Prescribing it to be any of the $n$ values in $A$ gives a cubic equation in $y$, not identically zero on that component, so by Bézout there are at most $3\deg D_i$ such parameters. Every parameter has a unique node outside $L$. Summing the component degrees (at most five) and allowing the finitely many constant images gives $O(n)$ desired integer nodes. Points on the counted rational line itself already satisfy the line cut. This proves the full degree-at-most-two statement on the directional stratum.

## 4. The higher-degree frontier is real

At the positive nondegenerate point $(2,3,1,4)$ of level $-30$, the projective tangent conic/cubic direction scheme has no point with first coordinate zero even modulo $43$. In the patch $v_1=1$, eliminate the fourth direction using tangency and eliminate the third by the conic/cubic resultant. Up to nonzero constant the resulting polynomial in $u=v_2$ is
$$
 173641u^6-329004u^5+733995u^4-711480u^3+721035u^2-301644u+159201.
$$
It remains irreducible of degree six modulo $43$. Thus any algebraic line direction at this integer point has degree at least six (and the degree-six Bézout bound gives exactly six). This witness, checked by [an exact regression](../experiments/cubic_direction_degree_checks.py), blocks unconditional coverage by degree one or two. It does not rule out a different bound for the generic high-degree remainder. No statement about off-line level heights, general fixed cubics with lower-order terms, or arbitrary fibre closure is made here.

## 5. A target-scale cut for pairs on a common rational conic

At nonzero pure-cube levels, the number of ordered pairs of distinct positive nondegenerate blocks in $A^4$ lying on a common geometrically integral rational conic contained in their level, summed over all levels and conics, is
$$
                         O_\eta(M^\eta n^5).
$$
No third actual integral point on the conic is assumed. This differs from Section 3, which controlled the singular residual conic attached to one point.

Every integral conic spans a rational plane. The plane section consists of the conic and a residual rational line $L$. If a pair lies on its own secant line contained in $X_\ell$, it is already counted by [the affine-line pair bound](affine-line-cubic-fibre-cut.md). Otherwise the secant of two integer blocks $x,x'$ has a third intersection $R$ with $X_\ell$, rational and of polynomial height (including at infinity and allowing intersection multiplicities). Indeed restrict the homogeneous cubic to the secant and divide out the two already known linear factors. If the two blocks are both outside $L$, this third point lies on $L$: the projective secant and $L$ intersect in their plane, and the intersection cannot be either block. If $x$ or $x'$ belongs to $L$, then $L$ is a rational line through a nondegenerate integer point, and already has polynomial height. Quadratic conics through points on the residual line are not assumed to be absent.

We need the following slight enlargement of the tangent-height fact: **every rational line of a diagonal cubic threefold through a rational point of polynomial height with at least three nonzero homogeneous coordinates has polynomial height**. To prove it, write the diagonal coefficients as $\lambda_0,\dots,\lambda_4\ne0$ and choose one nonzero coordinate as affine chart, rescaling that coordinate to $1$. The direction equations are a hyperplane, a quadratic and a cubic exactly as in the earlier tangent calculation. Among the four affine base coordinates let $m$ be the number of nonzero ones. Their quadratic form is nondegenerate, and its value at the affine point is the negative of the chart coefficient, nonzero. On the active hyperplane its restriction has rank $m-1$. If $m=2$ or $3$, the projective direction conic is a double line or two distinct lines, in each case independent of the zero base coordinates. The direction cubic retains the cube of a free zero-base coordinate with nonzero coefficient; it cannot vanish identically on any of these line components. Thus the scheme is finite.

If $m=4$, choose the eliminated direction index $h$ so that among the other three nonzero values $\lambda_i r_i^3$ at most one equals $-\lambda_h r_h^3$. Such an index exists: if each active index had at least two opposites, the four values would be two copies each of $c$ and $-c$, contradicting their nonzero sum. Substitute $v_h=-\sum w_i$ as in the tangent calculation. The ratios of the pure quadratic coefficients to the coefficient of $(\sum w_i)^2$ are $\lambda_h r_h^3/(\lambda_i r_i^3)$. At least two of these ratios plus one are nonzero, so the mixed coefficient comparison forces all three coefficients of a putative linear quotient of the cubic by the conic to coincide; the triple mixed term and a repeated mixed term then force a zero pure quadratic coefficient, impossible. Thus here too the scheme is finite. Bounded-degree resultants and the rational-root theorem bound the heights of its rational directions in any affine patch. Returning to the original projective coordinates gives the desired polynomial line height.

The points $R$ not covered by that height argument have only two nonzero homogeneous coordinates (one is impossible). There are only a bounded number on a diagonal cubic: choose the two positions and solve one cube ratio. For each such fixed $R$ there are at most $n^4$ first blocks, and the secant $xR$ gives at most one second block apart from $x,R$, unless it lies in the threefold (already treated). None of the positive blocks equals a two-support point.

In all other cases $L$ is one of the $O_\eta(M^\eta)$ rational lines of polynomial height at that fixed level. With the first block $x$ outside $L$, the plane $\langle x,L\rangle$ is unique, and so is its residual conic. A nonconstant affine coordinate projection on the conic leaves at most two points over each coordinate value, hence at most $2n$ choices of the second block in $A^4$. If just one block lies on $L$, swap the two, at bounded cost. If they both do, apply the line estimate. Finally sum over all first blocks (each already fixes its level). This proves the target-scale cut.

It still leaves actual pairs not lying on any common rational conic. For instance the endpoint-disjoint blocks $(1,2,3,4)$ and $(8,12,5,13)$ have the same level $-82$. Their secant is not contained and has third intersection with affine coordinates $(-603/202,-373/101,188/101,-227/202)$. The two endpoints and this third point reduce to $(1,2,3,4)$, $(8,12,5,13)$ and $(1,2,3,4)$ modulo 23, respectively. The exact test of projective directions rules out a line at the first and third points modulo 23 and at the second point modulo 19. In particular there is no rational residual line through any secant intersection, so a rational conic meeting both blocks cannot exist. The [regression](../experiments/cubic_direction_degree_checks.py) verifies each required direction check. This is a finite example, not a lower bound for the frequency of such pairs.

## 6. The same target for nontangent secants whose third point has low-degree directions

Let two distinct actual blocks $x,x'$ in a nonzero fibre have secant not contained in $X_\ell$ and with three distinct intersection points. Suppose its rational third intersection $R$ has a line defined over an extension of degree at most two, **whether or not that line is rational**. These pairs also contribute $O_\eta(M^\eta n^5)$ in total. When the line is rational, use the bounded-height count and residual-conic argument above. With a quadratic direction, apply the same conjugate construction at $R$ instead of at a positive block. If $R$ has only two nonzero homogeneous coordinates there are only finitely many choices and the earlier direct secant bound applies. Otherwise the tangent scheme is finite by the support check from Section 5, and the algebraic root height argument in Section 2 supplies a polynomial-height rational residual line. Thus $R$ lies in the rank-two node locus of some counted line $L$.

For fixed $x$, the third-point operation on lines through $x$ is a quadratic rational map on the cubic. In homogeneous coordinates, write $F(sx+tR)=st(s B_1(R)+t B_2(R))$, where $B_1$ is linear and $B_2$ quadratic in $R$. The other point is represented by
$$
                  x'=B_2(R)x-B_1(R)R .
$$
It is defined at all configurations under consideration. The node map from the plane quintic of $L$ is of degree three in its plane coordinates, so its composition with this quadratic map has degree at most six. A nonconstant coordinate on any image component, set equal to one of the $n$ allowed roots, therefore cuts at most six times that component's degree by Bézout. Point images cost at most one each. Thus for a fixed pair $(x,L)$ there are $O(n)$ second blocks, and $M^\eta$ polynomial-height choices of $L$ in the fixed level of $x$. This proves the stated target-scale cut. Tangency at a block is excluded here; a separate [tangent count](tangent-eight-collision-resultant.md) gives a fixed-power improvement there, but not the full target in all nonunit cases.

For the degree-six witness, the same squarefree polynomial has factor degrees $(1,5)$ modulo $23$ and $(1,2,3)$ modulo $53$. Consequently its Galois group really is $S_6$: irreducibility gives transitivity, a 5-cycle rules out either nontrivial block system, and cubing an element of cycle type $(1,2,3)$ gives a transposition. A primitive permutation group with a transposition contains the full symmetric group, seen by taking the graph of all its conjugate transpositions (the connected components form blocks). Thus this instance has no invariant partition into smaller line families to which the same conjugate-pair method could be applied.
