# A joint determinant cut for two shifted cubic chords

In the pure-cube six-chord problem, fix the two opposite vertical values $h,k$ and a first endpoint $a$ of the marked value $v=a^3-b^3$. The three companion values are $v+\sigma_i$, where $\sigma_i\in\{-h,k,k-h\}$. Set $S_i=a^3+\sigma_i$. A companion chord $(c_i,d_i)$ must satisfy
\[
               b^3+c_i^3-d_i^3=S_i .
\]
This note bounds an **adaptive joint affine-plane cut**, without requiring any shift to be short and without asserting that the generic companions belong to a small collection of planes.

## Pointwise statement

Select any two distinct shifts, relabelled $S_1,S_2$, and suppose $S_1$ is not a rational cube. Prescribe any real affine 2-plane $\Pi$ in the four coordinates $(c_1,d_1,c_2,d_2)$. Uniformly in the shifts, plane, and input set, the number of integer tuples with all five coordinates in $[1,M]$ and obeying
\[
 (c_1,d_1,c_2,d_2)\in\Pi,\qquad
 b^3+c_1^3-d_1^3=S_1,\qquad b^3+c_2^3-d_2^3=S_2
\]
with $c_i\ne d_i$ for both tested chords is $O_\eta(M^{1/3+\eta})$. The remaining companion chord may be required independently; it costs only divisor-size multiplicity for each retained $b$ when its vertical value is nonzero.

This is a joint cut: the plane may, for example, have rank-two projections onto **both** individual chord pairs, so it need not restrict either pair to a line in isolation. The plane can be chosen using $h,k,a$ and the fixed opposite chord endpoints, but not separately for each unknown $b$ or its unknown companion lifts.

### 1. The paired cubic is never identically constant on an affine 2-plane

It suffices to take a rational plane: the affine span of the integer points on an arbitrary real plane is rational and has dimension at most two, so it can be contained in a rational 2-plane without losing any counted points.

Subtract the two shifted equations to get
\[
         c_1^3-d_1^3-c_2^3+d_2^3=S_1-S_2\ne0.
\]
Parameterize $\Pi$ by two independent rational parameters, and absorb the signs into the four coordinate forms. Their homogeneous linear parts span dimension two. Powers $L^3$ of nonzero binary linear forms in at most four distinct projective directions are linearly independent: make a rational linear change so the coefficient of the first parameter is nonzero in every form, normalize to $(x+\lambda y)^3$, and apply the Vandermonde matrix to the first as many coefficients as needed. Therefore, if the leading cubic terms cancel, every projective direction present needs at least two forms. With four forms and rank two, this is exactly two pairs of parallel forms and no constant-only coordinates; within each pair the linear parts are negatives of one another. Vanishing of the quadratic terms then forces the two constant parts in each pair to add to zero, because the squares of the two independent directions are linearly independent. Both pairs now cancel identically and the level would be zero, a contradiction.

Thus the paired difference equation on $\Pi$ cuts out a plane curve of degree at most three (or no points). Adjoining $b$ by the monic cubic $b^3=S_1-c_1^3+d_1^3$ is a finite cover, so the joint locus is an affine curve of total degree at most nine by Bézout, in the original five integral coordinates.

### 2. Noncube levels rule out all varying lines and conics

Consider a geometrically irreducible joint component of degree one or two that is defined over $\mathbf Q$ and on which $b$ varies. Project it to $(b,c_1,d_1)$ and take projective closure. This is a curve defined over $\mathbf Q$ of degree no larger than the original component's, since linear projection cannot increase curve degree (pull a generic hyperplane back). It lies on the smooth diagonal cubic surface
\[
     B^3+C^3-D^3-S_1 W^3=0\quad\text{in }\mathbf P^3.
\]

This surface has **no rational line** when $S_1$ is not a rational cube. On a rational projective line its four coordinate forms are binary linear forms with span two. By the same Vandermonde argument, every direction with nonzero coordinate form would have to come in pairs. This requires exactly two pairs involving all four coordinates. The pair containing $W$ then makes $S_1$ equal to a signed cube of a rational proportionality constant, impossible. There is also **no geometrically irreducible rationally defined conic**: its rational linear span is a plane, and the restriction of the cubic to that plane would factor as its quadratic equation times a rational linear factor. The cubic vanishes on no plane because it is smooth, so the residual rational line would indeed be on the surface. This rules out degree below three on a varying joint component defined over $\mathbf Q$.

A joint component not defined over $\mathbf Q$ contributes only boundedly many rational points: each lies in the intersection with a distinct Galois conjugate, of bounded size by Bézout. A component on which $b$ is constant contributes at most one value of $b$, and at most divisor-many pairs of chord lifts at the two prescribed vertical levels when those levels are nonzero. If one vertical level is zero and equal endpoints are permitted, this latter tuple assertion need not hold; here and throughout the six-chord problem every **companion chord is nonzero**, so such components are removed rather than counted. Equivalently, the stated five-coordinate tuple bound is for nonzero companion chords (and the bound on distinct marked values $b$ remains valid without this condition).

### 3. Applying the integral curve bound

The remaining components are geometrically integral affine curves of degrees between three and nine. Apply the coefficient-uniform affine-curve bound of [Castryck, Cluckers, Dittmann and Nguyen, *The dimension growth conjecture, polynomial in the degree and without logarithmic factors*, Theorem 3](https://msp.org/ant/2020/14-8/ant-v14-n8-p09-s.pdf) in the original $[1,M]^5$ coordinates. For bounded ambient dimension and degree $e$, it bounds the integer points by $O_e(M^{1/e}(1+\log M))$. Thus the whole cut costs $O_\eta(M^{1/3+\eta})$, including the bounded number of constant-$b$ components with nonzero chords.

## Consequence for the six-chord count

Let $n=|A|$. For each choice of the opposite chord endpoints and the mark's known endpoint, allow at most $J$ such planes, with a finite choice of which two shifted chords are tested, always using distinct shifts and taking $\sigma_1\ne0$. There are at most $n^5$ choices of these initial endpoints. For the noncube portion the resulting endpoint-level count is
\[
        O_\eta\!\big(J M^\eta n^5\min\{n,M^{1/3}\}\big).
\]
Here the alternative $n$ bound follows from the $n$ possible $b$ and divisor-size multiplicity of the nonzero cubic differences.

The exceptional case $S_1=a^3+\sigma_1$ is a rational cube (including zero) is cheap even without the plane cut. A rational cube root of an integer is integral, and $a^3$ and this cube differ by a fixed nonzero shift when the opposite chords are fixed. Factoring the difference of two cubes gives $O_\eta(M^\eta)$ candidates for $a$, also if the other cube root is negative. There are at most $n^4$ choices of the fixed opposite chord endpoints, then at most $n$ choices of $b$, then divisor-size lifts of each companion. This costs $O_\eta(M^\eta n^5)$ for the union over the three nonzero shifts. A shift zero is never used for this exception bound.

At the critical scale $n\asymp\sqrt M$, a single allowable plane per anchoring therefore costs $O_\eta(M^\eta n^{17/3})$, and even $J\le n^{1/3-\delta}$ saves a power relative to $n^6$. There is no conclusion that arbitrary fixed wide shifts impose the plane constraints; outside this cut the joint lifting problem remains.
