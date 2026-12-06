# A true symmetric residual head quotient need not have rational torsion

In the unchanged [crossed S4 survivor](https://github.com/Su-long-ai/math/blob/5ef7c25816d9b4a6d7d203698ab3377e83624023/notes/original-crossed-recut-s4.md), all four roots are signed and satisfy \(\sum f(a_i)=t\), with \(U+A h+B=0\), \(h=a+b+c+d\), \(U=e_1^2-3e_2\). One might try to count original rows by fixing one true head and using a variable elliptic curve with rational torsion. The fixed-head elliptic presentation is exact, but the rational torsion premise is false.

Fix the actual head \(a\), put \(s=b+c+d,\ a_0=a-A,\ C=a^2+Aa+B\), and over the fixed Eisenstein field put \(z=b+\omega c+\omega^2d\). The two exact equations give
\[
 z\bar z=a_0s-C,\qquad z^3+\bar z^3=-s^3-6a_0s^2+(6C-9\kappa)s+9(t-f(a)).
\]
Apply the identity \(X^3+Y^3+Z^3-3XYZ=(X+Y+Z)(X+\omega Y+\omega^2Z)(X+\omega^2Y+\omega Z)\) with \(X=z,Y=\bar z,Z=s+3a_0\). It cancels the quadratic trace term and gives
\[
 \begin{gathered}
 x=b+a_0,\quad y=c+a_0,\quad z'=d+a_0,\quad s'=x+y+z',\\
 xyz'=\lambda s'+\mu,\qquad 3(xy+xz'+yz')=s'^2-a_0s'+K_0,\\
 \lambda=(2a_0^2+C-\kappa)/3,\quad
 \mu=-a_0^3-2a_0C/3+a_0\kappa+(t-f(a))/3,\quad K_0=C+3a_0^2 .
 \end{gathered}
\]
Reading the second actual head \(x\), the remaining pair is fixed by its sum and product when \(s'\) is known. The quotient relating the two displayed observables is the plane cubic
\[
 X S^2-3X^2S+3X^3-a_0 X S W+K_0 XW^2-3\lambda S W^2-3\mu W^3=0 .
\]
On the affine chart it equivalently gives the square quartic
\[
 (3x^2+a_0x+3\lambda)^2-4x(3x^3+K_0x-3\mu),
\]
whose leading coefficient is \(-3\). These are genuine original projections with at most two ordered completions per suitable point, not a claim that every rational point lifts to integral roots.

Use the real nonpure level \(\kappa=-4,t=8523\), actual signed row \((8,-2,-16,23)\), \(A=0,B=-1195\). It has \(h=13,U=1195\). At the real first head \(a=8\), the quotient parameters become \((a_0,C,\lambda,\mu,K_0)=(8,-1131,-333,8169,-939)\). The cubic above is smooth modulo 5, 7 and 11, where its entire projective point counts are 7, 9 and 15. To check geometric smoothness, at infinity the three cubic points are distinct in each characteristic. Affinely the derivative in S excludes (X=0), because (3\lambda\ne0) at these primes. At (X\ne0), completing the square reduces singularity to a repeated root of the displayed quartic, whose gcd with its derivative is the constant 3, 1, or 8 in those reductions. Thus these are genuinely good reductions over the algebraic closure, not only checks of rational gradients. The rational infinity point on the specific infinity orbit gives an origin. Prime-to-p torsion injectivity into good reduction at the other two primes shows its rational torsion subgroup is trivial. This is an exact finite obstruction to a universal rational torsion shortcut, not a lower for physical energy or a counterexample to the fixed-level endpoint.

[Exact regression](https://github.com/Su-long-ai/math/blob/4792ecca7279abe4b275f8bd0ff7321dda159e62/experiments/crossed_s4_head_torsion_regression.js) checks actual original and shifted roots, geometric good reduction, and all projective point counts.
