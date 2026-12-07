# Three actual planar heads force a global raw hyperplane, in every degree

**Unrestricted fixed-cubic eighth moment OPEN.** This closes the *all-three-planar* subcase of the [same physical surface and several rich anchored heads](https://github.com/Su-long-ai/math/blob/ec90339e69cbdc183582e8a2f87092c7f5a1c5bd/checkpoints/original-same-surface-multihead-and-genus-three-gate.md), not the other cases. The remaining hyperplane is not counted away here. No normality, bound on the boundary multiplicities, or assumption of a fixed label field is made. This strengthens the separate [simple-boundary two-head theorem](https://github.com/Su-long-ai/math/blob/2d956ef653f17234ac05e626bd9da1b7fb21fc60/notes/support-normal-two-planar-head-poles.md).

Fix the original signed nonzero score \(C\) and \(f(u)=u^3+\kappa u\). Let \(S\) be one of the genuine bounded-degree geometrically integral \(\mathbb Q\)-surfaces in the level
\[
                         V_C:\quad \sum_{i=1}^4 f(z_i)=C .
\]
The true signed roots have absolute height at most \(M\), and \(L=M^{o(1)}\). Use the [ordinary finite smooth-level and raw privacy cuts](https://github.com/Su-long-ai/math/blob/178cf4f67da80bcf0c742208ba4a74c02a006133/notes/support-three-planar-heads-boundary.md). A nondominant projection to two actual raw coordinates costs \(O_D(Ln)\) on the whole surface: the pair lies on a bounded-degree plane curve or point, and its complementary binary score is a true nonzero exact divisor fibre. We assume every raw pair projection dominant.

A *generic planar head* means that the geometric generic fixed-head affine fibre contains an integral plane cubic, hence all its geometric generic components are plane cubics by transitivity. A real selected plane cubic contained in that head fibre is a whole such component, not a direction interpolated from a handful of points. On the projective Picard-rank-one ternary heads from the anchored cut, a degree-three rationally defined carrier is planar, but here we retain the explicit planar condition. The familiar fixed-complexity plane-incidence test shows that if a head is not generically planar, at most \(O_D(1)\) real head values can nevertheless have a plane cubic, and that outside \(O_D(1)\) special real head values the generic descriptions below apply. Exposing any one such exceptional head costs \(Ln\) on its true level. These bounds follow by writing the divisibility of a bounded-degree surface equation by the plane-section cubic after restricting to the plane; the constructible image on the head line is either dominant or a bounded finite locus.

We prove: **if \(S\) has three generic planar heads, it is a global raw hyperplane section, or all its actual private rows cost \(O_D(Ln)\) at their true \(C\)**. In particular this rules out the arbitrarily high-degree nonnormal planar-only cases left by the earlier degree-floor results.

## 1. The two-head field dichotomy, and a rational Stein head

For a planar head \(x\), let \(Y_x\) be the smooth projective curve of its Stein field (the relative algebraic closure of \(\mathbb Q(x)\) in \(\mathbb Q(S)\)). The generic component over that field is geometrically integral: the relative constants are algebraically closed in the function field extension in characteristic zero. Therefore its unique spanning plane is defined over \(\mathbb Q(Y_x)\), and the direction map to the dual infinity plane is defined over the same field. The curve \(Y_x\) is geometrically integral over \(\mathbb Q\), since \(S\) is. One may equally use the normalization of the plane-label incidence. All these are the actual head and its real component labels.

A fixed-direction planar head on this surface is handled by the [two fixed-direction argument, including the first pullback](https://github.com/Su-long-ai/math/blob/178cf4f67da80bcf0c742208ba4a74c02a006133/notes/support-three-planar-heads-boundary.md#1-a-fixed-direction-planar-family-makes-every-other-planar-head-fixed-direction): a second planar head is then also fixed-direction or a raw pair is nondominant, and the two force a global hyperplane or an \(O_D(Ln)\) paid case. We may assume every named planar direction varies.

For two heads \(x,y\), with other roots \(z,w\), the two physical plane equations have the form
\[
 L_t(z,w)+a(t)y=d(t),\qquad
 M_s(z,w)+b(s)x=e(s),\quad t\in Y_x,\ s\in Y_y .
\]
Here the notation refers to an element of the corresponding function field, not a rational parameter unless the curve happens to have genus zero. Each \(z,w\) part is nonzero generically; if one is identically zero its equation makes the opposite head algebraic over its own head, already paid. The physical map to \(Y_x\times Y_y\) is dominant, because the true raw pair \((x,y)\) is dominant.

If the two \(z,w\)-parts are proportional generically, independence of \(t,s\) makes their direction ratio constant. Normalize them to the same fixed nonzero \(L(z,w)\). Modulo constants in each function field in turn, subtraction gives
\[
                              [a]\otimes[y]=[x]\otimes[b].
\]
Neither side is zero: otherwise one of the moving families would have constant direction, or a head would be constant. The rank-one tensor identity gives \(x=\lambda a+\mu,\ y=\lambda b+\nu\) with the same nonzero \(\lambda\). Substitution gives \(d=d_0+\nu a,\ e=d_0+\mu b\). Hence \(S\) lies on the true quadric
\[
                 (x-\mu)(y-\nu)+\lambda(L(z,w)-d_0)=0 .
\]
A moving planar head must absorb its Fermat plane cubic at infinity, because otherwise the support of intersection with that infinity cubic is a finite set which yields only finitely many line directions. Three moving planar heads would absorb three distinct degree-three Fermat curves, impossible on this surface of degree at most six. Thus for three genuinely moving planar heads every pair has nonzero determinant in its shared two raw coordinates. Cramer's rule in the two actual plane equations now reads the other two raw roots in the product function field, so dominancy upgrades to a **birational** map
\[
                              S\dashrightarrow Y_x\times Y_y
\]
for every such pair. There is no residual finite cover at this step.

Next suppose one head label, say \(Y_y\), has geometric genus zero. Work over \(\overline{\mathbb Q}\), so \(s\) may now be taken as a rational parameter, and take a pole of the nonconstant \(x\) on the arbitrary smooth curve \(Y_x\). The two actual \(z,w\) rational functions expand there over \(\overline{\mathbb Q}(s)((\tau))\) in a geometric uniformizer \(\tau\); \(y(s)\) is generically finite. If \(z,w\) have a greater pole than \(x\), they must have equal greater order and constant cancelling ratio at leading order in the sum of cubes. The second plane then gives a common point \([0:Z:W]\) of all its direction lines on the Fermat cubic at infinity for head \(y\). Otherwise divide their leading coefficients at the \(x\)-pole order by the nonzero \(x\) leading coefficient. The true cubic gives \(1+Z(s)^3+W(s)^3=0\). Since \(\mathbb P^1_s\) admits no nonconstant map to this smooth Fermat cubic, the ratios are constant, and the second plane now gives the common point \([1:Z:W]\) on that same Fermat cubic. Neither argument requires the first plane to be nonspecial at the chosen pole; it only supplied the exact product function field.

The common point is unique since the directions vary. The family of directions is \(\mathbb Q\)-defined by the geometric-integral plane-label incidence; Galois fixes this unique common point. It is a **rational** Fermat point, hence one of its three rational flexes. This rationality was descended after doing the pole argument over the geometric constant field; we never assumed that all geometric infinity branches are rational, nor even that the genus-zero Stein curve had a \(\mathbb Q\)-parameter.

Consequently these actual planes at head \(y\), after permuting its other three signed slots, have equation
\[
                        A(z_1+z_2)+Bz_3=D_1 .
\]
For \(A=0\) the singleton is fixed and the binary exact score pays. For \(B=0\) the direction is fixed; within a genuinely moving family this occurs at only boundedly many head parameters. Otherwise the [oblique divisor cut](https://github.com/Su-long-ai/math/blob/b717ea70a467e65366f2810151393a5f3c020b3d/notes/support-anchored-genus-one-plane-puncture-cuts.md#2-every-oblique-smooth-plane-section-with-a-rational-puncture-is-paid) applies including singular integral plane cubics. With \(h=z_1+z_2\), one has
\[
 h\mid B^3K-D_1^3-\kappa B^2D_1,\qquad K=C-f(y).
\]
A nonzero right side leaves \(L\) actual triples; coefficients have polynomial height from three actual noncollinear sample points of the plane, and otherwise the fibre is already bounded. The zero right side makes \(K=f(D_1/B)\), a previously paid actual head by monicity and the nonzero binary difference with \(C\). The case \(h=0\) is an actual repetition. Nonrational components have only boundedly many true rational intersections with conjugates. Thus such a genus-zero label costs \(O_D(Ln)\) on \(S\), using the real \(n\) head choices, not a moving family of unspecified planes. From now on all three named \(Y_x,Y_y,Y_z\) have positive genus.

## 2. The three plane maps force two elliptic factors and a third transverse elliptic direction

By the genuine birational products, the third label gives a rational map \(Y_x\times Y_y\dashrightarrow Y_z\). It is a morphism after embedding \(Y_z\) in its Jacobian: use [Weil's extension theorem, Milne Theorem 3.1](https://jmilne.org/math/articles/1986b.pdf#page=4), and the image remains in the closed curve. This map cannot factor through either projection because both actual raw pairs \((x,z),(y,z)\) are dominant. Its generic restrictions in both factors are nonconstant. If \(g(Y_z)\ge2\), the derivative in the second factor, restricted over a fixed generic point of the second curve, is a section of the pullback of the negative-degree tangent bundle of \(Y_z\) on the first curve, tensored with a fixed one-dimensional space. It must vanish. In characteristic zero this makes the map independent of the second factor, contradiction. By symmetry all three label curves have genus one.

Choose origins over \(\overline{\mathbb Q}\). A map from the elliptic product to the third elliptic curve is a translate of a homomorphism by rigidity, and here has the form \(\alpha(p)+\beta(q)+T_0\) with both summands nonzero isogenies. This only uses geometric origins. The three raw heads are therefore nonconstant rational functions on their respective elliptic curves, pulled back through the two projections and this translated sum. Their three families of polar divisors on the smooth product have **distinct directions**. Every fibre of the sum is smooth in characteristic zero, and its components are transverse to the two coordinate-direction elliptic curves because both derivatives of the isogenies are nonzero. There is at most one polar component from this third family through any particular point (different fibres are disjoint, and components of each smooth fibre are disjoint). This holds regardless of the degrees of the isogenies.

## 3. The actual third direction contradicts the local cubic at a pole crossing

The fourth physical function \(w\) is a rational function on the product. Since the divisorial poles of \(x,y,z\) never coincide, their original exact equation with \(w\) forces \(w\) to have precisely their union as divisorial pole support, with the same pole order on each component. No other divisorial pole of \(w\) can come from the lower linear term in \(f\).

Choose a crossing point of an \(x\)-pole and \(y\)-pole, which exists on the elliptic product. At most one \(z\)-pole passes through it, always transversely. Work in the complete regular local ring. Reorder the two poles with largest orders \(m\ge n\) and choose their smooth defining functions \(u,v\) as local parameters. If the third pole exists, of order \(\ell\le n\), its local equation is \(A_0 u+B_0 v+\) higher terms with \(A_0B_0\ne0\), in this reordered pair as well: every pair of the three tangent directions is distinct. Each polar raw function is a unit divided by its indicated power. Normality of the smooth product ensures that multiplying \(w\) by the product of the indicated local pole powers leaves a regular function.

If \(m>n\), give \(u,v\) weights \(n,m\). The first two raw cubes have equal leading weight \(-3mn\). The third pole equation has weight \(n\), the lighter coordinate (in the opposite naming it is still the lighter coordinate with nonzero coefficient), and its cube contributes no more than \(3\ell n\le3n^2<3mn\) in pole weight. If \(m=n>\ell\), or the third pole is absent with equal top orders, use ordinary weights. In all these cases the leading term of \(w^3\) would be a sum of precisely two nonzero terms \(a/u^{3m}+b/v^{3n}\). Its cleared numerator \(a v^{3n}+b u^{3m}\) has no \(u\) or \(v\) factor and is squarefree in characteristic zero (use its two derivatives). It is not a cube in the rational function field, contradiction. Linear deformations and a regular third term have strictly lower pole weight.

In the remaining case all three pole orders equal \(m\). Use ordinary leading forms. The leading rational \(w\) has denominator \(u^m v^m(A_0u+B_0v)^m\) and a homogeneous numerator of degree \(2m\). At slope \(u=1,v=t\) its numerator \(Q(t)\) would satisfy
\[
 Q(t)^3=a\,t^{3m}(A_0+B_0t)^{3m}
       +b\,(A_0+B_0t)^{3m}+c\,t^{3m},\qquad abc\ne0 .
\]
At \(t=0\) choose the scalar cube root \(\gamma\) of \(b\) matching \(Q(0)\). The difference of the two cubes is divisible by \(t^{3m}\), and the other quadratic factor has nonzero value \(3Q(0)^2\). Thus \(Q-\gamma(A_0+B_0t)^m\) vanishes to order at least \(3m\). Its degree is at most \(2m\), so it vanishes identically. The two remaining terms cannot then cancel because \(B_0\ne0\). This is the required contradiction with three poles as well. No global height or equidistribution of the poles is used.

**Original-weight interface.** The proof uses one actual surface and the same three real planar-head families; it makes no assertion that those families are supplied outside the concentrated branch. On a bounded-degree menu of \(J_0\) actual surfaces per \(C\), the finite head and arithmetically paid cases cost \(O_D(LJ_0n^5)\) in the original weighted product, since each compatible true source head costs at most \(Ln\) and \(\sum_Cm_C\le n^4\). If the extracted three rich head carriers on a genuinely retained nonhyperplane surface are all planar, this theorem now pays that entire case. At least one must be nonplanar on any surviving nonhyperplane. The arbitrary raw hyperplane, the mixed planar/nonplanar cases, and the diffuse phase gap remain distinct.

[Exact leading-form regression](../experiments/check_three_planar_head_elliptic_poles.py) checks the weighted noncubes, the equal-order branch identity and the proportional-plane quadric. These algebra checks are not a constructed finite-field or integer density model.
