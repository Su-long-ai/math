# The shortest lattice projection is generically birational

This sharpens the balanced polynomial-carry bound in [the carry note](fiber-rank-two-gap-polynomial-carries.md). The notation and height assumptions are unchanged. For $E\ne0$ among the smooth generic digit curves, discard $O_\eta(M^\eta V)$ additional outer tuples $y$: those with either same-side equal pair, and those with some single signed cube $\sigma_i y_i^3=-E$. The former count follows by fixing the repeated digit and factoring the other positive cube sum; the latter fixes one digit and counts the other three at a fixed signed cube sum. In the three-term count choose one more digit and factor the remaining two cubes; if the remaining target is zero the chosen digit was itself fixed and there are at most $O(V)$ cancellations. Cross-side coincidences and nonsmooth fibres were already in the exceptional budget.

Let $w$ be the shortest nonzero primitive direction in the integral kernel lattice of the linear moment $L_y$. Use its point at infinity as the projective projection center. If that center lies on the digit curve then
\[
  \mathcal C(w)=Q_w(y)=L_w(y)=0 .
\]
Its length $r=\|w\|_\infty$ satisfies $r\ll R^{2/3}\le V^{2/3}$, where $R$ is the primitive height of $y$; this follows from Minkowski and covolume $\asymp R^2$. For each full-support $w$, the isotropic binary quotient argument of the carry note yields at most two rational affine lines of $y$ at score $E$, with $O(1+V/r)$ integer points apiece. A zero-support $w$ would force a cross-side equal digit as in that same argument. The count $O_\eta(M^\eta r^2)$ of primitive directions per dyadic shell, summed up to $O(V^{2/3})$, shows that the center-on-curve case occurs for only $O_\eta(M^\eta V^{5/3})$ outer tuples at fixed $E$. Its raw degree-six point estimate therefore suffices.

For every remaining $y$, projection from $w$ is **birational onto a plane curve of degree six**. The proof follows.

## 1. A hypothetical double-cover projection gives a reflection

The projective digit curve, in centered coordinates $x=\mu y+z$ with $L_y(z)=0$, has equations
\[
  Q_y(z)=vW^2,\qquad \mathcal C(z)=mW^3.
\]
Its smoothness implies $(v,m)\ne(0,0)$. The unique containing quadric is smooth if $v\ne0$, and otherwise a cone with vertex in the affine chart. A center outside the curve gives the identity (degree of projected image) times (degree of projection) $=6$. Image degree one is excluded because the curve lies in no plane. Image degree two is impossible because its inverse image would be a quadric cone with vertex at the center at infinity, conflicting with the unique containing quadric. Thus the only alternative to birational degree-six projection is a double cover of a plane cubic.

If the center is on the quadric but not the curve, a general line through it has at most one other intersection with the quadric, so projection is birational on the curve. Indeed the generator lines through the center cannot contain the generic point of the geometrically integral degree-six curve: they lie in the tangent-plane section of the quadric at the smooth center. If the center is off the quadric, exchanging the two quadric points on each line through the center is the linear reflection
\[
 (z,W)\longmapsto (S(z),W),\qquad
 S(z)=z-2\frac{\langle w,z\rangle_{Q_y}}{Q_y(w)}w .
\]
In a double-cover projection the two points above the generic image point both belong to the curve. Consequently this reflection preserves the entire curve. Since the homogeneous cubic equations vanishing on the complete intersection are spanned by its defining cubic and the quadric times linear forms, there is an identity
\[
 \mathcal C(Sz)-mW^3
   =\chi\bigl(\mathcal C(z)-mW^3\bigr)+(Q_y(z)-vW^2)\mathcal L(z,W)
 \tag{1}
\]
for a linear form $\mathcal L$ and $\chi=\pm1$. The sign follows by applying the involution twice modulo the quadric.

## 2. When $v\ne0$

Compare in (1) the terms of types $zW^2$ and $z^2W$. They vanish on the left and in the first term on the right. Since $v\ne0$ and $Q_y(z)$ is nonzero, both components of $\mathcal L$ vanish. Thus $\mathcal C\circ S=\chi\mathcal C$ exactly on $L_y=0$. It follows that either $S$ (if $\chi=1$) or $-S$ (if $\chi=-1$) preserves both the quadratic and cubic forms on that subspace.

