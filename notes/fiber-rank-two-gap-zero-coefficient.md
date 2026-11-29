# A fixed-level bound on separated rank-two digit boxes with a zero cubic digit coefficient

Let $A\subset[1,M]\cap\{g x+h y:1\le x\le U,\ 1\le y\le V\}$, where $g,h,U,V$ are positive integers of size $M^{O(1)}$, $\gcd(g,h)=1$, and the presentation is proper. A common factor of the two pitches may be divided out along with its cube from the level. Use signs $\sigma=(1,1,-1,-1)$, exclude all cross-side equal roots, and fix a nonzero integer level
\[
  \sum_i \sigma_i(gx_i+hy_i)^3=\ell\ne0.
\]
Define the four coefficient labels
\[
 C=\sum_i\sigma_i x_i^3,\quad
 B=\sum_i\sigma_i y_i x_i^2,\quad
 A_1=\sum_i\sigma_i y_i^2 x_i,\quad
 E=\sum_i\sigma_i y_i^3.
\]
For each fixed quadruple of labels with $E=0$ and $g^3 C+3g^2h B+3gh^2 A_1+h^3 E\ne0$, the number of lifts is
\[
 \ll_\eta M^\eta \left(UV+U^{1/2}V^{4/3}\right).
\]
In particular this is $O_\eta(M^\eta UV)$ if $U\ge V^{2/3}$. The diagonal digit stratum $\{y_1,y_2\}=\{y_3,y_4\}$ alone is $O_\eta(M^\eta UV)$ for every aspect ratio.

If $h>24\max(U^3,U^2V,UV^2)$ then the actual equation at $\ell$ specifies **at most one** quadruple of coefficient labels. Indeed compare two solutions and reduce the difference of their homogeneous cubics modulo $h$. Since $\gcd(g,h)=1$ and the difference of $C$ is smaller than $h$ in absolute value, that difference is zero. Divide out $h$ and repeat for $3B$, then $3A_1$, then $E$ is fixed by the original equality. The same argument in reversed order applies when $g>24\max(V^3,UV^2,U^2V)$. Thus under either separation the bound above applies to the entire zero-$E$ part of the fixed-level fibre. It is target size in terms of $|A|$ only when $UV\ll M^{o(1)}|A|$; sparsifying the ambient box arbitrarily does not preserve that conclusion.

## 1. Diagonal long-digit lifts, all aspect ratios

After at most two choices of matching arrange $y_1=y_3=y,\ y_2=y_4=z$. Put $a=x_1-x_3,\ b=x_2-x_4$ and $s=x_1+x_3,\ t=x_2+x_4$. The cross-side exclusion implies $ab\ne0$. The coefficient equations become
\[
 A_1=y^2a+z^2b,\qquad B=yas+zbt,\qquad
 4C=a^3+b^3+3as^2+3bt^2.
\]
If $A_1\ne0$, choose $y,a$ in $O(UV)$ ways; $z^2b=A_1-y^2a$ is nonzero and determines divisor-many $z,b$. Eliminate $t$ by the second equation. The remaining quadratic in $s$ has leading coefficient $3aA_1/(z^2b)\ne0$, so at most two completions.

If $A_1=0$ but $B\ne0$, elimination instead gives a linear equation in $s$ with coefficient $-6B ya/(z^2b)\ne0$. To count the candidates $y,z,a,b$, write $(y,z)=q(y',z')$ with $y',z'$ coprime and $r=\max(y',z')$. Necessarily $(a,b)=k(z'^2,-y'^2)$ for a nonzero integer $k$. For each $r$ there are $O(r)$ primitive pairs, at most $V/r$ values of $q$, and $O(U/r^2)$ choices of $k$. Their total is $O(UV)$ by $\sum_{r\ge1}r^{-2}<\infty$.

If $A_1=B=0$, the second equation gives $t=(z/y)s$ and the quadratic terms cancel. Then $a^3+b^3=4C\ne0$, so there are $O_\eta(M^\eta)$ signed $(a,b)$ by factoring a nonzero two-cube sum. For each pair the positive rational ratio $y/z$ is determined if it exists. There are $O(V)$ scales for it, and $O(U)$ choices of $s$ before recovering $t$. This proves the diagonal claim.

## 2. Off-diagonal long-digit lifts, $A_1\ne0$

