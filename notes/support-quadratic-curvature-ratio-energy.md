# Exact multiplicative energy for quadratic curvature quotients

Support only. Upper on actual integer inputs, with arbitrary row-read rational coefficients of polynomial height. This does not replace an unreversed literal native phase by a curvature quotient, nor establish a lower on a general chart. The declaration of the genuine one-variable factor must be checked separately.

## 1. Exact ratio atoms for two independent degree-two rational functions

Let \(f,g\in\mathbb Q(X)\) have degree two, coefficients of polynomial height, and **both** zero and pole fibres simple, so their two branch values are distinct, finite and nonzero. The input roots \(x,y\) have polynomial height; omit zero/pole function values. For any fixed exact nonzero \(r\), we count the true solutions of
\[
 f(x)=r g(y).
\]
Except for at most four exact values of \(r\), the two covers \(f(x)=s\) and \(g(y)=s/r\) have disjoint branch sets: the only exceptions are ratios of a branch value of \(f\) to a branch value of \(g\). In an exceptional ratio each given \(x\) has at most two \(y\)'s, and vice versa.

For a nonexceptional ratio, if there is no true input pair there is nothing to bound. Otherwise \(r\) itself has polynomial height from that actual pair. The two quadratic inverse equations give discriminant binary forms \(D_1(S,T),D_2(S,T)\) in the score coordinate \(s=S/T\). A true solution lifts to a point of
\[
 C:\quad U^2=D_1(S,T),\qquad V^2=D_2(S,T) \quad \text{in }\mathbb P^3 .
\]
Here \(U\) is twice the leading coefficient in the first inverse quadratic times \(x\), plus its linear coefficient, and similarly for \(V\), using \(T=1\). These coordinates have polynomial height. If a leading coefficient drops at one actual \(s\), the inverse is linear and its root has at most one lift; in general the map from actual \((x,y)\) to the discriminant curve has bounded fibres.

Both binary quadratic forms are nondegenerate. Their disjoint roots imply the complete intersection is smooth: its two gradients are independent unless \(U=V=0\) (impossible) or at a single ramified coordinate where the derivative of the relevant nondegenerate binary quadratic is nonzero. The argument applies also at infinity \([S:T]=[1:0]\); the two actual branch sets are disjoint there as well. Over the algebraic closure the two square-root extensions of the score line are independent because their branch supports are disjoint. Thus the smooth curve is geometrically integral, of genus one and degree four; in particular it contains no line.

## 2. A direct height-bounded quadratic-pencil decoder

Fix one actual rational point \(P_0\) of this \(C\). Write \(Q_1,Q_2\) for the two displayed ternary quadrics considered in four variables, and use their symmetric rational matrices \(M_1,M_2\). For any other true \(P\), the projective secant \(\overline{P_0P}\) lies on a unique quadric in their pencil: the two quadrics vanish at both endpoints, so their restrictions to the line are both multiples of the same binary monomial with these two roots. They cannot both vanish on the whole line since no line is contained in \(C\). The pencil parameter \([\lambda:\mu]\) is found by their two bilinear cross-coefficients at \(P_0,P\), hence has polynomial rational height.

A pencil member containing this rational line has determinant a rational square. Indeed take a rational basis with the first two vectors spanning the totally isotropic subspace from that line; in this basis the matrix is \(\left(\begin{smallmatrix}0&B\\B^{\mathsf T}&C_0\end{smallmatrix}\right)\), whose determinant is \(\det(B)^2\); the basis change rescales the determinant by a rational square. This includes a zero determinant.

