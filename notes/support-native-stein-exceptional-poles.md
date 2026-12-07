# A positive-genus native Stein base must appear at a genuine singular base point

**Unrestricted \(E_8\) remains open.** This concerns a supplied whole normal projective raw surface. It neither supplies normal surfaces on the original positive stock nor excludes all positive-genus bases.

Use [the normal-carrier degree classification](https://github.com/Su-long-ai/math/blob/3434868fc61c10b9393bd736eefc6456084e56a1/notes/support-normal-native-stein-degree.md). In its notation \(S\subset X_C\) is geometrically integral and normal, a complete intersection of type \((3,r)\) on the smooth signed cubic threefold, and \(a=A_h/W^3\) is the actual score of one chosen signed pair. Let \(B\) be the proper smooth curve of the relative Stein field over \(\mathbb Q(a)\). The possible indeterminacy of the score lies in its true boundary base locus \(W=A_h=0\), consisting on the Fermat boundary of the nine lines for this pairing.

**Criterion.** If \(g(B)>0\), some singular point of \(S\) **on this very boundary base locus** has an exceptional component on a resolution which maps nonconstantly to \(B\); in particular this component has positive geometric genus and genus at least \(g(B)\). Thus smooth \(S\), or a normal \(S\) whose exceptional curves at the actual score base singularities are all rational, has a genus-zero Stein base. Singularities away from the score base do not interfere. The criterion is sharp even for normal high-degree carriers with two dominant real chord maps: §2 gives a genuine positive genus-two instance at \(r=6\).

## 1. Extension on the exact score chart

The morphism \(B\to\mathbb P^1_a\) is finite, with \(B\) the normalization in the relative Stein extension. On any affine score chart where the map \(a:S\dashrightarrow\mathbb P^1\) is defined, every coordinate of the corresponding finite normalized \(B\)-chart is integral over the base chart. Its pullback is a rational function on \(S\), so lies in the normal local ring at every point of that score chart. Thus the Stein rational map extends wherever the original score map does.

Resolve \(S\dashrightarrow B\) in characteristic zero. Over a smooth point of \(S\) the resolution of the rational map consists of ordinary point blowups on a smooth surface; all exceptional components there are rational. Over a singular point choose a resolution and then resolve any leftover rational-map base points by further point blowups. If \(g(B)>0\), rational exceptional curves necessarily map to points. The point fibers of the proper birational resolution over normal \(S\) are connected. Thus if all exceptional components over an unresolved point map constantly, they map to the same point. The Stein map descends there: the graph closure has one-point fibers and induces a proper quasi-finite birational map to a normal surface, hence is its isomorphism. One may check descent over the algebraic closure and then descend since the extended rational map is unique.

If no actual infinity-base singularity has a component mapping nonconstantly, this gives a morphism \(S\to B\). Its Stein factor is already \(B\), since \(F_0=\mathbb Q(B)\) is relatively algebraically closed in the function field of \(S\). Hence \(\mathcal O_B=f_*\mathcal O_S\), and low-degree Leray gives \(H^1(B,\mathcal O_B)\hookrightarrow H^1(S,\mathcal O_S)\). The latter group vanishes by the complete-intersection Koszul sequence. This rules out \(g(B)>0\). A nonconstant map from an exceptional component to \(B\) gives the claimed genus inequality by Riemann–Hurwitz after normalization.

If the genus is zero on the chart of interest, one genuine rational row at which the physical score is finite gives a rational point on the base by the first paragraph. Thus the genus-zero base is \(\mathbb Q\)-rational, not just geometrically rational. In particular the normal-carrier classification pays its nontrivial Stein factor for \(r\ge5\); a trivial Stein base is still possible and does not itself give the analytic estimate.

The three true line grids have no common geometric point. For example two such conditions at \(W=0\), \(z_1^3+z_2^3=0\) and \(z_1^3+z_3^3=0\), force the cube vector \((u,-u,-u,u)\) with \(u\ne0\); there are 27 points, and the third condition \(z_1^3+z_4^3=0\) is impossible. So a normal surface with at most one point of the Fermat boundary having a positive-genus exceptional component cannot have all three native bases of positive genus. This is about the same whole surface and actual recuts, not about comparing unrelated surfaces.

## 2. A true normal high-degree obstruction

Take pure cubes and the true disjoint roots
\[
        (x,y,u,v)=(9,1,6,5),\qquad C=637,\quad a=728,\quad T=x+u=15.
\]
Let \(F=x^3-y^3-u^3+v^3-CW^3=0\) be the smooth cubic level, \(A_h=x^3-y^3\), \(R=x+u\), and put \(B_*=728^2-15^6\ne0\). Define
\[
                    S:\quad F=0,\qquad A_h^2-R^6-B_*W^6=0 .
\]
Its true affine score base is \(\mathcal B:a^2=T^6+B_*\), a smooth genus-two hyperelliptic curve after completion, with \(T=R/W\). For a generic point of this curve, write
\[
             u=T-x,\qquad y^3=x^3-a,\qquad
             v^3=(T-x)^3-(a-C).
\]
The two right sides have disjoint simple zeros as functions of \(x\) at the generic base point: \(a,a-C\ne0\), and their resultant is not identically zero as it is nonzero at the displayed actual pair \(a=728,T=15\). Thus both cube classes are independent over \(\overline{\mathbb Q(\mathcal B)}(x)\). The geometric fibre over \(\mathcal B\) is integral, so \(\mathcal B\) really is the relative Stein base; it is not just a map to an auxiliary curve. Both chord maps dominate their raw planes since \(a\) is nonconstant and the remaining head \(x\), or \(u=T-x\), is free generically over \(\mathcal B\).

For normality, the affine construction is a finite double-cube cover of the smooth surface \(\mathcal B_{\rm aff}\times\mathbb A^1_x\). Its branch divisors are reduced and no component is shared: neither has a vertical component because their \(x\)-polynomials have nonzero constant leading coefficients, and the generic branch polynomials are simple and disjoint as just proved. Thus the affine cover is regular in codimension one. At infinity the two sections \(A_h=\pm R^3\) have no common curve: their intersection forces \(R=A_h=0\) on the Fermat boundary, exactly the nine points displayed below. Each section is reduced. Indeed project to \([x:u]\); this is defined everywhere on that section, since \(x=u=0\) would imply all four raw coordinates zero there. Over the generic ratio each has two cube-root equations in \(y,v\) with nonzero right sides \(x^3\mp(x+u)^3,\ u^3\mp(x+u)^3\), hence is reduced in characteristic zero. There is no curve in a fixed ratio by these same two cube equations, so every component is reached generically. The boundary hyperplane section is therefore reduced. For a complete intersection surface, the reduced hyperplane section gives regular local rings at its generic curve points (a one-dimensional local ring modulo \(W\) is a field). The projective closure is the displayed complete intersection: no surface component can lie in its one-dimensional infinity section. It satisfies \(S_2\), and now \(R_1\), hence is normal.

The nine actual indeterminacy points at infinity are \(W=A_h=R=0\), with \(u=-x,\ y^3=x^3,\ v^3=-x^3\), \(x\ne0\). In the chart \(x=1\), \(A_h,R,W\) are étale local parameters of the smooth cubic threefold (the \(v\)-derivative of \(F\) is nonzero there, and \(A_h,R\) read \(y,u\) with nonzero derivatives). The surface germ is exactly \(A_h^2-R^6-B_*W^6=0\). The weighted blowup with weights \(3,1,1\) in these local parameters has exceptional curve
\[
           \overline A^{\,2}=\overline R^{\,6}+B_*\,\overline W^{\,6}
           \quad\text{in }\mathbb P(3,1,1).
\]
It misses the singular weighted-projective vertex and is the same smooth genus-two curve as \(\mathcal B\), with \((\overline A/\overline W^3,\overline R/\overline W)\) reading its base functions. This provides exactly a positive-genus exceptional component dominating \(B\), at the required genuine score base point.

This example verifies normality, actual positive roots, dominant chord maps, and nonrational Stein degree, but claims **no** positive density or super-fifth raw energy.

Regression: [check_native_stein_exceptional_poles.py](../experiments/check_native_stein_exceptional_poles.py).
