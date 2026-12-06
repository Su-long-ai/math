# Early rational-clearance by the actual relative quartic double sextic

**Unrestricted \(E_8\) is open.** In the actual live two-bank alternate curvature product, all bounded-degree rational curves carrying a geometrically constant relative quartic squareclass are globally paid, without naming the successful primes or the squareclass. The same proof pays rational base curves whose pulled-back double cover still has geometric genus zero. This applies to the [genuine all-live even-depth counterfamily](https://github.com/Su-long-ai/math/blob/b608961cf75c10d00c9a4a986468dd968bdf6fef/notes/support-native-all-live-even-curvature.md): that family remains a valid naked four-root obstruction, but its specified actual curve is one of the early exclusions in this stronger original global setting.

## 1. The actual branch divisor and its degeneracies

Fix the actual full old source \(E=(x,y,u,v)\) on the positive score-injective tail for \(f(z)=z^3+\kappa z\), with \(x,y>0,\ x\ne y,\ f(x),f(y)>0\). The lower source roots are used in completing the old exact level, not in the branch equations. Let \(a=y-x\), \(Q_f(X,Y)=X^2+XY+Y^2+\kappa\), \(k_E=Q_f(x,y)/a\), \(r=Y-X\). The literal curvature difference and alternate raw word are
\[
 \Lambda=\frac{\mathcal C_E(X,Y)}{a r},\quad
 \mathcal C_E=a Q_f(X,Y)-Q_f(x,y)r,\qquad
 \mathscr L=(r-a)(x-Y)(X-y).
\]
Represent \([\mathscr L\Lambda]\) by the homogeneous sextic \(B_E\) obtained by homogenizing
\[
                       \mathcal C_E\,r(r-a)(x-Y)(X-y)
 \tag{1}
\]
and multiplying by the nonzero constant \(a\) if the exact rational squareclass, rather than just geometric splitting, is needed. Indeed \(\mathscr L\Lambda=(\mathcal C_E \mathscr L a r)/(ar)^2\); homogeneity six is even, so on projective charts parity does not depend on the affine denominator. The four lines \(r=0,r=a,Y=x,X=y\) are genuinely distinct. The conic is smooth with centre \((-k_E,k_E)\), since
\[
 4(k_E^2-\kappa)=(a-2k_E)^2+3(x+y)^2>0.
\]
Also \(k_E\ne0\), by real score injectivity of these actual roots. There is no triple intersection of the four lines: their six nodes are
\[
 [1:1:0],\quad (x,x),\ (y,y),\ (2x-y,x),\ (y,2y-x),\ (y,x).
\]
The conic avoids every one of the six:
* Its leading homogeneous part is \(a(X^2+XY+Y^2)\), nonzero at \([1:1:0]\).
* At the two \(r=0\) nodes its value is \(a(3x^2+\kappa)\) or \(a(3y^2+\kappa)\). Each is nonzero because the corresponding positive physical score is positive, so \(x^2+\kappa>0\) or \(y^2+\kappa>0\).
* On \(r=a\) it meets precisely \(P=(x,y)\) and \((-y,-x)\), by the two opposite ordinary sums with that same gap. Neither is the node \((2x-y,x)\) or \((y,2y-x)\) for positive distinct \(x,y\).
* The swapped node \((y,x)\) gives \(2a Q_f(x,y)\ne0\).

Thus the branch sextic is reduced, with only ordinary double crossings and possible ordinary order-two conic–line tangencies. It has no concealed triple branch point. Exact \(r=0\), \(\mathcal C_E=0\), or \(\mathscr L=0\) gives an undefined class and cannot be counted as a class carrier; on an exact \(\mathscr L=0\) face all marked factors dividing \(D_*=\mathcal C_E\) are numerator-dead.

## 2. Non-uniruledness and a **uniform finite early list**, not a catalogue of integers

Let \(X_E\) be the double cover of \(\mathbf P^2\) branched over (1), written \(w^2=B_E\) in \(\mathbf P(1,1,1,3)\), over \(\overline{\mathbf Q}\) (or \(\mathbf C\)). At a transverse branch crossing the singularity is \(A_1\); at a tangency the local equation can be written \(w^2=y(y-x^2)\), equivalently a product of two coordinates equals \(x^4\), giving \(A_3\). There are no other singularities from the branch and the weighted vertex is not on \(X_E\). The sextic double-cover canonical formula gives
\[
 K_{X_E}=\pi^*(K_{\mathbf P^2}+\mathcal O(3))=0;
\]
its Du Val resolution is crepant and is a K3 surface. In particular the surface is not uniruled. One can see the needed implication directly: any positive-dimensional family of distinct rational curves sweeping \(X_E\) gives a dominant evaluation map from \(\mathbf P^1\) times a parameter variety. At a general smooth parameter, restrict the latter to a curve in a transverse tangent direction to obtain a dominant map from a ruled surface. After compactifying the curve and resolving indeterminacy, a nonzero two-form on the smooth K3 would pull back under this generically finite dominant map in characteristic zero. That is impossible on a blow-up of a ruled surface.

Fix a degree bound \(D\). For a geometrically integral rational plane curve \(U\) of degree at most \(D\) not inside the branch, pull \(B_E\) to its normalization \(\mathbf P^1\). Count the odd valuations there, with multiplicity parity and including infinity (divide by an even-degree affine denominator, or use the degree-\(6\deg U\) homogeneous pullback). This definition automatically includes contacts above a singular point of \(U\), multiple intersections and repeated zeros. If there are no odd points, the two components of its inverse image are rational, each projecting with degree one. If there are exactly two, the connected double cover has genus zero by Riemann–Hurwitz and projects with degree two. The first case includes a globally constant squareclass on \(U\) for **any** prescribed rational class: the constant disappears over \(\overline{\mathbf Q}\). The second case includes nonconstant functions with rational double-cover normalization. At four or more odd places this argument does not pay the curve.

Every rational lift in these two cases admits a map from \(\mathbf P^1\) whose projected three homogeneous coordinates have common degree \(e\le2D\) with no common zero, and whose \(w\)-coordinate has degree \(3e\). Indeed the projected map is its finite degree-one or degree-two map onto \(U\), and the pullback of the degree-three covering line bundle has degree \(3e\). Equivalently the homogeneous pullback of \(B_E\) admits the displayed square root of degree \(3e\) on the normalized lift. The space of maps for each \(e\) is the coefficient space of these four polynomials subject to the identity \(w^2=B_E\), and the open conditions of basepoint-freeness and nonconstant projection. It has a uniformly bounded number of irreducible components, because the numbers and degrees of its polynomial equations depend only on \(D\) (use the elementary degree/Bezout component bound). If one irreducible component had infinitely many distinct image curves, its evaluation would sweep the irreducible surface \(X_E\), contradicting non-uniruledness just proved. Thus each component contributes at most one image. Projection shows that the entire list of such plane \(U\)'s has size \(O_D(1)\), for the actual \(E\), uniformly across all constant rational class choices. This reasoning does not require rational parametrizations of individual \(U\)'s over \(\mathbf Q\), nor trying to add points over their record-dependent quadratic fields.

## 3. Use the actual early list on the actual global source

For any candidate \(U\) containing more than \(D^2\) genuine pairs in the **whole** original \(A^2\), its conjugates coincide by Bezout, so it is defined over \(\mathbf Q\). Its primitive integral defining equation of degree \(d=\deg U\le D\) has polynomial coefficient height \(M^{O_D(1)}\): interpolate all degree-\(\le d\) monomials on those actual pairs. The kernel is one-dimensional by Bezout and a primitive kernel vector is given by bounded-size minors of the integer evaluation matrix. This is an early condition on \(E\) and the original dictionary \(A\), not on any successful conductor, label or masked row. The \(O_D(1)\) smaller curves contribute only \(O_D(L)\) true targets for each full \(E\) (both upper roots are then given among the bounded pairs, and the old nonzero binary score difference completes the other two). That is globally \(O_D(Ln^4)\) physical mass; the true old \(t\) and new \(D_*=\mathcal C_E\) attachments on their nonzero branches cost only \(L\).

Take the product of the bounded list of polynomial-height equations of the larger early curves. It is a bounded-degree genuinely transverse test in [§4 of the original growing-bank theorem](https://github.com/Su-long-ai/math/blob/eeca88ca7b45b78d67107c65acb61a2203fa554f/notes/original-two-growing-banks-and-curvature-fields.md): no included curve is the entire characteristic-zero curvature conic. Hence on the same original aggregate after that verified five-root global pruning, there is an actual positive-power live subproduct avoiding the vanishing of this very test at every factor. A true target on an included curve would make the exact product zero as an integer, and thus make it zero modulo every possible good prime. Those carriers are therefore globally paid, even if all of their own actual prime marks were individually live before this extra transverse selection. No supplied prime menu, norm-field label or small-height splitting field has been assumed.

**Boundary.** This clears all bounded-degree rational carriers of the stated type. It does not assert that a large set of isolated actual points sharing a numerical squareclass has an early rational carrier; nor does it clear moving curves of positive genus on the double sextic. The arbitrary global prime/class summation and the scalar main theorem remain open.

[Exact regression](../experiments/check_support_native_curvature_double_sextic.js) checks 5,040 nondegenerate physical branch layouts, 25,200 finite pair-of-lines nodes off the conic, and 2,000 exact samples on the actual all-live splitting line. The geometric proof, not these finite tests, gives the uniform list.
