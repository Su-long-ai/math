# Pure homogeneous raw quadrics cannot carry the remaining native genus-three curves

**Unrestricted scalar theorem OPEN.** This is a characteristic-zero exclusion for one real low-degree carrier type in the concentrated alternative. It is not an upper for arbitrary raw quadrics, and does not manufacture a raw quadric source. In particular, it concerns **native chord-score fibres**, not fixed-raw-head slices.

Let \(C\in\mathbb Q^\times\), and suppose
\[
 S:\quad x^3-y^3-z^3+w^3=C,\qquad Q(x,y,z,w)=0
\]
is the geometrically integral degree-six complete-intersection carrier, with \(Q\in\mathbb Q[x,y,z,w]\) a geometrically irreducible homogeneous quadratic form. Allowing each slot its actual literal sign gives all the signed pure-cube versions. Write \(a=x^3-y^3\), \(b=a-C=z^3-w^3\), and assume \(a\) nonconstant. There is no geometric component of the generic native fibre with normalization of genus three whose two primitive elliptic maps to the actual chord curves have degrees in \(\{3,6\}\). In particular this deletes the homogeneous-quadric part of the remaining \((3,3)\), \((3,6)\) shapes in [the pure partial-level reduction, §3](https://github.com/Su-long-ai/math/blob/6d78c271f878d1f2f860bffde1ebfcd8399c4c32/notes/support-native-genus-three-partial-level.md). The shape \((3,9)\) is unavailable by the raw projection degree itself.

## 1. Read the **total** raw projection degrees first

Work over \(\overline{\mathbb Q(a)}\) in
\[
 E_a\times E_b,\quad E_a:\ X^3-Y^3=aU^3,\quad
 E_b:\ Z^3-W^3=bV^3.
\]
On the actual affine open the native fibre is unchanged. Write \(Q=Q_{20}+Q_{11}+Q_{02}\) by pair degrees. Over the generic point of one chord curve, the equation on the other chord is quadratic (or linear), so the full degree of either projection of the actual components is at most six. A selected geometric component has each actual projection degree divisible by the corresponding primitive degree: the map on the Jacobian factors by the primitive elliptic quotient, then by an isogeny. The geometric generic components are Galois conjugate because the original \(S/\mathbb Q\) is integral. Thus on the hypothesized genus-three branch each **total** degree is three or six, and every geometric component is genus three. There are at most two components. In particular do not assume that the two selected degrees of three already make the whole curve bilinear.

We show that total projection degree three to the first chord forces \(Q_{02}=0\). If \(Q_{02}\ne0\), its restriction has finite projection degree six minus the losses at the three infinities of \(E_b\). An infinity point \(V_j\) can lose degree only if \(Q_{02}(V_j)=0\), and then the order lost is one or two: for \(V\) the local parameter on \(E_b\), the direction has expansion \(V_j+bV^3V'_j+O(V^6)\). The next two coefficients of the homogenized quadratic are \(Q_{11}(P,V_j)\) and \(Q_{20}(P)\), with \(P\) the generic first raw pair. If both vanish identically, then \(Q_{20}=0\) and the linear form vanishing on \(V_j\) divides both \(Q_{11}\) and \(Q_{02}\), contradicting geometric irreducibility of \(Q\). Those coefficient identities can be read in the generic first cubic's function field, since a nonzero polynomial of degree at most two cannot vanish on that cubic. A nonzero rational binary quadratic can vanish at the lone rational infinity point, or at the conjugate pair, but not at all three. Loss at the rational point is at most two; losses at the conjugate pair are equal and even in total. Loss exactly three is impossible. The opposite case is symmetric. A total degree of six means that the corresponding pure-pair quadratic is nonzero at every infinity.

On the affine part the generic curve is smooth. Indeed at a smooth point of the quadric cone a dependency \(\nabla F=\lambda\nabla Q\) with \(F=x^3-y^3-z^3+w^3\) contradicts Euler's identities \(3C=\lambda\,2Q=0\). If \(Q\) has rank three, its vertex line intersects \(F=C\ne0\) in finitely many points; rank four has no projective vertex. The generic fibre on the remaining smooth locus is smooth in characteristic zero (critical components are vertical over the \(a\)-line). This also guarantees reducedness on the affine open.

## 2. Degrees \((3,3)\) and \((3,6)\)

If both total degrees are three, \(Q=Q_{11}\) is bilinear of rank two as a pair-to-pair matrix (rank one would factor). The two projective direction maps to \(\mathbb P^1\) are identified by a Möbius map. Each is a cyclic triple cover of the direction line, with its three Fermat infinity directions the only branch points and local Kummer exponents all \(-1\bmod3\). If the branch sets overlap in \(k<3\) points, their Kummer classes are independent because the supports differ. The compositum has degree nine; each shared branch still has cyclic inertia three, so Riemann–Hurwitz gives genus \(10-3k\in\{10,7,4\}\). If the supports agree, the two Kummer classes agree over the geometric field because the ratio has divisor divisible by three on \(\mathbb P^1\); the product splits into three genus-one components. No genus three occurs.

If the totals are three and six, one pure-pair term is absent. The leading term of the other pair cannot vanish at its infinity points. To be explicit, for \(Q=Q_{20}+Q_{11}\) the minimal product equation is
\[
             V Q_{20}(X,Y)+U Q_{11}(X,Y;Z,W)=0,
\]
of bidegree \((2,1)\). At both infinities this has a nonzero linear coefficient of \(V\), hence is smooth. If \(U=0,V\ne0\) the equation has no points. If \(V=0,U\ne0\), the equation is the genuine nonzero fixed line \(Q_{11}(X,Y;V_j)=0\) on \(E_a\) (zero identically would lower total projection degree below three). The restriction of the score to that affine line is a nonconstant polynomial whenever there are generic finite intersections, so those intersections are transverse at generic \(a\). The affine part is already smooth. There is one geometric component in the hypothesized case (two would each contribute at least three to the degree-three side). The complete divisor has arithmetic and geometric genus \(1+3\cdot6=19\) by adjunction on the product of elliptic curves.

## 3. Total degrees \((6,6)\): at most 20 units of delta

The minimal complete divisor is now
\[
 Q(V(X,Y),U(Z,W))=0
\]
of bidegree \((2,2)\), with no one-sided boundary and only the nine points with both pairs infinite. It is reduced by §1 and has arithmetic genus \(1+6^2=37\). On each pair fix one nonzero projective coordinate equal to one; locally the two direction vectors have expansions
\[
 A(u)=A_0+a u^3 A_1+O(u^6),\qquad
 B(v)=B_0+b v^3 B_1+O(v^6),
\]
with \(A_0,A_1\) and \(B_0,B_1\) each independent. In the blow-up chart \(v=ur\) the strict transform is \(Q(rA(u),B(ur))=0\), and the boundary polynomial in \(r\) has nonzero quadratic and constant terms. Distinct roots are the two distinct tangent directions of an ordinary node, with \(\delta=1\).

Suppose the root \(r_0\ne0\) is repeated. Let \(P=(r_0 A_0,B_0)\) and \(m=r-r_0\). The radial derivatives of \(Q\) along \(A_0,B_0\) vanish at \(P\), from the double root and homogeneity. The first possible angular coefficient is \(a P_1+b P_2\) times \(u^3\), where \(P_1,P_2\) are the partial derivatives in the two complementary angular directions (including nonzero powers of \(r_0\)). If nonzero, the strict local shape is \(\text{unit}\cdot m^2+\text{unit}\cdot u^3+O(u^3m,u^6)\); the original plane curve has \(\delta=2\) (first blow-up contributes one and the remaining ordinary cusp contributes one; equivalently its Puiseux exponents are \(2,5\)). There is no \(u\) or \(u^2\) angular perturbation in the pure case.

Since \(b=a-C\) and \(C\ne0\), the angular coefficient vanishes identically only if \(P_1=P_2=0\), hence \(P\) is a vertex. This can occur for at most one pair of infinity directions, and only in rank three. Put \(m=u^3 t\) and divide by \(u^6\). The limiting quadratic is
\[
 Q(t D+a A'+b B'),\qquad
 D=(A_0,0),\quad A'=(r_0A_1,0),\quad B'=(0,r_0^3B_1).
\]
The three displayed vectors are independent modulo the vertex \(P\). The induced ternary quadratic is nondegenerate, and \(Q(D)\ne0\); its \(t\)-discriminant is a nonzero homogeneous binary quadratic in \(a,b\) by the Schur complement. It is not identically zero on \(b=a-C\), an affine line not through the origin. Thus the two \(t\)-roots separate. In the original coordinates the two smooth branches \(v=r_0u+t_\pm u^4+\cdots\) have contact four, so \(\delta=4\).

The total geometric delta is at most \(8\cdot2+4=20\). In the hypothesized one-component case genus three would require \(\delta=37-3=34\). In the equally important **two conjugate components** case, both genus three, the normalization formula \(p_a=\sum g_i+\sum\delta-r+1\) requires \(\delta=32\). Neither is possible. This uses only the physical pair projection degrees and the filled-in native fibre; it makes no assertion that a chosen component is the whole surface over the nonclosed score field.

[Exact regression](https://github.com/Su-long-ai/math/blob/646f85e5083fe6fd5e22584fa6086b50ba7c0908/experiments/check_support_pure_homogeneous_raw_quadric_native_genus.py): positive, distinct raw rows on rank-four node and cusp models and a rank-three vertex model; actual levels \(1176,-22752,574\). The regression calculates local jets and the nonzero vertex discriminant \(-C(2a-C)/9\), confirms all pure-pair leading terms at the three directions, and checks both normalization and cyclic-cover genus tables. The scope does not include affine lower terms in \(Q\), nonpure cubics, genus \(>3\), or the diffuse branch.
