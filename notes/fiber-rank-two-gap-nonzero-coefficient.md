# Separated rank-two digit boxes: nonzero top coefficient

This continues [the zero-coefficient case](fiber-rank-two-gap-zero-coefficient.md). Let $A\subset[1,M]\cap\{g x+h y:1\le x\le U,\ 1\le y\le V\}$ be properly presented, with $g,h$ coprime and all sizes polynomial in $M$. Take the longer side as the $x$ coordinate, so $U\ge V$. Use signs $\sigma=(1,1,-1,-1)$ and the simultaneous coefficients
\[
 C=\sum\sigma_i x_i^3,\qquad B=\sum\sigma_i y_i x_i^2,\qquad
 A_1=\sum\sigma_i y_i^2 x_i,\qquad E=\sum\sigma_i y_i^3.
\]
For each fixed $(C,B,A_1,E)$ with $E\ne0$, the number of lifts is
\[
 \ll_\eta M^\eta UV.
\]
Together with the preceding note for $E=0$, this proves a fixed nonzero original-level bound $O_\eta(M^\eta UV)$ for **all aspect ratios** whenever the pitch conditions uniquely determine the four coefficient labels: just assign the longer side to $x$. It is linear in $|A|$ up to subpower factors when $UV\ll M^{o(1)}|A|$, not for an arbitrarily sparse subset of the box.

## 1. The digit curve and its points at infinity

Write $\mathcal C(z)=\sum_i \sigma_i z_i^3$, $Q_y(x)=\sum_i\sigma_i y_i x_i^2$ and $L_y(x)=\sum_i\sigma_i y_i^2 x_i$. First discard the digit tuples with both same-side pairs repeated, $y_1=y_2$, $y_3=y_4$. There are $O_\eta(M^\eta)$ choices for these two values, since $2(y_1^3-y_3^3)=E\ne0$. For such $y=(p,p,q,q)$ with $p\ne q$, put $S=x_1+x_2$, $T=x_3+x_4$, $a=x_1-x_2$, and $b=x_3-x_4$. The equation $p^2 S-q^2T=A_1$ fixes $T$ for every $S$. The remaining equations are
\[
 2B=p(S^2+a^2)-q(T^2+b^2),\qquad
 4C=S^3-T^3+3Sa^2-3Tb^2.
\]
As equations in $a^2,b^2$ their coefficient determinant, up to a nonzero constant, is $qS-pT$. If it is nonzero, at most four completions follow for each $S$. If it vanishes, $T=(q/p)S$ gives $A_1=(p^3-q^3)S/p$, so $S$ itself is fixed, and we can choose $a$ in $O(U)$ ways and solve the first equation for $b^2$. Thus the whole discarded case costs $O_\eta(M^\eta U)$.

For other $y$, $Q_y$ restricted to $L_y=0$ is nondegenerate of rank three, since the full form is nondegenerate and $Q_y(y)=E\ne0$. Moreover $\mathcal C$ restricted to $L_y=0$ is an absolutely irreducible plane cubic. In fact any reducible plane cubic contains a complex line. Every complex line on the Fermat cubic surface is obtained by pairing the four coordinate positions with proportionality ratios whose cubes cancel: the third powers of up to four distinct linear directions in two variables are independent, so each of two directions must have two coordinates. For such a line to lie in $L_y=0$, the pairing ratio is forced to be rational by the coefficients of $L_y$, and the cancellation ratio then entails $y_i=y_j$ in each pair. Opposite-side pairs would give $E=0$, and same-side pairs mean the stratum just discarded. Thus $Q_y(x)=B,\ \mathcal C(x)=C$ inside $L_y=A_1$ is a complete intersection curve of degree at most six. The affine quadratic cannot factor because its leading form has rank three. It does not divide the cubic, because their top terms on $L_y=0$ have no common factor.

If $y$ has no cross-side equal digit, the projective closure of the complete intersection is smooth along the hyperplane at infinity. Indeed a nontransverse intersection there, in the projective plane $L_y=0$, would imply $w_i^2=\alpha y_i w_i+\beta y_i^2$ for all $i$. Each ratio $w_i/y_i$ is one of at most two complex values. Conditions $L_y(w)=Q_y(w)=0$ say that their first and second moments with weights $\sigma_i y_i^3$ vanish. For two distinct nonzero values the \(2\) by \(2\) moment matrix is nonsingular, so the weights in each block sum to zero, contrary to $E\ne0$. One common nonzero value across all coordinates is likewise impossible. If one value is zero, the nonzero-ratio block has at most three coordinates, and its signed cube sum must vanish. Since the $y_i$ are positive, by Fermat's theorem for exponent three the only possibility is two equal opposite-sign digits. This contradicts the assumed lack of cross-side coincidences. Smoothness at infinity follows by the independent gradients there.

