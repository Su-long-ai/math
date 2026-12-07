# Further payable pure-cube score surfaces: polynomial graphs and conic cylinders

**Unrestricted scalar theorem OPEN.** On one exact nonzero pure score \(\sum z_i^3=C\), this gives three arithmetic payments in the whole-surface alternative of the [raw degree compression](https://github.com/Su-long-ai/math/blob/b2871b67430f9301b93fc36982ae810568840611/notes/support-whole-raw-surface-native-fold.md) and the [same-surface rich-head gate](https://github.com/Su-long-ai/math/blob/ec90339e69cbdc183582e8a2f87092c7f5a1c5bd/checkpoints/original-same-surface-multihead-and-genus-three-gate.md). Every counted point reads the original true signed raw integers, with \(n\) possible values per slot, \(|z_i|\ll M\), \(L=M^{o(1)}\). Coefficients are of fixed degree and polynomial height, as supplied by the same whole-surface certificate. They are not a varying label per point.

We use the same elementary bounded-degree norm receiver as the nearby cuts. A nonzero binary cubic equation \(A U^3-B V^3=T_0\) reduces to the norm of \(AU-\sqrt[3]{A^2 B}\,V\); integral ideal divisors and logarithmic packing of units give \(L\) bounded-height pairs. If the radical is rational, use the difference-of-cubes factors. Likewise a nonzero binary quadratic norm gives \(L\) bounded-height pairs (split case by integer divisors). These arguments only use bounded degree and polynomial height; the field need not be fixed. True zero raw roots or signed cancellations can be removed at the ordinary \(Ln\) per-\(C\) price.

## 1. The common-factor branch of the two-rotation polynomial graph

Suppose the actual raw equations are
\[
 u^3=F(x,y),\qquad v^3=G(x,y)=C-x^3-y^3-F(x,y),
             \qquad F,G\in\mathbf Q[x,y].
\]
Write \(T_0=C-x^3-y^3\). Over \(\mathbf C(x)\), \(C-x^3\) is not a cube (its three zeros are simple), so the monic cubic in \(y\) is irreducible. Thus any nonconstant common factor of \(F,G\) implies
\[
         F=T_0 U,\qquad G=T_0(1-U)\qquad(U\in\mathbf Q[x,y]).
\]
Discard \(T_0=0\), for which the real \(u=-v\) cancellation is already paid. Let \(u/v=\alpha/\beta\) in coprime signed integers. At an actual nonzero row,
\[
                       U(x,y)=\frac{\alpha^3}{\alpha^3+\beta^3}
\]
is a reduced fraction. The denominator \(|\alpha^3+\beta^3|\) divides one fixed common denominator \(D\) of the polynomial \(U\). For each nonzero signed divisor of \(D\), \(\alpha^3+\beta^3\) has only \(L\) possible ordered factorizations as two integer cubes, so the actual \(U\)'s lie in a list of \(L\) values. If \(U\) is nonconstant, each such exact level cuts a bounded-degree raw plane curve in \((x,y)\), costing \(O_d(n)\) by coordinate slicing; \(u,v\) are then read uniquely as real cube roots. If \(U\) is constant, it gives a fixed signed proportionality \(u/v\); choose one actual endpoint in \(n\) ways and recover the remaining nonzero binary score in \(L\) ways. Zero endpoints are already paid. In either case the whole actual surface costs \(Ln\) per exact score.

Conversely if \(F,G\) are coprime, for fixed actual \(x\) outside boundedly many exceptional head values the primitive integer-specialized resultant \(R_x=\operatorname{Res}_y(\widetilde F_x,\widetilde G_x)\) is nonzero and has polynomial height. Each polynomial may simply be cleared by its known fixed denominator without removing its content for the following assertion. At a true point \(\gcd(u,v)^3\) divides both cleared evaluations, hence divides \(R_x\) by the integer resultant identity. Thus the actual common gcd lies in an \(L\)-sized **early** list at the first raw head \(x\). This does not budget the primitive ratio or the remaining choices of \(y\). If either graph polynomial is constant as a polynomial in \(y\), the simpler fixed actual \(u\) or \(v\) and binary-score argument already gives \(Ln\) directly.

## 2. Two distinct rational linear roots of cubically active multiplicity

At any fixed actual head \(x\), if the specialized \(F_x,G_x\) together have at least two **different** rational roots \(\alpha_1,\alpha_2\), each of multiplicity not divisible by three in at least one of the corresponding polynomials, then the number of true points at this head is \(L\).

Indeed factor the corresponding polynomial as a primitive linear factor \(L_i(y)=b_i y-a_i\) of multiplicity \(e_i\) times a polynomial not divisible by it, with a rational content. The linear factors and cofactors have polynomial-height coefficients by the rational root bound and bounded-degree factor bounds. At primes outside the fixed product of their contents, denominators and nonzero resultants, a prime dividing \(L_i(y)\) does not divide the cofactor. Since the actual value of the original polynomial is a cube and \(3\nmid e_i\), every outside valuation of \(L_i(y)\) is divisible by three. Thus except at the bounded exact roots themselves,
\[
          L_i(y)=d_i z_i^3
\]
with \(d_i>0\) cube-free restricted to the fixed support, and \(L\) possibilities for \(d_i\). The support has \(O(\log M/\log\log M)\) primes and the sign is retained in \(z_i\). The two equations give
\[
             b_2d_1 z_1^3-b_1d_2 z_2^3=b_1a_2-b_2a_1\ne0,
\]
a divisor-bounded binary norm. This reads \(y\) and then both true cube roots. The useful mixture is one rational branch from either of the two graph polynomials; the factors need not lie in one polynomial. Repeated factors with multiplicity divisible by three do not help, and a root only in a varying number field cannot be silently substituted for a rational root here. If this specialization condition holds at all but boundedly many actual heads, the whole surface costs \(Ln\). In particular it does not pay generic pairs of irreducible higher-degree branch polynomials.

## 3. Fully rotating cube-score surfaces with a conic-cylinder projection

Write the four **actual** cube scores \(s_i=z_i^3\) with \(\sum s_i=C\), and suppose on this surface two rational linear forms \(X=\ell_1(s)\), \(Y=\ell_2(s)\), independent on the cube-score hyperplane, satisfy a geometrically integral affine conic with nondegenerate homogeneous quadratic part
\[
                 A X^2+B XY+D Y^2+E X+F Y+G_0=0,\qquad 4AD-B^2\ne0.
\]
Clear the fixed denominators of the two linear forms and conic, so their actual labels have polynomial height in integers. Complete the square by a rational translation to the center and fixed-denominator integral scaling; after a fixed invertible coordinate change if \(A=0\) the equation becomes a binary quadratic norm with nonzero constant. The constant cannot vanish here, since the centered conic would then be reducible over \(\mathbf C\). Therefore **only \(L\) pairs of actual labels \((X,Y)\)** occur. For each such label the true four cube scores are restricted to an affine line by the rank-three system \((\sum s_i,X,Y)\). Exposing a single actual raw coordinate which varies on that line determines all the other cube scores and hence their real roots, so at most \(n\) actual records lie there. This pays \(Ln\) per fixed surface and \(C\).

For example, this applies to an irreducible score quadric in three independent affine cube-score coordinates whose quadratic form has rank two and whose linear term vanishes on its radical: it is a cylinder over just such a conic (or it splits after centering and one pays its planes). Polynomial-height linear forms can be chosen by fixed-size rational minors of the known quadric. It applies also to two independent native subtotals \(X,Y\) satisfying \(X(C-X)=\lambda Y(C-Y)\) for a fixed \(\lambda\ne0,1\), but does not require either form to be a native subtotal. This is distinct from a general raw quadric or a native genus bound. Rank-three cube quadrics and the one-place parabolic cylinder remain outside this argument.

## 4. Geometric checks if one has a smooth whole surface

This paragraph describes the geometry of the supplied surface, not a new arithmetic assumption about it. If a smooth projective whole surface \(S\) in the smooth cubic threefold \(X_C\) has all three of some fixed distinct physical-head pencils of generic genus \(\le2\), then \(S\) is a hyperplane section. Indeed write \(S\sim dH\) by the Lefschetz theorem. The base curve of the raw head pencil \(z_i=a W\) in \(X_C\) is the smooth plane Fermat \(E_i=\{z_i=W=0\}\cap X_C\). If \(S\) does not contain \(E_i\), the base locus on \(S\) is finite, and at each base point the two defining linear differentials cannot both vanish on \(T_PS\): otherwise \(T_PS\) would be the coordinate plane \(z_i=W=0\), which is not contained in \(T_PX_C\), since the gradient in one of the other coordinates is nonzero. Thus the generic hyperplane fibre is smooth at the base and by Bertini elsewhere. Its ample hyperplane class gives connectedness, and adjunction gives genus \(1+3d(d-1)/2\). If the raw coordinate is constant on the entire \(S\), the surface is already a hyperplane section.

If \(S\) contains \(E_i\), work on smooth \(S\). Here \(K_S=(d-2)H\), \(H\cdot E_i=3\), and \(E_i^2=-3(d-2)\) by adjunction. For \(d\ge2\) the residual moving pencil \(H-mE_i\) cannot have negative self-intersection, which forces the fixed multiplicity \(m=1\). Its square is zero, so the residual pencil has no base points; its generic fibre is smooth. It is also geometrically connected: on the generic *smooth cubic surface* \(X_C\cap\{z_i=aW\}\), the same curve is the effective divisor \((d-1)H\) after removing the infinity hyperplane \(E_i\), hence ample and connected. The smooth generic fibre therefore has genus \(1+3(d-2)(d-1)/2\). This is at least four for \(d\ge3\). For \(d=2\) the infinity section of \(S\) on the smooth Fermat cubic surface at \(W=0\) has class \(2H\); it cannot contain three distinct \(E_i\), each of class \(H\). Thus three small-genus heads force \(d=1\), as claimed. Neither singular whole surfaces nor arbitrary larger anchored genera are covered by this inference; even the all-distinct-coefficient hyperplane case is not thereby paid.

There is also an explicit purely geometric boundary of such arguments, **with a single smooth whole surface and actual cubic score equations over the reals, but not with integer or generally rational roots**. On an integer grid \(1\le X,Y\le U\), take the four scores
\[
       s_i=c_i+\ell_i(X,Y),\qquad
                \ell=(X,Y,X+2Y,-2X-3Y),\qquad z_i=\sqrt[3]{s_i},
\]
with widely separated sign-chosen integral offsets \(c_i\) of polynomial height, two positive and two negative. Then \(C=\sum c_i\ne0\), and all \(U^2\) rows lie on the **same** complete intersection of two cubics
\[
 \sum z_i^3=CW^3,\qquad z_3^3-z_1^3-2z_2^3=(c_3-c_1-2c_2)W^3 .
\]
It is smooth for offsets with \((c_3-c_1-2c_2)/C\notin\{-2,-1,0,1\}\): the two diagonal gradients could be dependent only on a support of coordinates with equal coefficient ratios, and distinct ratios leave no such nonzero point on the cubics. The total raw alphabet has size \(O(U)\) because each score form ranges in an interval of length \(O(U)\), and any two heads determine the grid point as the forms are nonparallel. Each head-level line carries the three remaining affine independent cube-root functions; away from the finitely many line levels through a common zero of two score forms, their private simple zeros and infinity give a connected degree-27 Kummer cover, genus ten. Every one of the three native pair-sum directions is nonparallel to any head direction, so the generic native-score line has four such independent cube functions, connected degree 81 and five branch places, genus 55. All ramification indices are three, giving these genera by Riemann–Hurwitz. These line fibres supply an actual one-menu geometric rich incidence grid at all four heads. It is **not an integer counterexample**: its noninteger algebraic cube roots are essential and its affine cube-plane image is one of the previously payable true-integer cases. This illustrates why even high native genus on one common smooth surface is not, by itself, an arithmetic estimate.

The [finite regression](../experiments/check_pure_graph_cylinder_receivers.js) checks public algebraic constants, arbitrary signed raw roles, actual gcd/resultants and the exact label/affine-line recovery. These cuts permit the original opposite weights: a polynomially short menu at each \(C\) costs its size times \(Ln^5\), not the product of separately measured row frequencies. No global restriction to these payable sectors or excess-specific signed lower has been proved.
