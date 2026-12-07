# Ramified pole crossings on a true product of two raw Stein curves

**Unrestricted cubic eighth moment OPEN.** This is a separated-product obstruction, not a claim that the original arbitrary rows lie on such a product. It generalizes the [unramified elliptic pole step](https://github.com/Su-long-ai/math/blob/81787471d958d5658d16dace38d05d5c40991331/notes/support-three-planar-head-elliptic-poles.md#3-the-actual-third-direction-contradicts-the-local-cubic-at-a-pole-crossing) without any planar assumption on the third head. The [two-planar product itself has since been paid](https://github.com/Su-long-ai/math/blob/46de722aaad2ef3d4dad5fd3f68c5f3e25b7db21/notes/support-two-planar-product-fermat-tensor.md); other methods of exposing a birational product may still use the statement.

Let \(f(T)=T^3+\kappa T\) in characteristic zero. Suppose an actual geometrically integral cubic level surface is birational to \(Y_x\times Y_y\) via the two true raw Stein fields, so the raw \(x,y\) are nonconstant rational functions of the respective curve variables, and \(z,w\) are rational functions on the product satisfying
\[
                          f(x)+f(y)+f(z)+f(w)=C .
\]
Assume the actual raw pairs \((x,z),(y,z)\) are dominant. Then the Stein curve \(Y_z\) of the third physical head has **geometric genus zero**. By symmetry of the two other physical slots, the same conclusion holds for \(Y_w\) if its pairs with \(x,y\) are dominant.

Work over \(k=\overline{\mathbb Q}\). If \(Y_z\) has positive genus, the rational map from the smooth product to \(Y_z\) extends via its Jacobian (Weil extension). It does not factor through either projection by the actual pair dominances. If its genus were at least two, the derivative in the second factor along a generic first-curve slice would be a section of the pullback of a negative tangent bundle, hence zero; characteristic zero would make the map factor through the first. Thus \(Y_z\) is elliptic. Rigidity gives the map as \(\alpha(p)+\beta(q)+T_0\), with \(\alpha,\beta\) nonconstant morphisms from the respective curves to this elliptic curve. Their degrees and ramification may be arbitrary. The target elliptic group is used here only geometrically; no rank or torsion estimate is invoked.

The x- and y-polar divisors on the product are vertical and horizontal. A z-polar component lies in a fibre of \(\alpha+\beta+T_0\), which has no vertical or horizontal component because both maps are nonconstant. The fibres are generically reduced along their components: both partial derivatives can vanish simultaneously only at the product of the finite ramification sets. Distinct such fibres are disjoint. Thus every divisorial pole of the actual fourth function \(w\) must mirror the order of exactly one of \(x,y,z\) by the cubic equation, and it has no others.

Choose a crossing of an x-pole and a y-pole. If z is regular there, the two-pole argument already contradicts the cubic. Otherwise choose independent formal local parameters on the factors. Use the **characteristic-zero formal logarithm** of the elliptic target at its polar point; the pullback of the log parameter is a sum of two separate nonzero univariate power series. Extracting unit roots after a separate invertible formal change of the two parameters yields the third local equation exactly
\[
                              \rho=u^a+v^b,\qquad a,b\ge1 .
\]
It is squarefree in the completed regular local ring, even if it has multiple analytic branches. At the crossing the actual polar orders have form
\[
                    x=u^{-m}\!\cdot\mathrm{unit},\quad
                    y=v^{-n}\!\cdot\mathrm{unit},\quad
                    z=\rho^{-\ell}\!\cdot\mathrm{unit},
                    \qquad m,n,\ell\ge1 .
\]
The fourth function times \(u^m v^n\rho^\ell\) is regular: its poles are only the indicated components and with the indicated bounds in the original local ring; pass to the faithful regular completion. This does not require the z-fibre to meet either axis transversely.

Set \(q_0=\max(m/a,n/b)\). Use a positive rational weight on \(u,v\), scaling to positive integer weights if needed. Exactly one of the following three cases occurs.

1. **\(\ell<q_0\):** use weights \(n,m\) on \(u,v\). The x and y pole weights both equal \(mn\), and the z pole weight is \(\ell\min(an,bm)<mn\).
2. **\(\ell>q_0\):** use weight 1 on \(u\) and \(m/(b\ell)\) on \(v\). The leading \(\rho\) is the monomial \(v^b\) (strictly lower weight than \(u^a\)), so x and z tie at pole weight \(m\), above y. These are again the two separate monomial pole directions.
3. **\(\ell=q_0\):** use weights \(b,a\). The leading third denominator is \(u^a+v^b\). It ties at least one of x or y; the tied exponents are \(m=a\ell\) or \(n=b\ell\), respectively. Set \(U=u^a,V=v^b\). The leading terms that must be the cube of a rational function are two or all three of the shifted pole expressions \(A/U^{3\ell}, B/V^{3\ell}, D/(U+V)^{3\ell}\), including the third. None of the displayed coefficients on the participating terms is zero.

In the first two cases the sum of the two separate inverse cube powers has squarefree cleared numerator off the coordinate axes, so cannot be a cube. In the third case a two-term sum with the shifted divisor has a squarefree homogeneous numerator, with at least one simple factor off the axes (at most one simple factor is a coordinate). For three terms the cleared numerator has no \(U,V\) coordinate factor and is not a cube by the [equal-order branch calculation](https://github.com/Su-long-ai/math/blob/81787471d958d5658d16dace38d05d5c40991331/notes/support-three-planar-head-elliptic-poles.md#3-the-actual-third-direction-contradicts-the-local-cubic-at-a-pole-crossing): for the numerator \((U+V)^{3\ell}(AV^{3\ell}+BU^{3\ell})+DU^{3\ell}V^{3\ell}\), set \(V=1\); at \(U=0\) a candidate cube root of degree at most \(2\ell\) agrees with a fixed cube root of \(A\) times \((1+U)^\ell\) modulo \(U^{3\ell}\). This would make the two polynomials equal, contradicting the nonzero remaining term \(U^{3\ell}(B(1+U)^{3\ell}+D)\). Thus in either subcase some noncoordinate divisor has multiplicity not divisible by three. The pullback \((u,v)\mapsto (U,V)=(u^a,v^b)\) is a finite **étale** map on the two-dimensional torus, so the multiplicity along its lifts remains the same. This explicitly rules out losing the noncube after ramification in the omitted-coordinate projections. The lower term \(\kappa w\) cannot change any compared highest negative weight. Every regime contradicts the original cubic.

The conclusion is useful precisely when a genuine birational product of actual raw head Stein fields is already supplied. It does not apply to a finite cover of their product, nor rule out a rational third Stein label. [Exact check](../experiments/check_ramified_separated_pole_weights.py) covers all relative weight regimes on a bounded test grid and the two-shift off-axis squarefree test.
