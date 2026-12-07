# Boundary contact divisibility for the actual raw-head Stein field

**Unrestricted fixed-cubic eighth moment OPEN.** This is an independent receiver for the physical raw coordinate on an actual bounded-degree complete-intersection surface, not for a freely supplied native chord score. It does not assume rational singularities or genus zero of its Stein base. A simple boundary contact enforces the trivial raw Stein field, even on a normal carrier with bad singularities elsewhere. One consequence is a degree-nine pencil for every normal raw cubic cut whose actual boundary contains two distinct coordinate Fermat cubics.

Let
\[
 S=V_C\cap\{Q_d=0\}\subset\mathbb P^4
\]
be a geometrically integral, normal actual fixed-cubic carrier in a smooth signed cubic threefold, with \(W\) its homogenizing coordinate. Let \(H=S\cap\{W=0\}\) be the actual effective Cartier divisor on the smooth Fermat cubic surface \(V_\infty\). Fix a physical slot \(i\), use \(x_i=X_i/W\), and let
\[
 D_i=V_\infty\cap\{X_i=0\}.
\]
This is the fixed smooth plane Fermat cubic. Work first geometrically, with the actual Stein field of \(x_i\) in the function field of \(S\). Denote the finite degree of its base map \(B_i\to\mathbb P^1_{x_i}\) by \(k_i\). Assume \(D_i\) is not a component of \(H\).

## 1. A local contact is divisible by the actual Stein degree

For each geometric point \(P\in H\cap D_i\) write
\[
              r_P=(H,D_i)_P .
\]
Then
\[
                        k_i\ \mid\ r_P                      \tag{1}
\]
for **every** such point. In particular it is the minimum (and indeed the gcd) of the physical local contacts that controls the raw Stein degree, not the maximum contact of the possibly singular boundary. This is a degree-divisibility statement, not only a residue count for one chosen prime.

Here are the local coordinates and multiplicities. Work over an algebraic closure \(k\) of the ground field and normalize projective coordinates by one nonzero coordinate at \(P\). Since \(V_C\) and \(D_i\) are smooth and \(D_i\) is cut on the ambient threefold by \(W=X_i=0\), take regular completed ambient coordinates \(u=X_i,\ v,\ W\), with \(v\) a parameter along \(D_i\) centred at \(P\). If \(g(u,v,W)\) is the defining function of \(S\), then \(g(0,v,0)\) has exact order \(r_P>0\) and is not identically zero, by the stated absence of the component \(D_i\). In the finite-coordinate chart of the closure of the graph of the actual rational map \(x_i\), put \(u=tW\). This chart is locally cut by \(g(tW,v,W)\) with no extra component supported on \(W=0\): \(W\) does not divide it, since \(g(0,v,0)\ne0\), and off \(W=0\) it is exactly the original graph. At the generic point over \(P\) with \(t\) transcendental, the completed equation is
\[
                   g(tW,v,W)=0\quad\text{over }k(t)[[v,W]].
\]
By formal Weierstrass preparation this is finite free of rank \(r_P\) over \(k(t)[[W]]\); reducing modulo \(W\) leaves order exactly \(r_P\) in \(v\). Equivalently, over \(k(t)((W))\) the sum of the degrees of the complete branches is \(r_P\). The rings here come from an excellent reduced characteristic-zero graph, so normalized branches compute the geometric generic exceptional residue fields (or one may take their completions); no repeated top homogeneous factor is silently identified with one branch.

The finite map from the true Stein base is retained on the **normalization of the actual graph**: every function integral over \(k[t]\) in \(k(B_i)\subset k(S)\) is regular on its normal \(t\)-affine part. Thus on every local branch just described, at its generic divisor over \(P\), the residue field contains \(k(B_i)\) over \(k(t)\). The generic \(t\) is preserved, so the map on that residue field is not a constant specialization. For each complete branch its residue degree \(f\) is therefore divisible by \(k_i\). Its extension degree over \(k(t)((W))\) is \(ef\), where \(e\) is the corresponding ramification index (these are finite complete discrete-valuation extensions in characteristic zero). Summing the branch degrees proves (1). This proof works for repeated boundary components **other than** \(D_i\); when \(D_i\subset H\), \(g(0,v,0)\equiv0\), and (1) is not asserted.

As a check on the geometry: an isolated base point \(P\) as above is genuinely a nonextension point of the raw pencil. If \(u/W\) or \(W/u\) were regular in its normal local ring, the ideal \((u,W)\) would be principal there and could not have isolated height-two support. One cannot discard these exceptional graph places just because no smooth physical affine row lies on the boundary.

## 2. Two coordinate components in degree three already force a degree-nine head