The number of $y$ with a cross-side equal digit is $O_\eta(M^\eta V)$: choose the repeated positive value, and the remaining two cubes have fixed nonzero difference $E$. Such $y$ (outside the discarded same-side double pairs) still define curves of degree at most six by the first argument.

## 2. Uniform budget for all rational line components

This count does not presume a pointwise sparse estimate for the shifted digit equation at $E$. The number of all positive $y$ at that level is at most $M^\eta V^2$, by choosing the first two $y$ and using the divisor bound for the positive sum of the remaining two cubes.

For any rational affine line in one of the $x$-curves from Section 1, let $w$ be a primitive integer direction, $r=\|w\|_\infty$. The highest powers of the line parameter in the three defining equations give
\[
  \mathcal C(w)=0,\qquad Q_w(y)=0,\qquad L_w(y)=0.
\]
If all $w_i$ are nonzero then $Q_w$ is nondegenerate and its isotropic vector $w$ gives a nondegenerate binary form on $w^\perp/\mathbb Q w$. A rational $y$ projects to its zero cone, either the origin or two rational lines. The origin would give $\mathcal C(y)=0$, impossible. On a quotient line, for any rational direction representative $z$, the identity $\mathcal C(kz+tw)=k^3\mathcal C(z)$ follows from the vanishing of both polar terms. Thus $\mathcal C(y)=E\ne0$ fixes $k$ and leaves at most $O(1+V/r)$ positive integer digit tuples on the affine line parallel to $w$, summed over at most two quotient directions.

Directions with zero coordinates have precisely two nonzero coordinates, since three nonzero cubes cannot sum with signs to zero over $\mathbb Q$. Their two magnitudes are equal, hence $r=1$ by primitivity, and there are finitely many directions. The condition $L_w(y)=0$ forces the two nonzero directions to be on opposite-sign slots with identical positive digits. Choose that common digit in $V$ ways; the other two digits have a fixed nonzero cube difference and cost divisor-many. So their contribution is $O_\eta(M^\eta UV)$.

For full-support directions, in a dyadic shell $r\sim R$, $\mathcal C(w)=0$ has at most $O_\eta(M^\eta R^2)$ signed solutions. This follows by choosing one pair and factoring the resulting nonzero binary sum, with the zero binary sum case giving $O(R^2)$ cancelling pairs. Each fixed $y,w$ has boundedly many line components, and each line has $O(1+U/r)$ integer $x$ in the box. When $r\le V\le U$, the total of
\[
 O_\eta\bigl(M^\eta R^2(1+V/R)(1+U/R)\bigr)
\]
over dyadic shells is $O_\eta(M^\eta UV)$. When $r>V$ a line has $O(1+U/V)$ integer $x$ at most, and the total is at most $O_\eta(M^\eta V^2(1+U/V))=O_\eta(M^\eta UV)$ by counting all possible $y$ and boundedly many lines at each $y$. Geometric line components not defined over $\mathbb Q$ contain at most one rational point apiece by intersecting a distinct conjugate. Thus all line components are harmless at box volume for all $U\ge V$.

## 3. The generic smooth degree-six curve

Define the centered moments
\[
  \mu=A_1/E,\qquad v=B-A_1^2/E,\qquad m=C-3A_1 B/E+2A_1^3/E^2.
\]
Assume first $(v,m)\ne(0,0)$. Outside the discarded same-side double pairs and the cross-side equal digits, the projective complete intersection is smooth at infinity. At an affine singular point, either the gradients of $L_y,Q_y$ are dependent, which implies $x\parallel y$, or the gradient of $\mathcal C$ belongs to their span, again giving $x_i^2=\alpha y_i x_i+\beta y_i^2$. Thus the ratios $x_i/y_i$ take at most two values. A single ratio implies $v=m=0$, excluded. For two distinct values $r,s$, write $P,Q$ for the sums of $\sigma_i y_i^3$ over the two nonempty blocks. They satisfy $P+Q=E$, and elementary centering gives
\[
   v=\frac{PQ}{E}(r-s)^2,\qquad
   m=\frac{PQ(Q-P)}{E^2}(r-s)^3 .
\]
If $v=0,m\ne0$ a singularity is impossible. If $v\ne0$, these force
\[
             PQ=\frac{E^2v^3}{Em^2+4v^3}.
\]
A zero denominator prevents that singularity, because $E,v\ne0$; otherwise $P,Q$ are determined up to order.

