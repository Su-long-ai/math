# Packing primitive long rectangles, and cutting two predictable linear defects

Let $A\subset[1,M]\cap\mathbb Z$ with $n=|A|$. The explicit [binary cubic K4 identity](primitive-k4-affine-witness.md) has two consequences whose scopes should not be confused: it packs a positive number of genuinely primitive long rectangles at critical density, but **its** ordinary defects are also compatible with the planar lift, a condition giving a separate upper bound.

## An entire critical-density example

Use $X,Y$ for the binary parameters in the witness, with edges $E_1,\ldots,E_6$ in its order. For a large integer $J$ take
\[
 Y=J^2+i,\qquad X=10Y+j,\qquad 1\le i,j\le J .
\]
Let $A_0$ be the union of all twelve endpoint forms over this box. Each endpoint form equals a distinct positive integer slope times $J^2$, plus $O(J)$; its distinct slope is its value at $(X,Y)=(10,1)$. Thus $A_0$ has $O(J)$ points in twelve separated short intervals, all twelve roles are distinct in each configuration, $A_0\subset[1,M]$ for $M=100J^2$, and all six lengths are $\asymp M$. Also $|A_0|\ge J$, for example the endpoint form $X$ assumes at least $J$ different values. If the root-set expansion $|2A-2A|\gg M$ is wanted, adjoin any ordinary Sidon set of size $\asymp J$ below $J^2$; one can use the explicit first/second-digit construction from [the existing Sidon example](nonlinear-fixed-h-counterexample.md) with an odd prime between $J/4$ and $J/2$. This preserves $|A|\asymp\sqrt M$ and all marked configurations.

At least $cJ^2$ parameter pairs are primitive. Indeed $\gcd(X,Y)=\gcd(j,Y)$, and the number sharing a prime satisfies
\[
 \sum_{p\le J}\left\lfloor\frac Jp\right\rfloor\left(1+\frac Jp\right)
 \le J^2\sum_{m\ge2}m^{-2}+O(J\log J)<0.7J^2
\]
for sufficiently large $J$. The polynomial coprimality in the witness gives a **uniform** bound for all fifteen pairwise vertical gcds whenever $\gcd(X,Y)=1$. To see this directly, in each dehomogenized coordinate Bézout yields an identity with a nonzero integral constant on the right after clearing denominators. Homogenize the two identities to get right sides $C X^a$ and $C' Y^b$. No prime can divide both $X$ and $Y$. Thus the common divisor of the two evaluated homogeneous cubics divides a nonzero constant depending only on those two polynomials. The root gcd of each marked chord is also bounded: its two linear endpoint forms are independent and their determinant times either $X$ or $Y$ is an integer linear combination of the two roots.

These give $\gg n^2$ **different scalar support rectangles**, not only many lifts. In fact $E_2/E_1$ for $x=X/Y>0$ is $(14/5)B(x)/A(x)$, where
\[
 A(x)=(x+3)(43x^2+27x+57),\qquad B(x)=48x^2+48x+61 .
\]
The numerator of the derivative of $B/A$ is
\[
 -2064x^4-4128x^3-8733x^2-2616x-210<0 .
\]
Hence $(E_1,E_2)$ determines $X/Y$, and the nonzero value of $E_1$ then determines the positive $Y$ through homogeneity. With $z=E_1$ and $h=E_2$ in the rectangle, the supports are distinct.

In particular the near-coprime condition, the short-length cut and the density/expansion assumptions do not make the residual empty. Every plus/minus re-pairing of every marked triangle also has long endpoints, since all twelve role centers are separated. Lower bound $\gg n^2$ is far below $n^6$ and does not contradict a fixed power saving or the $n^5$ energy goal.

## Why adding further independent linear parameters is limited

Here is an elementary obstruction in the family of identities with **linear** endpoint forms; arbitrary polynomial or rational parametrizations are not covered. Suppose six distinct rational linear forms, all positive at some common parameter, satisfy a signed identity $\sum_{j=1}^6\epsilon_j\ell_j^3=0$ with $\epsilon_j\in\{1,-1\}$ (a triangle relation). Then the forms span a vector space of dimension at most two.