Suppose \(d=3\) and \(H\) contains two distinct actual coordinate Fermat cubics \(D_k,D_l\). As divisors on the smooth Fermat surface \(V_\infty\),
\[
                   H=D_k+D_l+V_\infty\cap\{\lambda=0\}
\]
for an actual projective plane \(\lambda=0\). Indeed the effective residual divisor has class one hyperplane, whose complete linear system is cut by planes. Repetitions of \(D_k,D_l\) are allowed in the residual term. At least one of the two remaining coordinate cubics \(D_i\) is not a component: all four have degree three and \(H\) has degree nine. Pick any such \(i\) once.

Each of \(D_i\cap D_k\) and \(D_i\cap D_l\) consists of three distinct points spanning its actual coordinate line in \(\{X_i=0\}\). Their intersections with the Fermat surface are transverse as curve intersections (the two zero coordinate functions are independent in the tangent plane); there are no geometric points with three zero coordinates. The residual plane cannot contain both triples: it would contain the two distinct lines in \(\{X_i=0\}\), hence be that plane itself, contrary to \(D_i\not\subset H\). At a point of either triple missing the residual plane there is exactly one transverse component of \(H\). Its contact with \(D_i\) is therefore \(r_P=1\), and (1) gives \(k_i=1\). In the particular nonreduced case \(H=2D_k+D_l\), take a point of \(D_i\cap D_l\); the repeated component is absent there. No singularity classification, Jacobian rank, or rational point bound over a moving genus-one base is needed.