Put $t_i=z_i/y_i$, and $a_i=\sigma_i y_i^3$ so that the two forms become $\sum a_i t_i^2$ and $\sum a_i t_i^3$ on $H_0=\{\sum a_i t_i=0\}$. Let $\mathbf 1$ be the all-ones vector; $\langle\mathbf1,\mathbf1\rangle=E\ne0$, and $H_0=\mathbf1^\perp$. On $H_0$ polarization of the cubic and the nondegenerate quadratic pairing recover the projected coordinatewise product
\[
 t*u= (t_i u_i)_i -\frac{\sum a_i t_i u_i}{E}\mathbf1
\]
by pairing with arbitrary $v\in H_0$. Therefore an isometry preserving the cubic extends by fixing $\mathbf1$ to an automorphism of the full coordinatewise algebra $\mathbb C^4$ preserving its metric. This is a permutation of the coordinate idempotents preserving their weights $a_i$. The weights are pairwise distinct because the same-side equal digits were removed; hence this is the identity. Neither $S$ nor $-S$ is the identity on the three-dimensional $H_0$ (the reflection has eigenvalues $-1,1,1$). This rules out double-cover projection.

## 3. When $v=0$ and $m\ne0$

In (1), comparison of $W^3$ forces $\chi=1$; comparison of $z^2W$ shows that $\mathcal L$ has no $W$ component. Thus the odd part of $\mathcal C$ in the reflection direction is divisible by $Q_y(z)$.

In the weighted coordinates just introduced, write the center direction as $s_i=w_i/y_i$, so $\sum a_i s_i=0$ and $Q(s)=\sum a_i s_i^2\ne0$. Write any centered vector as $\tau s+u$ with
\[
   u\in H=\{\textstyle\sum a_i u_i=\sum a_i s_i u_i=0\}.
\]
On this decomposition $Q=Q(s)\tau^2+Q(u)$. The cubic odd part is $\tau^3F(s)+3\tau\sum a_i s_i u_i^2$, where $F(s)=\sum a_i s_i^3$. The quotient of the odd part by $Q$, if any, is an odd linear form, a scalar multiple of $\tau$. Comparison gives the necessary condition
\[
   \sum_i a_i(s_i-c)u_i^2=0\quad(u\in H),\qquad
   c=\frac{F(s)}{3Q(s)}.
   \tag{2}
\]
This is impossible under our retained digit conditions, as the following exhaustive check shows.