The off-diagonal positive digit tuple $y=(y_i)$ solves the homogeneous equal-sum-of-two-cubes equation of size $V$. The [Heath-Brown cubic-surface estimate](https://ora.ox.ac.uk/objects/uuid%3A04b73804-727f-43e4-bb2d-b99e175903e6/files/m9ec4d87761c586cdadad7b977f9b3bb8), Theorem 1 and its diagonal application, bounds the off-diagonal count by $O_\eta(V^{4/3+\eta})$. Indeed the positive solutions on rational lines are precisely the two diagonal matchings. To see the line assertion directly, four signed cubes of linear forms identically summing to zero either all lie in one linear direction, which is not a projective line map, or split into two cancelling pairs of linear forms. This is because the third powers of up to four distinct binary linear directions are independent by Vandermonde. Over $\mathbb Q$ each proportionality is exactly the appropriate sign, and at a point with all positive original coordinates only opposite-side pairings are possible.

For each such $y$, put $Q_y(x)=\sum_i\sigma_i y_i x_i^2$ and $L_y(x)=\sum_i\sigma_i y_i^2 x_i$. The bilinear form associated to $Q_y$ is nondegenerate (all $y_i>0$), $y$ is isotropic, and $L_y(x)$ is the pairing with $y$. The induced form on $y^\perp/\mathbb Q y$ is therefore nondegenerate binary. In the affine hyperplane $L_y=A_1$ write $x=x'+ty$, where $x'$ runs over an affine two-plane whose direction projects isomorphically onto that quotient. Then $Q_y(x)=Q_y(x')+2t A_1$ and, with $\mathcal C(x)=\sum_i\sigma_i x_i^3$,
\[
 \mathcal C(x)=\mathcal C(x')+3tQ_y(x')+3t^2 A_1.
\]
Thus $Q_y(x)=B$ determines $t=(B-Q_y(x'))/(2A_1)$, and prescribing $\mathcal C(x)=C$ becomes
\[
 \mathcal C(x')+\frac{3(B^2-Q_y(x')^2)}{4A_1}=C.
\]
The degree-four leading part in the two variables is nonzero because the quadratic part of $Q_y(x')$ is the nondegenerate quotient form. Hence the solutions form an affine curve of bounded degree (at most six by intersecting quadric and cubic in the three-dimensional affine hyperplane); no surface component is possible.

That curve contains no rational affine line. If it contained such a line with rational direction $w\ne0$, the highest powers of the line parameter would imply $\mathcal C(w)=Q_y(w)=L_y(w)=0$. Together with $\mathcal C(y)=0$, this says $\mathcal C(Yy+Xw)\equiv0$. By the rational-line classification above, $y,w$ cannot be independent. But if $w$ is a nonzero multiple of $y$, the first derivative of $Q_y$ along the line is a nonzero multiple of $2A_1$, also impossible. Degree-one components defined only over extensions contain at most boundedly many rational points by intersection with a distinct conjugate. The [affine curve bound of Castryck, Cluckers, Dittmann and Nguyen, Theorem 3](https://arxiv.org/pdf/1904.13109) on each rational component gives $O(U^{1/2}\log(2U))$ integer lifts per $y$, in the original four $x$-coordinates and therefore without any height penalty from the rational coordinates $x'$. This contributes $O_\eta(M^\eta U^{1/2}V^{4/3})$.

## 3. Off-diagonal long-digit lifts, $A_1=0$

Use the same quotient. Now $Q_y(x)$ is invariant along $x=x'+ty$. If $B\ne0$, the quotient equation is a nondegenerate binary norm at nonzero right-hand side, with polynomially bounded coefficients and coordinate heights, and has $O_\eta(M^\eta)$ integer-coordinate candidates after denominators are cleared. For example, choose $x'_j=0$ for any slot $j$ and write $x'=x-(x_j/y_j)y$. Then $y_jx'$ is integral; use one of the other nonzero $y_k^2$ coefficients to eliminate one more coordinate and clear that fixed denominator in the form. The [uniform binary norm divisor bound](pair-sum-norm-bands.md#why-the-norm-estimate-is-uniform) applies to that genuinely rank-two form. The cubic evolves as $\mathcal C(x'+ty)=\mathcal C(x')+3tB$, so $C$ gives at most one lift. The resulting $O_\eta(M^\eta V^{4/3})$ contribution is included in the stated bound.

If also $B=0$, then $C\ne0$ because $\ell\ne0$. The quotient zero locus is either just zero over $\mathbb Q$, or the union of two rational lines through zero. The zero class cannot lift to $C\ne0$. On each line choose a rational representative direction $z$; $\mathcal C(kz+ty)=k^3\mathcal C(z)$, so the value $C\ne0$ fixes $k$ uniquely if possible. A fixed class has at most $O(1+U/r)$ integer representatives in the $x$-box, where $r=\max_i y_i/\gcd(y_1,\ldots,y_4)$: two representatives differ by an integer multiple of the primitive vector. The total of the $1$ term is $O_\eta(V^{4/3+\eta})$. For the $U/r$ term, group primitive off-diagonal $y$ by dyadic $r\sim R$. There are $O_\eta(R^{4/3+\eta})$ primitive vectors then, each has $O(V/R)$ scales, and $U/r\ll U/R$. The resulting series $UV\sum_R O_\eta(R^{-2/3+\eta})$ is bounded for small $\eta$. This proves the remaining case.

## The other coefficient branch

The condition $E=0$ changes the digit problem to a homogeneous cubic surface and forces a distinguished isotropic direction. If $E\ne0$, the raw count of possible $y$ is again a shifted four-cube bound, and the rational line exclusion in the $x$-curve proof cannot be read off from a homogeneous line through $y$. These two issues are handled in [the nonzero-coefficient note](fiber-rank-two-gap-nonzero-coefficient.md), using a distinct rational line argument and smooth degree-six digit curves. The [applications and carries](fiber-rank-two-gap-carry-and-energy.md) combine both branches. None applies to arbitrary sparse membership relative to box volume.
