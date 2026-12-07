# Ternary cubic levels: a nonpure Picard criterion and a fifth-scale one-pole cut

**Unrestricted scalar eighth moment OPEN.** Use a fixed integral depressed cubic \(f(Z)=Z^3+\kappa Z\), a positive score-injective tail \(A\subset[1,M]\), \(n=|A|\), and signed actual roots in \(A^\pm=A\cup(-A)\). At a fixed genuine nonzero four-root score \(C\), expose an actual slot \(x\) and write the other three signed slots as
\[
 X_K:\quad f(z_1)+f(z_2)+f(z_3)=K,\qquad K=f(x)-C.
\]
Signs of the slots may be exchanged by fixed original symmetries. Heights are bounded by a fixed power of \(M\); \(L=M^{o(1)}\). These statements price actual rows, not a new choice of leading coordinate or curve for every row in an unchanged modular mask.

## 1. All rational one-pole plane cubics, and all one-pole rational carriers of degree at most three

Let “one pole” mean **one geometric point on the normalization above the infinity plane**. Across *all* geometrically integral rational one-pole plane cubics on all the true levels \(K=f(x)-C\), there are \(O_\kappa(Ln)\) actual rows at each \(C\ne0\). The same assertion holds for all rational one-pole carriers of degree at most three, including nonplane carriers in the statement. The reductions below also include the rational line exceptions; the relevant curves may be chosen adaptively.

The infinity curve \(E_\infty\) is the smooth Fermat plane cubic \(z_1^3+z_2^3+z_3^3=0\). For a plane cubic carrier, its line at infinity intersects \(E_\infty\) at a single geometric point with multiplicity three. It is a flex tangent; the Hessian shows that the three rational choices are the tangents at the permutations of \([1:-1:0]\). Thus, after one of three permutations, the carrier has plane \(z_1+z_2=a\) with \(a\in\mathbb Z\) on the actual rows. Set \(b=z_1-z_2\), \(z=z_3\). The section is
\[
 \frac{3a}{4}b^2+f(z)+\frac{a^3}{4}+\kappa a=K.                 \tag{1}
\]
If \(a=0\), the first two signed slots cancel and \(f(x)-f(z)=C\) is a nonzero binary divisor problem. This leaves at most \(Ln\) rows including the free cancelling slot. If \(a\ne0\), the unique projective infinity point in the \((b,z)\)-plane is smooth: the coefficient of \(b^2W\) is \(3a/4\). Since a smooth plane cubic has genus one, a geometrically integral rational section must be singular at a finite point. Differentiation gives the exact conditions
\[
 b_0=0,\quad f'(z_0)=0,\quad K=\frac{a^3}{4}+\kappa a+\gamma,\qquad
 \gamma=f(z_0).                                               \tag{2}
\]
Here there are at most two fixed choices of \(\gamma\), and only rational ones can occur in (2). For \(\kappa\ne0\), \(f(z_0)=(2\kappa/3)z_0\), so a nonrational critical point is not silently admitted.

To price the union, expose the *true singleton* \(z\in A^\pm\), not the other full three-root row or an arbitrary locus-dependent \((x,a)\). Equation (1) reads \(3a b^2=4(\gamma-f(z))\). For a nonzero right side it gives a signed divisor menu for the actual \(a\) (clear the fixed denominator of \(\gamma\)), then at most two \(b\)'s. Equation (2) reads \(x\) by a cubic. If the right side is zero, \(b=0\), there are at most three \(z\)'s, and \(a=2z_1\) has \(O(n)\) actual choices. This proves the uniform bound for the entire union. In the pure case an affine singular section has \(a^3=4K\), so its integral levels have \(K=2r^3\); the preceding argument needs no exceptional-level theorem and applies to all \(\kappa\).

For the nonplane assertion, a geometrically integral rational curve with one geometric pole has normalization \(\mathbb P^1\) over \(\mathbb Q\): the unique point above infinity is itself rational (and gives the rational parametrization). Its coordinate functions are polynomials \(P_i(T)\) with maximum degree \(d\le3\); this follows by pulling back the hyperplane class. The top coefficients of the cubic identity have sum of cubes zero. Fermat's theorem at exponent three implies one vanishes and the other two are opposite. After a permutation let \(U=P_1+P_2\), \(V=P_1-P_2\), and \(Z=P_3\). Then \(\deg V=d\), \(\deg U,\deg Z\le d-1\). If \(U\) is nonconstant, the term \(3UV^2/4\) has degree at least \(2d+1>3(d-1)\) for \(d\le3\), contrary to the constant identity (1) with \(a\) replaced by \(U\). Hence \(U\) is constant and the curve is already in the treated plane. If \(U=a\ne0\) the affine polynomial \(f(Z)+3ab^2/4+a^3/4+\kappa a-K\) is geometrically integral (odd degree in \(Z\) prevents its cubic from being a square); thus a positive-dimensional image is the plane cubic itself. A non-geometrically-integral bounded-degree \(\mathbb Q\)-curve has only boundedly many rational points, by intersecting conjugate components, which is a different statement from pricing arbitrary unions of such curves.