* If the four $s_i$ are distinct, let $P(t)=\prod_i(t-s_i)$. The vectors $u_i=(\alpha+\beta s_i)/(a_i P'(s_i))$ describe the full two-dimensional $H$, by the elementary identities $\sum s_i^j/P'(s_i)=0$ for $0\le j\le2$. Then (2) says that $(s_i-c)/(a_i P'(s_i)^2)$ belongs to the one-dimensional kernel of the three Vandermonde rows with exponents $0,1,2$. It is therefore $k/P'(s_i)$ for a nonzero $k$. Consequently $\sum a_i=k^{-1}\sum (s_i-c)/P'(s_i)=0$, contrary to $E\ne0$.
* If there are three ratios, let $r$ be the repeated one, and $s,t$ the singleton ratios with weights $p,q$. The repeated pair has nonzero total weight: a zero total would be a cross-side equal digit. Its internal one-dimensional weighted-sum-zero subspace has nondegenerate restricted quadratic form, so (2) forces $c=r$. The two equations defining $H$ then give $p(s-r)u_s+q(t-r)u_t=0$, and every choice satisfying this one equation extends to $H$ using the nonzero total weight of the repeated pair. Substitution in (2) forces $p(s-r)+q(t-r)=0$. Weighted mean zero now gives $rE=0$, so $r=c=0$ and $F(s_1,\ldots,s_4)=0$. The remaining relations $ps+qt=ps^3+qt^3=0$, with distinct nonzero singletons, force $s=-t$ and $p=q$. Equal weights are a same-side digit repetition, excluded.
* If there are two ratios in two pairs, both pair weights are nonzero and their internal weighted-sum-zero directions separately force $c$ equal to their distinct ratios, impossible. If the ratio classes have sizes one and three, denote the common triple ratio by $r$ and the singleton by $s$, with total triple weight $b$ and singleton weight $p$. The triple weight $b$ is nonzero by Fermat's theorem for three nonzero cubes with signs. Thus its internal weighted-sum-zero form is nondegenerate and forces $c=r$. Since $br+ps=0$, one has $F/Q=r+s$ (and $Q\ne0$), so $3r=r+s$ and $s=2r$. Hence $b=-2p$ and $E=b+p=-p$, placing this singleton weight among the excluded ones.
* If there is just one ratio, weighted mean zero and $E\ne0$ make it zero, in contradiction with the nonzero projection direction.

Thus double-cover projection is impossible also when $v=0$.

## 4. Quantitative conclusion

Retain the lattice slicing estimate $O(1+U/\lambda_3)$ and use the uniform degree-six bound on the plane image in the two retained lattice coordinates. The projected points have integral coordinates of size $O(U/\lambda_2)$, original fibres have at most six points, and $\lambda_2\gg R/\sqrt{\lambda_3}$. The per-curve bound, up to logarithms, is therefore
\[
 1+\min\left(\frac U{\lambda_3},\left(\frac{U\sqrt{\lambda_3}}{R}\right)^{1/6}\right)
      \ll 1+U^{3/13}R^{-2/13}.
\]
For each primitive scale use the nonzero-score $O_\eta(M^\eta R^{11/6})$ estimate of Chen–Kerr–Maynard–Shparlinski; sum over $R\le V$ and the divisor-many common factors. The generic contribution per label is
\[
 O_\eta(M^\eta(V^{11/6}+U^{3/13}V^{131/78})).
\]
In a balanced box this is $O_\eta(M^\eta L^{149/78})$. The new exceptional $y$ discarded above were still smooth, so their raw count $O(U^{1/6}\log U)$ per digit tuple gives at most $O_\eta(M^\eta V^{5/3}U^{1/6})$, also smaller. The already-verified all-carry line, singular and zero-top budgets from the carry note are unchanged. Thus the balanced volume bound now holds for $K=1+L^3/h\ll L^{7/234}$, i.e. $h\gg L^{3-7/234}$. No conclusion is asserted for general underspread boxes.

## 5. Anisotropic counting raises the carry budget to $K\ll L^{1/27}$

The previous conclusion can be strengthened using both thin lattice coordinate widths, rather than enclosing them in a square. On the generic projected degree-six curve the highest homogeneous binary form has a monomial $X^{6-b}Y^b$ with $b\le2$, where $X$ denotes the larger retained lattice coordinate. Indeed the curve before projection meets infinity in six simple points by transversality in the nonzero-coefficient note. The projection center is not on the curve, so projection extends to a morphism; its pullback of the line at infinity is the original infinity divisor. For a projected point at infinity its preimages lie on a line through the center in the original plane at infinity and simultaneously on the nonsingular conic $Q_y=0$ there. There are at most two such preimages. Normalization thus shows that the projected degree-six plane curve intersects the line at infinity at that point with multiplicity at most two (equivalently apply the projection formula to the Cartier divisor and the birational curve map). In particular this multiplicity bound holds at $[1:0:0]$, giving the asserted monomial, with $b=0$ if that point is absent.

Put $\mathsf X\asymp \max(2,U/\lambda_2)$ and $\mathsf Y\asymp\max(2,U/\lambda_3)$, taking the same fixed bounding constant in both so that $\mathsf X\ge\mathsf Y$. The [Browning–Heath-Brown lopsided affine plane curve bound, equation (3)](https://arxiv.org/pdf/math/0506497) is
\[
 O_\eta\!\left(M^\eta \exp\!\left(\frac{\log\mathsf X\log\mathsf Y}{\log T}\right)\right),
 \qquad T=\max\{\mathsf X^i\mathsf Y^j:X^iY^j\text{ occurs}\},
\]
since all rectangle heights are polynomial in $M$, the degree is fixed, and the projected curve is absolutely irreducible. The monomial above gives $\log T\ge 4\log\mathsf X+2\log\mathsf Y$.

If $\lambda_3>U$, simply slice on the third lattice coordinate for $O(1)$ points. Otherwise write $D=\log U$, $p=\log R$, $t=\log\lambda_3$. With harmless additive bounded constants, $a:=\log\mathsf X\le D-p+t/2$ and $b:=\log\mathsf Y\le D-t$, by $\lambda_2\gg R/\sqrt{\lambda_3}$. Moreover $t\ge 2p/3-O(1)$ from the lattice covolume. The function $ab/(4a+2b)$ is increasing in each variable on the positive quadrant and has bounded partial derivatives there; the bounded logarithmic shifts thus contribute only $O(1)$. On substituting the upper bounds, the denominator is $6D-4p$, and the numerator $(D-p+t/2)(D-t)$ is decreasing for $t\ge2p/3$ because its derivative is $-D/2+p-t\le -D/2+p/3\le0$ (here $R\le V\asymp U$, and comparability only adds a bounded logarithmic error). The maximum occurs at $t=2p/3$, giving
\[
 \frac{\log\mathsf X\log\mathsf Y}{\log T}\le \frac16\log U-\frac19\log R+O(1).
\]
The projected fibre has bounded size, so the generic per-$y$ bound is $O_\eta(M^\eta U^{1/6}R^{-1/9})$. Summed over the $O_\eta(M^\eta R^{11/6})$ candidates at each primitive scale this is $O_\eta(M^\eta U^{1/6}V^{31/18})=O_\eta(M^\eta L^{17/9})$ per coefficient label. All exceptional strata previously counted are smaller or have no carry loss. The final balanced estimate is therefore
\[
 O_\eta\bigl(M^\eta(UV+K^3L^{17/9})\bigr) .
\]
In particular it hits the volume target as soon as $h\gg L^{3-1/27}$, with no need to know the individual carry labels to count short rational lines.
