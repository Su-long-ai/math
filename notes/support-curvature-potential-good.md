# A rich one-puncture raw carrier forces intrinsic bad reduction on the measured second conductor

**Main cubic E8 remains OPEN.** This is a strengthening of [the rational one-puncture cut](support-growing-curvature-one-pole.md) in the **same actual full \(D_1\) curvature color**. It does not assert that an adaptive carrier exists. Even with arbitrarily bad denominators of the raw affine model, a potentially good prime of its smooth one-puncture normalization admits only boundedly many carrier points on the true curvature conic modulo p. For genus one this forces many *actually measured* factors to divide the denominator of its j-invariant. For a smooth one-puncture cubic in the inert bank one can additionally force a negative even j-order and nonsplit multiplicative reduction at those factors, by a direct algebraic proof.

## 1. Uniform local potential-good lemma

Let \(B\) be a smooth projective geometrically integral curve over a finite extension of \(\mathbb Q_p\), with potentially good reduction. Let \(P\) be a rational point, and \(X,Y\) two meromorphic functions having poles only at \(P\), each of order at most \(d\). Neither the size of their coefficients nor good reduction of their plane image is assumed. Suppose \(C\) is a p-integral quadratic polynomial whose residue affine curve is a smooth conic with two distinct geometric infinity points (equivalently linearly equivalent over the residue closure to \(u v=c\ne0\)). Then the set of distinct reductions of
\[
        (X(b),Y(b)),\quad b\ne P,\quad |X(b)|,|Y(b)|\le1,\quad |C(X(b),Y(b))|<1
\]
has cardinality \(O(d^4+1)\). This can be counted over \(\mathbb C_p\); in the application original \(\mathbb Q_p\)-points reduce to \(\mathbb F_p^2\).

Extend scalars to obtain a proper smooth model with geometrically integral special fibre, and then use its geometric residue tubes over \(\mathbb C_p\). A tube at a smooth special point is an open unit disk, via a smooth local coordinate. The marked point extends to a section, also denoted \(P\). A nonzero raw function \(F\) with generic pole divisor at most \(dP\), rescaled by a scalar, is an integral section of \(\mathcal O(dP)\) with nonzero restriction to the special fibre: divide by its single vertical order on this regular smooth model. Normality checks integrality in codimension one; the only horizontal pole is the marked section. Its reduction is therefore a meromorphic function with at most that single pole. A function identically zero requires no rescaling.

### The pole-free disk rule