For a proof, group forms whose coefficient vectors have the same projective direction. A group whose combined signed cube coefficient vanishes must use at least three forms, since two positive multiples can cancel only when the forms agree. If any group vanishes, at most three forms remain; distinct cube directions among the remaining forms are linearly independent (one can isolate a direction by a product of at most three linear functionals vanishing on the others). Thus all remaining groups also vanish, and there are at most two directions. If no group vanishes, there are at most six distinct projective points with a dependence with all coefficients nonzero. If five points lie on a projective line and one lies outside, a cubic polynomial on coefficient vectors isolates that outside point: take a linear functional vanishing on the line and multiply by the square of a functional nonzero on the point. If no five points are collinear, fix any point. Group the other points by their lines through it; each group has at most three elements. For five other points one can choose two disjoint pairs from distinct groups and one leftover point. For four other points at least one such pair exists. With at most three others none are needed. Each pair span avoids the fixed point, so a linear functional can annihilate it without vanishing at the fixed point, and the same holds for every singleton. Their product, padded to cubic degree by a nonvanishing factor, isolates the fixed point. Such an isolation contradicts a linear relation among symmetric pure cubes by pairing with the resulting cubic functional. This proves that in the dependent case all directions lie on a projective line.

If two K4 triangles share an edge whose two endpoint forms are independent, their resulting two-dimensional spans coincide. Hence any all-distinct K4 linear family with independent endpoint forms on each edge has rank at most two in its parameters. The example has exactly two such parameters. This is an obstruction to producing higher-dimensional **linear** families, not a counting argument about an arbitrary set of integer configurations.

## Saving from two predictable triangle ordinary defects

In each chosen triangle, the three oriented chord values give a signed $3+3$ cubic identity. Its **ordinary defect** is the same signed sum after replacing cubes by roots. Suppose one chosen triangle has ordinary defect drawn from at most $D_1$ integers determined by its three known positive-sign endpoints. Suppose a second chosen triangle has defect drawn from at most $D_2$ integers determined by all endpoints of the first triangle and any one of its own additional endpoints, in a fixed designated slot. The triangle pair and all slots are fixed in advance (a union over finitely many choices costs a constant).

Then the exact number of such twelve-distinct endpoint lifts is
\[
 O_\eta(M^\eta D_1D_2 n^4).
 \tag{1}
\]
A prescribed signed sum and signed cube sum of three positive integer roots with no repeated opposite-sign root determines divisor-many triples. The identity
\[
 (u+v+w)^3-u^3-v^3-w^3=3(u+v)(v+w)(w+u)
\]
is applied to their signed roots: no factor vanishes because same-sign roots have positive magnitudes, while opposite-sign distinct roots cannot cancel. A fixed nonzero integer of size $M^{O(1)}$ therefore gives divisor-many ordered factor triples, and the pair sums determine the three signed roots. For the first triangle choose three plus endpoints, choose one of its $D_1$ defects, and apply this fact to its remaining three roots. The second triangle shares one edge with this first triangle. Choose one of its four remaining roots and one of its $D_2$ defects; the three other roots are again a prescribed signed triple, even if their signs are mixed, with nonzero factors by twelve-distinctness. The union of these triangles contains five edges, and the last edge value is determined by their vertex differences; its nonzero value has divisor-many endpoint lifts. This proves (1).

For one predictable triangle alone, the analogous bound is $M^\eta D_1 n^5$ (choose a chord connecting the fourth vertex, then use the nonzero-value bound for the final two). In particular $D_1D_2\ll M^{o(1)}$ is enough for the $n^4$ graph-scale target, and any product $\ll n^{2-\rho}$ gives a fixed power saving in the rectangle count. Common fixed narrow ordinary defect ranges are sufficient but not necessary; controlled dependence on the visible endpoints is allowed exactly as above. The packed binary identity has exact zero ordinary defects on every triangle, so is covered by this cut. It is **not** an example avoiding all known restrictions, and there is no proof that two such predictable ordinary defects follow on the generic near-coprime branch.

## A genuinely nonplanar finite example

The distinction between arithmetic and planar restrictions is not formal only. At $M=120$, in the order $(z,h,k,z-h,z+k,z-h+k)$ take endpoint pairs
\[
 (1,28),\quad(7,36),\quad(89,120),\quad(29,3),\quad(63,109),\quad(11,100).
\]
Their vertical values are $(-21951,-46313,-1023031,24362,-1044982,-998669)$ and the four corresponding signed triangle ordinary defects are $(-24,-12,84,72)$. All twelve roots are distinct and each original root gcd is $1$. The pairwise vertical gcds are all $1$ or $2$. The original horizontal lengths are at least $26$, and the minimum bottleneck lengths under plus/minus re-pairing in the four triangles are $25,27,78,52$ respectively. These are found by matching sorted roots within each sign class (or simply testing the six permutations); in particular these triangles cannot all be made short even at the scale $M^{2/3}$ in this example. This is a finite witness verified over integers, not a family with the same inequalities for arbitrarily large $M$. Dilation does not preserve the bounded vertical gcds.