Independence of the \(U,V\) variables in the two quadrics gives
\[
 \det(\lambda M_1+\mu M_2)
      =\lambda\mu\,\det(\lambda D_1+\mu D_2),
\]
writing \(D_j\) also for its signed binary matrix; any fixed consistent sign convention gives the same determinant. The final form is quadratic in \(\lambda,\mu\). It has nonzero terms at both \([1:0]\) and \([0:1]\) since the two binary forms are nondegenerate, and its roots are distinct. In fact if a nonzero pencil matrix is rank one at a multiple root, its null vector \(z\) has \(z^{\mathsf T} D_1 z=0\) by differentiating the determinant (its adjugate is a nonzero scalar multiple of \(zz^{\mathsf T}\)); it then has \(z^{\mathsf T}D_2 z=0\), contradicting disjoint branch roots. A rank-zero pencil member would make the forms proportional and is also impossible.

On the affine chart \(\mu=1\), the square determinant gives
\[
 W^2=a\lambda^3+b\lambda^2+c\lambda,\qquad ac\ne0,
\]
with three distinct roots. Rescale to \(X=a\lambda,\ Y=aW\); this is elliptic and has the rational 2-torsion point \((0,0)\). Its coefficients and each physical point’s height are polynomial in the original parameter, by the explicit polarization and determinant above (the rational square root of a polynomial-height rational is of polynomial height). [Naccarato, Theorem 1.1](https://arxiv.org/pdf/2105.04032) gives the uniform subpower bound on these points.

For fixed \([\lambda:\mu]\), at most two projective lines on that quadric pass through \(P_0\). The member has rank three or four, from the simple pencil roots, and \(P_0\) cannot be a vertex since the two gradients defining \(C\) are independent there. For rank four the two rulings give at most two; for rank three at a nonvertex there is just the generator. Any such line meets \(C\) in at most two points, since one of the two defining quadrics restricts to a nonzero quadratic. This gives bounded fibres for the decoder and also pays the omitted \(\mu=0\) parameter. Therefore each nonexceptional exact multiplicative ratio has only \(M^{o(1)}\) actual pairs. No height theorem for a supplied genus-one parametrization or change of origin was assumed.

## 3. Cross energies and properly timed native screens

Let \(r(z)\) count exact pairs with \(f(x)/g(y)=z\) on two true input sets of sizes \(n_1,n_2\); the energy is \(\sum_z r(z)^2\). The nonexceptional part costs \(L n_1n_2\), and the at most four exceptional ratios cost \(O(\min(n_1,n_2)^2)\). Thus
\[
 \sum_z r(z)^2\ll L n_1n_2.
\]
This includes the multiplicative energy for one arbitrary moving quotient \(f=g=Q_1/Q_2\) of two genuine curvature quadratics with simple zeros, simple poles and no cancellation. Complementary simple branches need no relation between the quadratic coefficients. If a specified native ratio uses a single quadratic \(Q\) of discriminant nonzero, its exact energy has the same bound: at fixed \(r\ne0,1\), completing its square leaves a nonzero binary norm
\[
 (2a x+b)^2-r(2a y+b)^2=(1-r)(b^2-4ac),
\]
costing divisor-many; \(r=1\) has bounded lifts per input. These statements do not cover a quadratic quotient whose zeros or poles are intrinsically multiple, or a genuine higher degree ratio, without separate checks.

If the functions’ rational coefficients are read from one complete true native row **before** a superlinear \(p\)-bank is sampled, drop primes dividing coefficients’ denominators or declared unit tests. For each physical input quadruple, clear the exact numerator of the off-diagonal multiplicative comparison. Nonzero values have only \(O(1)\) large prime factors; exact zero contributes only the just-established subpower \(n^2\) energy. At \(p\asymp n^{1+\nu}\), the average multiplicative energy of the genuine reduced unit values is therefore
\[
 O\bigl(L(n^2+n^4/p)\bigr).
\]
This yields a power-thin row-specific exceptional prime set even for curvature quotients; it enters the actual original bank masking before Jensen exactly as in [the all-centres preconditioner](support-all-translated-ratio-cubic-banks.md#6-native-superlinear-prime-screens-for-actual-row-read-centres). It is not a simultaneous-in-all-coefficients assertion at a prescribed root-scale prime, and not an automatic factorization of a literal four-phase word.
