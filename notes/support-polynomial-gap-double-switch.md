# Two independent physical anchors exclude polynomial-gap rational switch trajectories

**Proved restricted selector theorem.** The first modular slope here need **not** be constant, either within a trajectory or between roots. This extends a different hypothesis from the [fixed-slope rational forecast bound](support-two-switch-conic.md); it does not show that all high records follow trajectories. Work at a fixed genuine \((p,t)\) in the same notation, \(p>3,\ p\nmid a,\ p\mid t\ne0,\ B=1+M/p\). Use the common translated residues, so \(f(u)=u^3+Ku\) and the score equality is \(f(x)+f(w)=f(y)+f(z)\) mod \(p\). The exact, nonzero integer level is retained using the integral depressed normalization \(U=3au+b\), not by treating a modular equality as exact.

There are two opposite *chords* \((x,y)\) and \((z,w)\). For each true anchor in a slot, its independent variable is the other endpoint of its chord. As an example, for anchor \(w\) it is \(z\). A list item consists of two rational functions \(X(z),Y(z)\) in \(\mathbb F_p(z)\), of fixed bounded degree \(d_0\), forecasting both endpoints \(x,y\) of the opposite chord. The signed gap \(X(z)-Y(z)\) must be a **polynomial**; neither individual forecast has to be polynomial. Denominators must be defined at a hit. For other slots reverse the chord or interchange the chords as necessary. Lists may depend independently on the true anchor, \(A,p,t\), and earlier supplied external data, and can use arbitrary finite-field coefficients. Write \(L=\sum_{\rm slots,\,anchors}\#\text{items}\).

The number of genuine records covered by rules from at least **two different slots** is
\[
                          O_{P,d_0,\epsilon}\big(M^\epsilon B(n+L)\big).          \tag{1}
\]
In particular an unbounded-height, scale-dependent first gap ratio is allowed. One cannot remove the polynomial-gap condition by silently calling an arbitrary elliptic addition map polynomial.

## Cheap pair loci and nonidentities

Any *specified* nonconstant affine relation with unit slope between two modular endpoint residues costs \(O(M^\epsilon nB)\): fix the first actual endpoint, then its mate in \(O(B)\) ways. The two remaining endpoints have prescribed exact binary difference or sum, with divisor-many choices for nonzero depressed score. If that score vanishes, reverse the order: the opposite pair has a fixed nonzero score (since the full \(t\ne0\)) and the zero pair has \(O(n)\) actual lifts. The same proof applies to \(f(u)=\pm f(v)\) mod \(p\), which permits at most three residues \(v\) per \(u\). There are only a fixed number of such pair loci below. Any fixed finite exceptional set of anchor residues also costs \(O(M^\epsilon nB)\), by choosing the other endpoint of that chord and finishing by the exact level. These statements hold even if \(K=0\) only modulo the chosen prime.

If \(f(X(z))-f(Y(z))=f(z)-f(w)\) is **not** a rational-function identity at the fixed anchor, its cleared numerator has bounded degree, hence only \(O_{d_0}(1)\) candidate \(z\) residues. Each lifts in \(O(B)\) ways; complete the actual complementary score by divisors. All records using even one such nonidentity are within (1). The rest of the proof concerns identities over the algebraic closure \(k\) of the prime field, with an indeterminate \(z\). Fixed bounded degrees are understood; restriction to large \(p\) loses only finitely many primes in the critical regime. No interpolation at a bounded sample is used to infer an identity.

## Complete classification when the signed gap is polynomial

Set \(R=f(z)-f(w)\) (monic cubic), \(H=X-Y\ne0,\ V=X+Y\). Then
\[
                     3V^2=4R/H-H^2-4K.                                           \tag{2}
\]
Factor \(H=d b^2\) with \(d\) squarefree (constant factors may be taken in \(k\)). Every root of \(d\) divides \(R\): otherwise the right side has an odd-order pole. Hence \(d\mid R\) and \(S=bV\) is polynomial since its square is. We get
\[
               3S^2+d^2 b^6=4(R/d-Kb^2).                                         \tag{3}
\]
If the right side vanishes identically, \(R=KH\) and \(X^3=Y^3\); one of the at most three *fixed* affine pair relations in depressed residues applies. Otherwise factor the left side into \(\sqrt3 S\pm\sqrt{-1}\, d b^3\). Their difference has degree \(\deg d+3\deg b\) and their product has degree at most \(\max(3-\deg d,2\deg b)\). If \(b\) is nonconstant this forces \(\deg d=0,\deg b=1\).

If \(b\) is constant, \(X,Y\) themselves are polynomials. In the nontrivial case their degrees are at most one: \(H\mid R\) and, for a primitive cube root \(\omega\),
\[
                 (X-\omega Y)(X-\omega^2Y)=R/H-K.
\]
If \(H\) is constant both factors have the same degree if nonconstant and cannot have product of odd degree three. If \(H\) has degree \(h\ge1\) and one of \(X,Y\) has degree greater than \(h\), then both factors have that same degree, exceeding the product budget \(3-h\). Otherwise the maximum degree is \(h\) and at least one factor has degree \(h\); for \(h\ge2\) again the nonzero product budget is too small. This leaves ordinary affine lines in the anchored coordinate slice.

In the only other case \(H=A(z-s)^2\). Put \(u=z-s\). Equation (2) shows \(V\) is a Laurent polynomial with degrees between \(-1\) and 2. Matching the highest three coefficients, followed by the lower coefficients, gives
\[
 V=l_2u^2+l_{-1}/u,\quad
 3l_2^2=-A^2,\quad 6l_2l_{-1}=4/A,\quad
 3s^2+K=0,\quad KA=3s,\quad f(s)-f(w)=-A^{-3}.
\]
When \(K\ne0\), \(A=-1/s,\ f(w)=Ks\). This is at most six exceptional anchor residues **independent of all forecast lists**. Pay these as above. In this case only affine lines therefore matter away from the paid pair and anchor loci.

## Intersections of affine lines swept from two anchor slots

Work geometrically and delete the cheap loci \(f(i)=\pm f(j)\) for different slots. At each anchor \(w=h\), the locus is an affine cubic surface. The projective closure of its generic slice is smooth: at infinity all three coordinate partials of the leading diagonal cubic cannot vanish; in the affine chart the three partials require three critical roots of \(f\), giving finitely many bad values \(f(h)\) and hence finitely many exceptional anchors (at most 24). The same holds in every slot. Allocate all exceptional anchor residues to their independent linear budget first. On smooth cubic surfaces the lines are finite (classically 27); alternatively compare the coefficients of the affine linear identity \(f(\gamma z+e)-f(\mu z+b)=R\). Its two slopes cannot coincide. At the unique \(z_0\) where the forecasts agree, \(f(z_0)=f(h)\) has at most three choices; with \(r=z-z_0\) the slope equations are exactly (2) of the [moving-exception note](support-moving-singular-switch.md), with \(h\) there replaced by \(z_0\). They give finitely many lines away from the stated pair/anchor exceptions. Lines with constant independent coordinate in the fixed-anchor slice are not forecasts, and outside the paid pair loci cannot occur: the other two coordinates would parametrize a line on a nonzero two-variable cubic level.

For each anchor slot let \(D_i\) be the closure of the union of the admissible affine lines in its varying slices. These loci have dimension at most two. Their number of components and degrees are bounded absolutely: encode the projective lines in finitely many affine Grassmann charts, impose the cubic identity by its four coefficients and constancy of the anchored affine coordinate on the line, and take the line–point incidence projection. All numbers of variables and degrees are fixed, so elementary elimination/Bézout gives a bound independent of \(p,K,A\). Use the closures only after restricting to the open sets just described; boundary components confined to excluded values are already paid.

Consider an irreducible surface component common to two such sweeps, say anchors \(w,x\). Both anchored coordinates must vary generically, since at every retained fixed anchor there are finitely many lines. If their generic rulings coincide, a typical line keeps both \(w,x\) constant. The other two physical roots must vary with a constant sum or difference of two cubic polynomials. On an affine line compare degree three, then two: in depressed coordinates the two moving entries must be proportional by a signed cube root of unity with no shift. Their score sum/difference must then be zero (compare the constant term); the fixed pair has zero score sum/difference modulo \(p\) as well. This case was deleted.

Otherwise this surface has two distinct line rulings. It is a plane or smooth quadric in a projective three-space, even in the ambient \(\mathbb P^4\). Here is the elementary transversal argument. A general line of the second ruling meets a dense family of lines of the first (the anchor which is fixed on the first lines varies along the second). The closed intersection condition thus holds for general pairs of ruling parameters. If there are three general pairwise skew first lines, a general transversal of the second ruling lies in the \(\mathbb P^3\) spanned by the first two. The surface is in that \(\mathbb P^3\); the transversals to three skew lines there form one ruling of a smooth quadric. This is the classical regulus construction; see e.g. [Rudnev, projective line geometry](https://arxiv.org/pdf/1407.0426). Otherwise general first lines intersect pairwise; an irreducible family of pairwise intersecting lines is coplanar or concurrent. In the concurrent case, a general second line not through their common point forces the first ruling and the surface into the plane spanned by it and that point. Two distinct generic lines through both the same point and a second common point are impossible.

A smooth quadric cannot occur. On it the homogeneous coordinates \(T,W,X,Y,Z\) are bilinear forms of bidegree \((1,1)\) in the two ruling parameters. The affine coordinates \(w=W/T,\ x=X/T\) are nonconstant and depend on opposite ruling parameters separately. Hence \(T\) is decomposable: otherwise writing \(T=t_0(s)r_0+t_1(s)r_1\) gives two independent linear forms \(t_i(s)\), and \(W_i(s)/t_i(s)=W/T\) being independent of the \(r\) parameter would force it constant (coprime linear denominators). Thus \(T=t(s)u(r)\), and \(W=w_1(s)u(r), X=t(s)x_1(r)\). It follows that \(w,x\) are genuine independent affine coordinates obtained from their respective \(\mathbb P^1\)'s by degree-one transformations. The other affine coordinates \(y,z\) are **bilinear polynomials** in \(w,x\). In a different pair of anchor slots use the oddness of \(f\) to put both independent variables on the same positive side; this only negates selected affine coordinates and preserves ruledness, pair loci and linearity. If one dependent coordinate has total degree two, both must have degree two in \(f(x)+f(w)=f(y)+f(z)\). In the factorization \(y^3+z^3=\prod_{\xi^3=1}(y+\xi z)\) at least two factors have degree two. If the product is nonzero its degree is at least four, which the linear terms \(K(y+z)\) cannot cancel against a cubic. If a factor is identically zero, the remaining \(K(y+z)\) has degree at most two and cannot equal the cubic either. If both dependent coordinates are affine the surface is contained in a plane, not a smooth quadric.

For a plane the varying independent coordinates \(x,w\) are linearly independent: one is fixed and the other changes on each of the two distinct rulings. The homogeneous linear parts of \(y,z\) must preserve \(x^3+w^3\). Their coefficient matrix is nonsingular (a rank-one cubic has a repeated linear factor). The determinant of the Hessian, or just comparison of the two mixed cubic coefficients, forces the two forms to be scalar multiples of \(x,w\) in some order. The scalars are cube roots of unity; coefficients of degree two force both translations zero; for \(K\ne0\) the linear terms force the scalars to equal one. For \(K=0\) the score pair identities still hold with the cube-root scalars. These planes are all paid. Thus the remainder of any double sweep is on boundedly many curves/points of bounded degree, not on a surface. On each curve, a nonconstant coordinate has at most its degree possible simultaneous residue records above each of its values, by Bézout; choose that coordinate's **actual** root in \(n\) ways, pin one other physical root from its residue in \(O(B)\) ways and use exact complementary score completion. All modular signed zero pairs were already deleted. This proves the desired \(O(M^\epsilon nB)\) for two line identities.

## The residual rational identity when \(K=0\)

When \(K=0\) in the residue field, outside the one cheap class \(w=0\), the nonaffine case has \(s=0,\ A=\xi/w,\ \xi^3=1\). With \(d=l_2/A\), \(3d^2=-1\), put \(e=2/(3d\xi^2)\). Then
\[
  x=\tfrac12[(d+1)\xi z^2/w+e w^2/z],\qquad
  y=\tfrac12[(d-1)\xi z^2/w+e w^2/z].
\]
There are only finitely many sheets (uniformly), and all the displayed coefficients are nonzero. A line identity in the pure case is either already a paid pair or has \(w=0\): the centre \(z_0\) of the line satisfies \(z_0^3=w^3\); the slope equations with \(K=0\) at \(z_0\ne0\) force \(\alpha=1\) or a cube root and yield paired cube residues. Equivalently the lines on the nonzero diagonal Fermat slice are its paired-coordinate lines.

If the two anchors are on the **same chord**, the two nonaffine identities imply \(x-y=\xi z^2/w\) and \(x-y=\xi' w^2/z\), allowing signs from orientation. Thus \(z/w\) has at most a bounded list of values, paid as affine pair relations. If the anchors are on **opposite chords**, the first identity maps the projective ratio \([z:w]\) to
\[
 [(d+1)\xi z^3+e w^3:(d-1)\xi z^3+e w^3]=[x:y].
\]
This is a degree-three morphism of \(\mathbb P^1\): invertible linear combination of the coprime cubes. The opposite identity gives another degree-three morphism in reverse (swapping/sign changes are projective automorphisms). Their composition cannot be the identity, so it fixes only boundedly many projective ratios, again paid via the physical two-endpoint congruence. Zero coordinate residues, or excluded poles, cause no loss: a specified zero anchor costs \(O(M^\epsilon nB)\), and undefined forecasts are not hits.

This proves (1). It does not bound a general record where no such independently chosen lists exist, and does not cover arbitrary rational first gaps. In particular a rational point on the generic cubic fibre can be multiplied on the elliptic curve to produce new rational sections; no claim that arbitrary rational trajectories must be lines is made. [Exact regression](../experiments/support_polynomial_gap_switches.js) checks coefficient identities and the exceptional degree-three projective maps over genuine finite fields.