Squaring/summing original levels: if \(m_C\) denotes the true uncut row count, \(\sum_Cm_C\le n^4\), the union above on either true shore of the actual \(C\)-product costs at most \(\sum_{C\ne0} O_\kappa(Ln)m_C=O_\kappa(Ln^5)\). Original weights in \([0,1]\) are preserved by domination. This is an absolute cut; no arbitrary late prime names are included.

## 2. A nonpure rank-one criterion with a globally paid exception

Assume \(\kappa\ne0\) and smooth projective \(X_K\), with \(K\ne0\). Write \(c^2=-\kappa/3\), \(\gamma=f(c)\). The only singular levels have \(K=\pm\gamma,\pm3\gamma\); at infinity the surface is always smooth. Define
\[
 F_K(R)=R^3+\kappa R-K,\qquad
 B_K(W)=W(W-18)^2+108+729K^2/\kappa^3.                         \tag{3}
\]
If both cubics are irreducible over \(\mathbb Q\), the Galois-invariant geometric Picard group has rank one. One does not need irreducibility of any degree-nine direction polynomial. In the pure case the ordinary rank-one criterion at noncube \(K\) is the result cited in [Browning–Wilsch, §5](https://doi.org/10.1007/s00029-025-01074-1), with projective rank their affine rank plus one.

### The 27 lines and the signed permutation quotient

Use the standard facts that a smooth complex cubic surface has 27 lines spanning its geometric Picard space over \(\mathbb Q\), and that this space is all of second rational cohomology. Nine lines are indexed by \(i=1,2,3\) and \(r\) a root of \(F_K\): \(L_{i,r}\) has \(z_i=rW\) and the other two coordinates summing to zero. Indeed any line meets infinity outside the case of a line lying in \(E_\infty\), which is impossible. For a direction with one zero coordinate, scale the other two to \((1,-\zeta)\) with \(\zeta^3=1\). The square coefficient of the line parameter forces the two corresponding intercepts to be proportional to \((1,-\zeta)\); their contribution to the linear coefficient of the cube sum then vanishes. The remaining linear term is \(\kappa(1-\zeta)\), so \(\zeta=1\). This gives exactly the nine stated lines.

For each of the remaining eighteen lines, all three direction coordinates \(a_i\) are nonzero. Their sum \(s\ne0\), because \(\sum a_i^3=0\) and \(\sum a_i=0\) would imply \(3a_1a_2a_3=0\). Set
\[
 W_0=s^3/(a_1a_2a_3).
\]
To compute it, set \(a_3=1\), denote \(u=a_1+a_2,v=a_1a_2=(u^3+1)/(3u)\), and choose intercept \(b_3=0\) by translating the line parameter. The first two nonconstant coefficient equations give
\[
 (b_1,b_2)=\ell(-a_2^2,a_1^2),\qquad
 \ell^2=\frac{\kappa u}{u^2-u+1}.
\]
Here \(u,u+1,u^2-u+1\ne0\), by the direction identities and nonzero product. The constant equation is
\[
 K=\frac{\kappa\ell(a_1-a_2)((u-1)^3+2)}{3(u^2-u+1)}.
\]
Squaring, using \((a_1-a_2)^2=-(u^3+4)/(3u)\) and \(W_0=3u(u+1)^2/(u^2-u+1)\), gives \(B_K(W_0)=0\). Independently, the ordered triple \((a_i/s)\) is the triple of roots of
\[
 T^3-T^2+(1/3+1/W_0)T-1/W_0
\]
because its cube sum is zero, linear sum one, and product \(1/W_0\). Its discriminant is \(27K^2/(\kappa^3W_0^3)\ne0\). The line intercept is unique for a fixed direction, by the displayed formula for \(K\ne0\). There are thus at most six lines per \(W_0\); since \(B_K\) has three distinct nonzero roots on these smooth levels, all eighteen split into the three complete six-line orbits of the coordinate \(S_3\). The origin of an orbit may be selected over \(\overline{\mathbb Q}\); no rational line is presupposed.

For clarity calculate the coordinate \(S_3\) character on \(\mathrm{Pic}_{\overline{\mathbb Q}}\otimes\mathbb Q\). A transposition has as fixed locus one smooth plane cubic and one isolated infinity point; the cubic is \(2f(z)+f(z')=K\), smooth off the same four singular levels. A 3-cycle has three fixed points on the line with three equal coordinates and no fixed point on either other projective eigenspace (those eigenvectors have nonzero cube sum). Thus by the finite-order Lefschetz formula the traces on Picard space are \(-1,1\), respectively, after subtracting the \(H^0,H^4\) terms. This gives exactly one coordinate-trivial constituent (the hyperplane \(H\)), two copies of the sign, and two of the standard two-dimensional representation.

The nine \(L_{i,r}\) span the trivial and standard constituents. Each row-sum of their 3-by-3 array is \(H\) from the plane where the other two coordinates cancel. Each column-sum is \(H\) from the plane \(\sum z_i=rW\), by the identity \(\sum z_i^3-(\sum z_i)^3=-3(z_1+z_2)(z_2+z_3)(z_3+z_1)\). The intersection of distinct lines is one for equal \(i\) or equal \(r\), and zero otherwise. This follows by inserting their equations; the self-intersection of each line is \(-1\). The centered \(2\times2\) tensor subspace of coefficients (zero row and column sums) has intersection form \(-3\) times the ordinary Euclidean form and so injects. It is the product of coordinate standard and the standard permutation representation on the three roots of \(F_K\). Irreducible \(F_K\) rules out a Galois invariant in this part.

Take one formal alternating sum of the six lines for each root of \(B_K\). The three formal vectors form a signed permutation representation \(V\) for Galois; the choices of orientation only change basis signs. The map \(V\to\mathrm{Pic}^{\mathrm{sign}}\) is onto because the 27 lines span and all the coordinate-sign projections of the generators are supplied by these three orbits. Its kernel is one-dimensional. If \(B_K\) is irreducible, transitivity forces each coordinate of a kernel generator to be nonzero of the same absolute value. After basis sign changes the ordinary all-ones vector spans the kernel. Consequently every Galois element acts on \(V\) as an ordinary permutation of the three roots times a common sign \(\varepsilon\) (its action on the kernel). Hence
\[
             \mathrm{Pic}^{\mathrm{sign}}\cong
                    \varepsilon\otimes \operatorname{Std}_{B_K}.
\]
The standard rational representation of any transitive group on three letters is irreducible (already on a 3-cycle). A one-dimensional twist remains irreducible and has no invariants. This proves the criterion, not a merely generic assertion about line Galois orbits.

### Paying the entire exceptional stock

A rational root of \(F_K\) is an actual integer \(r\), since the cubic is monic. At each \(C\ne0\), \(f(x)-f(r)=C\) has \(L\) possible \(x\): the gap \(x-r\) divides the nonzero integer \(C\), and each gap leaves a nonconstant quadratic. No actual membership of \(r\) in \(A\) is needed.

If \(B_K\) has rational root \(w\), the denominator of \(w\) divides \(|\kappa|\). At any prime where \(w\) has negative valuation, the unique lowest valuation among the terms of \(w(w-18)^2+108\) is \(3v_p(w)\); it must be at least \(-3v_p(\kappa)\) by (3). Thus \(X=-\kappa w,Y=27K\) are integral points of the **fixed** smooth elliptic curve
\[
                  Y^2=X(X+18\kappa)^2-108\kappa^3.
\]
Smoothness follows by checking the cubic at its two critical points. By [Siegel's integral-point theorem](https://doi.org/10.1007/978-88-7642-520-2) there are only \(O_\kappa(1)\) such levels \(K\), not an \(x,C\)-adaptive varying elliptic family. Alternatively the fixed-curve Mordell–Weil theorem and canonical-height comparison give a polylogarithmic bound for height \(M^{O(1)}\), enough here. Adding \(K=0\) and the finite singular set is harmless. At a given \(C\) each fixed \(K\) gives at most three \(x\)'s. For each exceptional \(x\), enumerate one true remaining root; the other two form a nonzero signed binary sum with \(L\) choices, except for at most three first roots making that sum zero, where the last two cost \(O(n)\). Thus all exceptional rows cost \(O_\kappa(Ln)\) per \(C\), and \(O_\kappa(Ln^5)\) in the original two-shore product on nonzero \(C\), exactly as in §1.

It follows that away from this paid nonpure stock, **every geometrically integral \(\mathbb Q\)-defined curve has degree a multiple of three** (its numerical divisor class is a rational multiple of \(H\), and \(H^2=3\)). To justify integrality of the multiple, intersect with one geometric line, whose intersection with \(H\) is one. In particular degree three is precisely a plane section: its geometric Picard class equals \(H\) (torsion-free, as for a blow-up of the plane), whose complete system consists of plane sections. This is not an upper on unrestricted ternary points, on the number of arbitrary low-degree curves, or on higher-degree one-pole rational images.

[Exact regression](../experiments/check_ternary_nonpure_picard_and_one_pole.js) verifies the resolvent identities and one-pole arithmetic on real signed integer fixtures; it does not assert that a prescribed curve menu or a forbidden phase is supplied by excess.