The generic physical \(x_i\)-fibre is geometrically integral, because its actual Stein field is trivial. It has affine closure degree \(9\): the plane pencil section has total degree \(3d=9\) and no fixed boundary curve, since \(D_i\) is not a component. Generic integrality and this degree persist away from boundedly many head values, uniformly in the fixed-degree coefficient family. At ordinary head values the [Paredes–Sasyk integral curve bound, Theorem 1.9](https://arxiv.org/pdf/2101.12174#page=3) gives \(L M^{1/9}\) true integer points in the three remaining physical slots. There are at most \(n\) actual heads, and each of the bounded exceptional heads costs \(Ln\) by fixing another root and using the true nonzero binary difference/sum receiver (with its paid zero-score branch). Thus the whole true row roster on this \(S\) costs
\[
                           \ll_D L n(1+M^{1/9}).
\]
If \(J\) such surfaces at each exact level are genuinely supplied with original opposite weights \(m_C\), use \(\sum_Cm_C\le n^4\); the original paired mass is \(\ll_D L J n^5(1+M^{1/9})\). This is a conditional normal-carrier price, not a construction of such surfaces and not a diffuse or global \(n^5\) closure.

[Exact Fermat contact regression](../experiments/check_support_raw_head_contact_divisibility.py) exercises all slot choices and residual planes over a split good prime, including repeated coordinate planes; the geometric argument above also proves the characteristic-zero statement.


## 3. A horizontal actual Fermat boundary component pays a positive-genus base

A different case gives a fifth-scale cut without the normality of the *rest* of the boundary and without any coefficient-height or uniform rank hypothesis. Suppose \(D_i\) is an actual component of \(H\), the ratio \(X_i/W\) is finite at its generic point on the normal surface, and its residue \(R_i\in\mathbb Q(D_i)\) is **nonconstant**. In particular, this holds when the two valuations are equal and their leading ratio on the physical Fermat cubic is nonconstant. If the true raw Stein base \(B_i\) has positive genus, then there are at most 16 possible physical \(x_i\) values, and the entire actual row count is \(Ln\).

Indeed the true finite base map \(B_i\to\mathbb P^1_{x_i}\) extends over the normal local ring at the generic \(D_i\): \(x_i\) is finite there, and each function in the finite integral closure of \(\mathbb Q[x_i]\) is integral over that normal ring. Reduce to its residue field. Since the actual \(x_i\) residue is nonconstant, this is a dominant rational map \(D_i\dashrightarrow B_i\) over \(\mathbb Q\), extending to a nonconstant morphism of smooth projective curves. Riemann–Hurwitz from genus one forces \(g(B_i)=1\). Choosing the image of a rational Fermat flex as origin makes it a \(\mathbb Q\)-isogeny.

After the harmless changes of signs in its three remaining coordinates, the fixed elliptic \(D_i\) is the smooth cubic \(A^3+B^3+C^3=0\). By Fermat for exponent three its only rational points are the three coordinate flexes with a zero coordinate, so it has rank zero. Hence \(B_i(\mathbb Q)\) also has rank zero and, by Mazur's rational torsion theorem, at most 16 points. Every actual affine physical row of the normal surface maps to a rational point of \(B_i\) by the same integrality argument on the affine chart, and sees its actual integer \(x_i\); no height conversion or variable-field torsion estimate is used. Fixing one of these finitely many physical heads costs \(Ln\) by the true binary completion rule with its usual zero-score branch. With the original opposite weights this gives \(LJn^5\) for a supplied menu of \(J\) such carriers per true level. The argument **does not** infer a horizontal residue from \(D_i\subset H\), or apply when it is constant, a pole, or \(B_i\) has genus zero.


## 4. The doubled two-coordinate raw quartic is also paid at degree twelve

Suppose \(d=4\), \(S\) is geometrically normal, and its actual boundary is
\[
                         H=2D_k+2D_l,\qquad k\ne l .
\]
Then the entire actual carrier costs \(L n(1+M^{1/12})\), or \(Ln\) directly. No rational-singularity hypothesis is needed. This is a specific nonreduced quartic, not a classification of all degree-four surfaces.

For the two other physical heads \(i,j\), the hypothesis of §1 holds. Each contact at \(D_i\cap D_k\) or \(D_i\cap D_l\) is exactly two, because the coordinate cubics meet transversely and no three meet; likewise for \(j\). Thus \(k_i,k_j\) divide two. Suppose both true bases have positive genus. Then \(k_i=k_j=2\). At **every** of the six base points for either head, the completed graph has rank two and a branch residue containing its degree-two Stein extension. Hence there is just one complete branch, with \(e=1,f=2\), and its residue is the positive-genus quadratic field of the true base. This assertion holds at *all* six contact points, not just at a point where a nonrational singularity was found.

Modulo the actual cubic equation and a nonzero scale, write \(Q_4=X_k^2X_l^2+W Q_3\). This normalization follows by equality of top divisors and subtraction of the multiple of the degree-three Fermat equation from the top part. At \(P\in D_i\cap D_k\), \(X_l\ne0\); use ambient regular transverse coordinates in an affine projective chart
\[
           u=X_i,\qquad v=X_kX_l,\qquad W.
\]
The local equation is \(g=v^2+W q(u,v,W)\), with \(q(u,0,0)\) the actual restriction of \(Q_3\) to \(D_k\) up to the chart's harmless unit. Formal completing the square in the \(v\) direction, with \(u,W\) kept as parameters, gives
\[
                   g=V^2+W b(u,W),\qquad b(u,0)=q(u,0,0).
\]
For precision, the unique critical \(v_0(u,W)\) comes from the \(v\)-derivative \(2v+Wq_v\) and has \(v_0\in(W)\); the remaining coefficient of \((v-v_0)^2\) is a unit with square root. Dividing the critical value by \(W\) gives the displayed restriction. The quadratic is reduced, so \(b\) is not identically zero. On the actual graph \(u=tW\), if \(a=\operatorname{ord}_{(u,W)} b\), its discriminant over \(k(t)((W))\) has leading power \(W^{a+1}b_a(t,1)\), with nonzero polynomial \(b_a(t,1)\) of degree at most \(a\). For even \(a\) the branch is ramified, with residue degree one. For \(a=1\) the quadratic residue is split or has genus zero, because the polynomial has degree at most one. Thus the forced positive-genus degree-two residue requires \(a\ge3\). In particular \(Q_3|_{D_k}\) vanishes to order at least three at each of the three points of \(D_i\cap D_k\); \(u=X_i\) is a uniformizer on \(D_k\) there. The identical argument for head \(j\) imposes order at least three at the three distinct points of \(D_j\cap D_k\). These two triads are disjoint. A nonzero degree-three section on the plane Fermat cubic has zero-divisor degree nine, not at least 18, so \(Q_3|_{D_k}\) would vanish identically. Then \(g=v^2+Wq\) has zero differential along the generic \(D_k\), since \(q\in(v,W)\) there. This contradicts regularity in codimension one of the actual normal surface.

Therefore at least one of the complementary heads has a rational geometric Stein base. It is rational over \(\mathbb Q\) whenever there is any actual physical row (the normal affine map supplies a rational point). If \(k=1\), its actual generic fibre has degree 12 and is geometrically integral by the same no-fixed-loss argument as §2. If \(k=2\) with more than one pole, the [rational Stein norm receiver](https://github.com/Su-long-ai/math/blob/e6b78c74262a54e11f5d599438770b18bf9e9ccc/notes/support-native-stein-rational-boundary-prices.md) pays only \(L\) true integer heads. For one pole write \(x=P_2(t)\); integrality makes \(t\) regular on the normal affine part, and \(\operatorname{ord}_{D} t\ge-\operatorname{ord}_{D}W/2\) on every boundary divisor. Thus \(t\) belongs to \(H^0(S,\mathcal O(H))\), spanned by the actual linear sections by the complete-intersection Koszul sequence. Its top affine-linear part would have to vanish on the support of \(H\), impossible with both distinct nondegenerate coordinate cubics \(D_k,D_l\). This leaves only the first two cases, giving the asserted price with the original binary/finite-head rules and the uniform affine degree bound.

The companion regression also verifies the exact degree-nine section ledger: all six triple vanishing conditions on the two disjoint Fermat triads leave only the Fermat equation itself among homogeneous cubics in the three surviving coordinates.