On a residue disk avoiding \(P\) the three functions \(X,Y,C(X,Y)\) are analytic and have at most \(d,d,2d\) zeros on the entire smooth algebraic curve, unless constant. An analytic function with finitely many zeros on an open nonarchimedean disk is a finite product of its linear zero factors times an analytic unit of constant absolute value there. To see the constant-norm assertion, center the disk at zero. An analytic function with no zeros on the disk has constant term nonzero. On each strictly smaller closed disk, if a nonconstant term attained or surpassed the constant term in Gauss norm, the one-variable Weierstrass preparation theorem would give a zero there (its Weierstrass degree is the largest exponent of a maximal term). Let the closed radii increase to the open radius. See the Tate-algebra and preparation discussion in [Brian Conrad, *Several approaches to non-archimedean geometry*](https://math.stanford.edu/~conrad/papers/aws.pdf). Dividing by the finitely many linear factors is analytic by removable singularities.

For a finite product of linear factors, its sublevel sets are unions of at most its degree many nested-or-disjoint disks, by the nearest-root argument in the [rational proof](support-growing-curvature-one-pole.md#2-uniform-local-disk-lemma-including-arbitrarily-bad-coefficient-denominators). A strict inequality gives open disks if necessary. Intersect the three indicated sublevel sets in the original pole-free disk. The intersection is a union of \(O(d+1)\) disks: any nonempty intersection of disks is the smallest involved disk; constants supply no extra component. On an open resulting disk the two analytic functions with absolute value at most one have constant reduction throughout (all positive powers of its normalized open parameter have norm \(<1\)). On a closed resulting disk rescale to the closed unit disk; the reductions are polynomials over \(\overline{\mathbb F}_p\) by strict convergence. Their composition with the conic vanishes at every geometric residue point, hence identically. The equation \(uv=c\ne0\) forces both reduced coordinate polynomials to be constant. Thus one pole-free disk yields \(O(d+1)\) possible conic pairs. This use of the infinite geometric residue field does not require \(p>2d\).

### Away from the marked tube

For each raw coordinate let its generic vertical absolute scale be the absolute value of the scalar divided out above. If one coordinate has scale \(>1\), its p-integrality away from \(P\) forces a zero of the nonzero normalized reduction on the special fibre. There are at most \(d\) such points, so the pole-free rule applies to at most \(d\) disks. If both scales are at most one, both coordinates reduce to meromorphic functions on the complete smooth special curve with poles only at its marked point (or to zero). The conic relation is either nonidentical, so it can hold at only \(2d\) points, or identically satisfied. In the latter case both reduced functions are constant: after linear coordinates the nonzero meromorphic pair has product \(c\), so the divisor of each member is supported at a single point and has degree zero. This already proves the needed bound away from the marked tube.

### The marked tube

Use a smooth integral local parameter \(z\) at the section. An original nonzero raw function has expansion \(\sum_{i=-d}^\infty a_i z^i\) with coefficient norms bounded by its generic vertical absolute scale. That scale is attained among \(i\le0\): otherwise, after normalization every principal coefficient and the constant term reduce to zero at \(P\). The nonzero normalized reduction would then be regular on the complete special curve and zero at \(P\), a contradiction. Thus for any geometric radius \(0<r<1\) the positive tail is strictly smaller in norm than
\[
                          L_F(r)=\max_{-d\le i\le0}|a_i|r^i .
\]

If at a radius \(r\) one of \(L_X,L_Y\) exceeds 1, any p-integral evaluation requires cancellation in that coordinate. The radius must have at least two principal/constant terms tied for maximal norm, so there are at most \(O(d^2)\) such radii for each coordinate. Normalize \(z=\lambda_r w\), \(|\lambda_r|=r\). The leading reduction on \(|w|=1\) is a nonzero polynomial in \(\bar w^{-1}\) of degree at most \(d\). Its up to \(d\) admissible residue roots give at most \(d\) smaller pole-free disks on the sphere. Use the pole-free rule in each. This branch costs \(O(d^4+1)\).

If both principal maxima are at most one, both coordinates are already integral on that entire sphere. Unless a nonconstant principal term has norm one, their reductions equal the fixed pair \((\overline{a_{0,X}},\overline{a_{0,Y}})\). A negative-exponent term of fixed nonzero coefficient has norm one at at most one radius, giving at most \(2d\) special radii. On each of those, both reductions are polynomials in \(\bar w^{-1}\) of degree at most \(d\). Composing with \(C\) either gives a nonzero polynomial, restricting to \(2d\) points, or identically zero, in which case the pair is constant as before. This completes the lemma. The argument never replaces a smooth normalization model by good reduction of the plane equation.

## 2. Actual consequence in one whole second-conductor color

In the actual original \((D_0,t,D_1,K\bmod D_1)\) cell, take any one geometrically integral raw plane curve of bounded degree, with only one geometric infinity place. If it is not defined over \(\mathbb Q\) there are at most degree-squared actual integral points by interpolation and Bézout, as in the rational note. Otherwise the unique infinity place is a rational point on its smooth projective normalization, and the raw functions have pole orders at most its degree. Remove boundedly many singular plane points, so actual raw points lift to the normalization.

Let \(R\) be the actual product of factors \(p\mid D_1\) of potentially good reduction of this normalization. At each such factor the genuine measured curvature conic is smooth with two infinity points, so §1 allows \(O_d(1)\) residue pairs. At the **whole** \(R\), CRT gives only \(L=M^{o(1)}\) possible residue pairs of this real curve. Use the actual cold upper bound \(L(1+n/R)\) in the first endpoint \(X\), not its square: once \(X\) is given, the whole \(D_1\) color's monic curvature equation gives at most \(2^{\omega(D_1)}\) possible \(Y\)-residues at \(D_1\), with at most \(L\) actual \(Y\)'s per residue by the same cold bound and \(D_1>n\). Exact original t completes the opposite nonzero binary chord. Therefore the total physical rows of this one adaptive carrier are
\[
                              \ll L(1+n/R).                    \tag{1}
\]
The pre-existing all-subproduct cold cap holds against the entire original A, so the selected factor set R is allowed to depend on this carrier; we have not assumed recent raw injection at a single factor.

In genus one, the marked rational point makes the normalization elliptic and potentially good reduction is equivalent to p-integral \(j\) (e.g. [Silverman, *The Arithmetic of Elliptic Curves*, VII, §5](https://www.math.ens.psl.eu/~obenoist/refs/Silverman.pdf)). Hence a rich actual carrier of \(m\gg L\) rows forces
\[
         \gcd(D_1,\operatorname{den}j)\ \gg\ (D_1/n)m/L.         \tag{2}
\]
In particular any integer \(j\), even selected after the entire actual cell, permits only \(L\) rows. This includes rational CM-invariant branches without needing a specified torsion point or rank bound, but only for the stated modular cell and one geometric infinity place. The theorem does not say that \(j\) itself has small support or a supplied list.

## 3. Stronger cubic statement at inert measured primes

Suppose the carrier is a smooth plane cubic with a single geometric infinity point. Its primitive integer equation has top homogeneous term \(A\ell^3\) with \(\ell\) a primitive integer linear form: the rational infinity point gives the single cubic root at infinity. At a genuine \(p\mid D_1\), \(p\equiv2\bmod3\), either the reduced carrier and the smooth curvature conic are transverse (at most six common residue points), or the reduced polynomial contains that conic. The latter cannot occur while the cubic top form is nonzero, since a quadratic with **two distinct** infinity factors cannot divide a pure cube of one linear form. Thus \(p\mid A\) and the reduction is a nonzero scalar times the entire curvature conic. Primitivity of all coefficients rules out zero reduction.

Make an integral determinant-unit linear coordinate change over \(\mathbb Z_p\) with \(\ell=X'\). Since the curvature quadratic form \(X^2+XY+Y^2\) is anisotropic at inert p, its coefficient of \((Y')^2\) is a unit. Completing the square gives
\[
       W^2 = a(X')^3+b(X')^2+cX'+d',\quad
       v_p(a)=v_p(A)>0,\quad b\in\mathbb Z_p^\times,\quad
       c^2-4bd'\in\mathbb Z_p^\times .
\]
Indeed the square-completion gives the discriminant of the genuine conic projection as its reduced quadratic, hence its leading coefficient b is \(-3\) times an actual nonzero square and its discriminant is nonzero by conic smoothness. The last assertion follows also by completing the affine quadratic in \(X'\) after \(Y'\), nondegeneracy ruling out zero constant. Set \(x_e=aX', y_e=aW\); the monic Weierstrass cubic has coefficients \(b,ac,a^2d'\). Its \(c_4=16(b^2-3ac)\) is a p-unit; its polynomial discriminant is \(a^2\) times the previous cubic's discriminant, whose unit reduction is \(b^2(c^2-4bd')\). Therefore
\[
                         v_p(j)=-2v_p(A)<0 .
\]
This integral elliptic model is minimal since \(c_4\) is a unit. Its nodal reduction \(y_e^2=x_e^2(x_e+b)\) has the two tangent branches over the nonsplit quadratic extension, since b is a nonsquare. Thus it is nonsplit multiplicative, not merely bad reduction in an adaptive plane model.

Consequently in an entirely inert second bank (allowed by the original positive-density bank), the quantity R in (1) can be replaced by the entire product of factors not of negative **even** j-order and nonsplit multiplicative reduction: at each such p the true conic intersects the actual reduced carrier in only boundedly many states. Any rich smooth one-puncture plane cubic in that bank forces the complementary product \(\gg(D_1/n)m/L\), also dividing its true primitive leading scalar A. In particular **squarefree-denominator** j (not necessarily integral), or leading scalar A with no eligible factors, is divisor-thin there. This requires a smooth plane cubic with a single infinity point; it is not a claim for arbitrary plane models of the same elliptic curve.

The obstruction \(F_D=C_7-D(X-1)^3\) from the rational note attains the apparent local bad branch exactly: with \(U=X-1\), \(W=2Y+X-7\), use \(x_e=4DU,y_e=4DW\). The elliptic cubic is \(y_e^2=x_e^3-3x_e^2-192D x_e+64D^2\). At every \(p\mid D\), \(p>7\), its \(j\)-order is \(-2v_p(D)\), with split type dictated by \(-3\). Thus no argument from a good-reduction lemma removes all positive-genus carrier factors. This is an exact local obstruction, not an asymptotic integer excess.

[Regression](../experiments/check_support_curvature_potential_good.js) checks finite-depth good elliptic coordinate disks with coefficient denominators; both an ordinary and the marked infinity tube; and the exact multiplicative-inert valuation in the bad cubic.