For each partition into ratio blocks and each choice of $P,Q$, the digit tuples are $O_\eta(M^\eta V)$. For a $1+3$ partition, one digit is fixed, and in the three-term block choose one digit and apply the divisor bound to two remaining cubes. If their target is zero, the chosen digit is determined and the two remaining cubes admit at most $O(V)$ cancellations. For a $2+2$ partition, use the binary cube bound twice, with a zero target on at most one block (since $P+Q=E\ne0$), costing $O(V)$ on that block. Nonintegral proposed weights give no solutions. Thus all affine-singular $y$ have this bound.

For every other $y$ the complete intersection is a smooth, geometrically connected projective curve of degree six. Connectedness follows, for example, from the Koszul resolution $0\to\mathcal O(-5)\to\mathcal O(-2)\oplus\mathcal O(-3)\to\mathcal O\to\mathcal O_{\mathrm{curve}}\to0$ in $\mathbb P^3$ and the vanishing of intermediate cohomology of its line bundles, which gives only constant global regular functions. Smooth and connected implies geometrically integral. The [affine curve bound of Castryck, Cluckers, Dittmann and Nguyen, Theorem 3](https://arxiv.org/pdf/1904.13109) gives $O(U^{1/6}\log(2U))$ integer lifts per such $y$ **in the original four coordinates**. For this generic smooth part use the sharper bound of [Chen–Kerr–Maynard–Shparlinski, *Metric theory of Weyl sums*, Lemma 3.12 and the definition in §3.3](https://arxiv.org/pdf/2011.09306): for any nonzero integer $E$, the number of $y\in[1,V]^4$ with $y_1^3+y_2^3-y_3^3-y_4^3=E$ is $O_\eta(V^{11/6+\eta})$, uniformly in the nonzero score (the nonempty range already has $|E|\ll V^3$). This is the actual signed positive-integer convention used here. Thus the generic part costs
\[
 O_\eta(M^\eta V^{11/6}U^{1/6})
  =O_\eta\bigl(M^\eta UV(V/U)^{5/6}\bigr)
  =O_\eta(M^\eta UV).
\]
There is no projection height loss: the affine $x$-curve itself is geometrically integral over $\mathbb Q$, has degree six, and is embedded in $\mathbb A^4$ of the original coordinates. The cited uniform theorem applies directly to that setting, with constant depending on dimension and degree only.

The exceptional digit tuples with a possible singularity or cross-side coincidence number $O_\eta(M^\eta V)$. Rational line components on these have already been paid for uniformly, while degree-two or higher components contribute $O(U^{1/2}\log(2U))$ per $y$ by the same curve bound. Nonrational components can instead be intersected with a distinct conjugate, which gives a bounded number of rational points by Bézout. This exceptional total is absorbed in $M^\eta UV$.

## 4. Pure binary target

If $v=m=0$, translate $x$ by $-\mu y$. The three equations become precisely $L_y(x')=Q_y(x')=\mathcal C(x')=0$. Outside the discarded same-side double-pair branch the projective conic and cubic in the plane $L_y=0$ share no component by Section 1. Thus the affine cone in $x'$ consists of finitely many lines through zero, and the original curve in $x$ is the translated union of those lines. All resulting points are absorbed by Section 2 (and the discarded double pairs by Section 1), yielding $O_\eta(M^\eta UV)$ for this coefficient stratum.

## Scope

The two uniform bounds meet at the box volume even for a generic irreducible binary target; no hypothesis that it has a rational root is needed. Pure cube targets are handled separately because their digit curves are unions of lines, not because the shifted four-cube count changes. See [applications and carries](fiber-rank-two-gap-carry-and-energy.md) for the full moment, a bounded carry count, and the rational short-digit translation at pinned mixed coefficients. The result does not apply to arbitrary non-separated digit boxes, or to arbitrary sparse sets.
