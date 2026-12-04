# No supplied rational square-gauge transport between the two pure native ports

This is an exact geometric obstruction to one possible two-port collapse after [the fixed quadratic one-port theorem](https://github.com/Su-long-ai/math/blob/abdd4fca771bfb1b606ec48df27559bbff4f1b1a/notes/support-pure-full-one-port-quadratic.md). In a pure old \(p\mid t\) chart, the upper and lower scores agree natively on each actual original row. We show that a pair of **supplied rational single-valued maps of the generic score pencil** cannot make the squareclasses of the two horizontal ports agree up to arbitrary separate yaw/column factors on the clean chart. The assertion is about equality in a rational function field, not about \(\chi\) taking the same value on a finite sample of physical pairs. It does not extract an algebraic motion from original positive mass, bound the arbitrary two-port Schur product, or close the main theorem.

Take an algebraically closed field \(k\) of characteristic zero or \(p>3\), the independent scores \(\gamma,\delta\), and their projective smooth cubics
\[
 E_s:\quad X^3-Y^3=s Z^3,\qquad s=\gamma,\delta .
\]
On the geometric product use the literal score-chord word
\[
 \phi(x,y;u,v)=
 (u^3-x^3)\frac{(x-y)Q(u,v)-(u-v)Q(x,y)}
                  {(u-x)Q(v,y)-(v-y)Q(u,x)},\qquad
          Q(x,y)=x^2+xy+y^2.
\]
The first chord is in \(E_\gamma\) and the second in \(E_\delta\). Suppose supplied nonconstant rational maps \(A_\gamma:E_\gamma\to E_\gamma\) and \(B_\delta:E_\delta\to E_\delta\), respectively over \(k(\gamma)\), \(k(\delta)\), satisfy
\[
  \frac{\phi(A_\gamma P,B_\delta Q)}{\phi(P,Q)}
               \in a(P)b(Q)\, k(E_\gamma\times E_\delta)^{\times 2}        \tag{A}
\]
for separate nonzero rational one-side factors \(a,b\), even allowing these factors over a geometric coefficient extension. The function-field notation here includes the two independent score parameters. For bounded map degrees and \(p\) larger than those degrees, both maps must be of the following shapes on raw affine coordinates:
\[
      (x,y)\mapsto(\zeta x,\xi y),\quad \zeta^3=\xi^3=1,
      \qquad\text{or}\qquad
      (x,y)\mapsto(\zeta y,\xi x),\quad \zeta^3=\xi^3=-1.                  \tag{B}
\]
Thus every actual application of one of these maps makes same-side root scores coincide up to sign with opposite-port scores. This is excluded by the **signed pure-score** privacy of the original clean native rows. If using a cubic with an additive shift of scores, that privacy must be checked for the shifted dictionary before using this conclusion.

### A true mixed odd divisor cannot disappear

Over the algebraic closure of \(k(\gamma,\delta)\), consider the true mixed curve \(u=x\). It dominates both chord curves and is geometrically integral: along it the two cubic extensions with \(y^3=x^3-\gamma\) and \(v^3=x^3-\delta\) are independent Kummer extensions, since their simple finite zero sets in the \(x\)-line are disjoint. The head factor \(u^3-x^3\) has a simple zero along its generic point, as \(x\ne0\) and the cubic projection in \(u\) is étale there.

The literal denominator becomes \(-3x^2(v-y)\) on this curve, nonzero since \(\gamma\ne\delta\). Put \(j=x-y,r=u-v\); the numerator curvature factor becomes \(j\delta/r-r\gamma/j\). If it vanished identically, \(r/j\) would be a fixed nonzero square root \(c\) of \(\delta/\gamma\). Then \(v=c y+(1-c)x\). Using \(y^3=x^3-\gamma\) and \(v^3=x^3-\delta\), and comparing the coefficients of \(y,y^2\) in the basis \(1,y,y^2\) over the rational \(x\)-field, gives \(c=1\) and then \(\delta=\gamma\), impossible. Thus this whole mixed component is genuinely odd for \(\phi\), not a translated port surrogate.

On a product of the two smooth curves discard vertical and horizontal components of the parity divisor of \(\phi\), and let \(d_2>0\) be the number of its distinct geometric points in the generic **second**-curve fibre over the first curve's variable point. This is positive by the exhibited component; all counts are finite. Similarly \(d_1>0\) in the other direction. A separable nonconstant morphism of smooth projective genus-one curves is finite étale by Riemann–Hurwitz. Hence pullback by \(A_\gamma\times B_\delta\) multiplies the generic odd-fibre counts by \(\deg B_\delta\) and \(\deg A_\gamma\), respectively: preimages of disjoint divisor components do not cancel, and multiplicity along every étale pullback remains odd. Pullback of any fixed one-side component stays a fixed one-side component. Separately multiplying by \(a(P)b(Q)\) only changes the discarded one-side components. Condition (A) thus forces \(d_2\deg B_\delta=d_2\) and \(d_1\deg A_\gamma=d_1\). A rational map between smooth projective curves is a morphism, and an inseparable degree is at least \(p\) if nontrivial; our stated bounded degrees exclude that case. This proves degree one for both maps. It also isolates why the same argument without a separability/degree restriction cannot rule out pure Frobenius maps in positive characteristic.

### Descent classifies those automorphisms

For \(A_\gamma\) make the cubic base change \(\gamma=b^3\) and scale the raw coordinates to the constant cubic \(E_1\). A genus-one automorphism over \(k(b)\) is an origin-preserving automorphism followed by translation by a \(k(b)\)-point; choose the infinity flex \([1:1:0]\) as origin. Both pieces are constant: the origin-preserving group of an elliptic curve is finite, and a rational map \(\mathbb P^1\to E_1\) is constant. Descent exactly requires commutation with simultaneous raw scaling by a primitive cube root. Its fixed point set on \(E_1\) consists of the three infinity flexes (there is no affine fixed point). Consequently the map preserves their degree-three divisor, so extends linearly to the plane embedding and preserves the line at infinity.

The Hessian of the smooth cubic \(X^3-Y^3-\gamma Z^3\) in this plane is \(XYZ=0\). A linear self-map preserves that three-line divisor and its already distinguished line \(Z=0\), so its affine expression is diagonal or swaps \(x,y\) with scalars. Comparing coefficients of \(X^3,Y^3,Z^3\) in the true cubic identity yields exactly (B), with scalars independent of \(\gamma\). The same proof applies to \(B_\delta\). The signed old score privacy condition therefore rejects these motions on all retained physical rows.

### What this does not certify

A given bivariate algebraic *correspondence* of genuine row choices need not be a single-valued map of the generic elliptic pencil. An arbitrary exact fixed-\(t\) physical matching of nullary score chords is not a rational map. Moreover equality of two values of a quadratic character on a large sparse set does not imply a rational-square identity up to unary factors. Either a genuine low-complexity extraction from the actual same-\(t\) graph or a separate harmonic estimate remains necessary. The exclusion above only closes the supplied rational gauge-identity sector, not the original signed positive or full eighth-moment sector.
