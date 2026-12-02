# A payable endpoint chart on the true triangular strip, and a nonhomogeneous negative control

This note follows [the true three-native strip and its gap primitivity](support-triangular-strip-and-physical-gap-primitivity.md). It gives a genuine short-list criterion for the original real roots. Its exact example has three nonhomogeneous columns, not two fixed-gap columns. **The example fails the inherited crossed paired-divisor cut**, so it is not an excessive affine-maximizing input, a counterexample to the fully pruned strip, or a balanced-rank-two extraction theorem.

## 1. The endpoint-chart criterion

Keep one of the rooted private fans furnished by the strip theorem, with fixed actual top row and one actual ordered binary lift at each score. Suppose the inherited paired-divisor cutoff has threshold \(n^\theta\): in every actual top-to-moving face, two disjoint opposite-sign nonzero scored chords have common gcd below \(n^\theta\).

Choose two distinct physical endpoint roles that belong to one common face, with top values \(x_*,y_*\) and moving values \(x,y\). The two cross-row same-role scores \(P(x)-P(x_*),P(y)-P(y_*)\), signed as required by that face, are disjoint opposite-sign pairs. Both are nonzero; each incorporates its actual physical difference as an integer divisor. Therefore
\[
       \gcd(|x-x_*|,|y-y_*|)<n^\theta.                     \tag{1}
\]
This does not follow by examining only the three ordinary gaps in a moving row. It uses the full crossed version of the paired-divisor cut on the **same eight actual roots**. At most one moving endpoint role is shared in the private-fan alternatives. Take \(x\) private (or else there cannot be many distinct \((x,y)\) on a function graph with \(x\) fixed).

**Claim.** If one bounded-degree rational function \(y=R(x)\) contains these actual pairs and the actual top pair \((x_*,y_*)\), with no pole at the represented points, then it contains at most \(n^{\theta+o(1)}\) rows of the fan. The bound holds uniformly even if the chart was chosen for this strip after seeing its anchors. Thus a menu of at most \(n^\lambda\) such charts cannot cover a fan of size \(n^\gamma\) when \(\lambda+\theta<\gamma\) with slack. Different charts may use different pairs of actual endpoint roles.

Write \(R=A/B\) with coprime polynomials in \(\mathbf Q[X]\), cleared to integer coefficients. We may assume polynomial height in \(n\). Indeed if there are more than \(2d+1\) distinct actual parameter roots for degree bound \(d\), take \(2d+1\) actual integer pairs and the linear equations for the numerator and denominator coefficients. A nonzero kernel vector from bounded-size integer minors has polynomial height (all actual roots have height \(M\le n^{O(1)}\)). Its denominator cannot be identically zero, as the numerator would then vanish at more than \(d\) distinct points. Cross multiplication with the original function gives a polynomial of degree at most \(2d\) vanishing at all those points, even when an auxiliary numerator and denominator both vanish at a sampled point. The two functions therefore agree. Reduction preserves polynomial height in fixed degree. Below this number of samples the claimed bound is automatic.

* If \(B\) is nonconstant, integral actual values imply \(B(x)\mid A(x)\). An integer resultant identity implies \(B(x)\mid\operatorname{Res}(A,B)\), a fixed nonzero integer of polynomial height. Each of the subpower many signed divisor values has boundedly many roots \(x\). Thus only \(n^{o(1)}\) rows occur, **even without the top lying on this chart**.
* If \(B=D\ne0\) is constant, the actual top membership gives
\[
        D(y-y_*)=(x-x_*)H(x),\qquad H\in\mathbf Z[X].
\]
Writing \(d_x=\gcd(|x-x_*|,|D|)\), the integer \(|x-x_*|/d_x\) divides both physical differences (divide by \(d_x\) and then use coprimality). By (1) it is at most \(n^\theta\). Therefore \(x-x_*\) is a signed integer \(d_x k\), \(d_x\mid D,\ 1\le k<n^\theta\), giving \(n^{\theta+o(1)}\) distinct \(x\). This argument handles a rational affine line with an arbitrary polynomial-height denominator, not just integer affine slopes.

For the constant-denominator branch the top must lie on the chart: otherwise the displayed equation has an extra constant \(A(x_*)-D y_*\), and the argument fails. Applying it with a moving row as the replacement top would require that its new moving-to-moving faces pass the original cuts. The available dyadic face transfer only handles the third face relative to the **fixed** original top; it does not supply that stronger pairwise assumption.

A separate direct exit, not needing the top on a curve, is available for sufficiently **high-degree** projective gap-ratio charts. Suppose all considered rows have a nonzero pair norm as in the strip theorem, and their exact projective gap ratios \([g_0:g_1:g_2]\) belong to a bounded-degree curve whose relevant irreducible components all have degree at least \(d\). Each projective value allows \(n^{\theta+o(1)}\) rows: the common integer scale has fewer than \(n^\theta\) choices by pairwise gap primitivity, and the nonzero norm then gives divisor-many centers. The uniform rational plane-curve estimate of [Heath-Brown](https://arxiv.org/abs/math/0406497) gives \(O_{d,\epsilon}(M^{2/d+\epsilon})\) projective values per geometrically irreducible component (rational points on distinct conjugate components lie in their bounded intersections). Hence this covers at most \(n^{\theta+o(1)}M^{2/d+\epsilon}\) rows, useful if the degree lower bound is large enough against the actual fan exponent and the polynomial-height ratio. There is no claim that a bounded-degree ratio relation must have high-degree components. In particular, a low-degree relation between ratios alone does not assert a rational graph between physical endpoints.

## 2. Three translated nonhomogeneous affine columns have an extra compatibility requirement

For a pure-cube affine root profile \((A_i v+B_i,C_i v+D_i)\), suppose all columns have common nonconstant score coefficients \((N,3Q,3R)\) at degrees \((3,2,1)\), with both slopes nonzero. Writing \(\beta_i=B_i/A_i,\ \delta_i=D_i/C_i\), expansion gives
\[
 N R-Q^2=-(A_i C_i)^3(\beta_i-\delta_i)^2 .
\]
Thus in the nonzero-discriminant branch three nondegenerate affine columns with distinct slope gaps require three signed binary representations of the same leading cubic difference with slope products in the same rational square class. In the zero-discriminant branch with \(N\ne0\), one has \(\beta_i=\delta_i=Q/N\), so the constants are equal and it is not a distinct-column strip. Reusing the two sign choices of the intercepts for one fixed slope pair does not supply a lawful third column: when two column gap slopes agree, the complete top-to-moving eight-root ordinary sum defect between those columns vanishes. This is an inherited frozen exclusion. These observations are about the affine root profile ansatz, not an inference from affine score coordinates.

An integral **drifting** linear coefficient gives a different mechanism. Set \(F(X)=X^3+\kappa X\), take pairs \((A_i,C_i)\) with \(A_i^3-C_i^3=N\), and roots
\[
        X_i(v)=A_i v+L_i C_i^2,\qquad Y_i(v)=C_i v+L_i A_i^2.
\]
The moving quadratic coefficient is zero, and the linear coefficient is \(-3N A_iC_iL_i^2+\kappa (A_i-C_i)\). Thus if
\[
 A_iC_iL_i^2=\alpha(A_i-C_i)+\beta,\qquad\kappa=3N\alpha,
\]
all three scores equal
\[
             F(X_i(v))-F(Y_i(v))=N(v^3-3\beta v)+c_i .
\]
For \(N=3367\) one may take \((15,2),(16,9),(34,33)\), with distinct positive physical gap slopes \(13,7,1\). The single compatibility quadratic becomes \(5L_0^2-48L_1^2+187L_2^2=0\). Take
\[
 (L_0,L_1,L_2)=(48G^2-187H^2,\ -96G^2+374GH-374H^2,\ 48G^2-192GH+187H^2).
\]
Then the three horizontal score differences \(c_0-c_1,c_0-c_2,c_1-c_2\) have, respectively, distinguishing linear factors \(96G-187H,G-2H,H\), although all three also have the common factor \(G\) in this family. This gives three genuine nonhomogeneous foreground columns, not one foreground gap profile with a fixed ratio.

## 3. Exact four-row test and the indispensable crossed cut

The regression uses
\[
        (G,H)=(16129,6469),\qquad
        v_*=418479623050755,\qquad
        v_j=41849739547\,j\quad(j=100,101,102).
\]
The three horizontal distinct primes are
\[
        (p_{01},p_{02},p_{12})=(48383,3191,6469)
\]
and the three private vertical primes are \((20357,24371,24443)\). Every mark is depth one. Each horizontal prime is a unit on the other two horizontal shifts and on each vertical shift; each switched prime is a unit on all horizontal shifts. At all six primes the 24 displayed roots, cubic values, and derivative values are each separately distinct. These are assertions on the finite source of displayed actual roots, not on another padded source.

All nine top-to-moving faces are true and have eight distinct positive roots, with none of the 36 positive-versus-negative two-pair equalities in each of the ordinary, square and cubic-score coordinates. Their complete ordinary defects are nonzero. Also \(F\equiv X^3\bmod7\), and all displayed scores of individual roots are 1 mod 7, so no positive triple of scored roots can sum to \(F(w)\) for any integer \(w\). All three moving pair norms are nonzero and the three normalized gap ratios individually change on every moving row. The largest foreground pair gap gcd is 3; the largest gcd between a horizontal native shift and a vertical shift is 861952 in this finite test. With \(v_j\) on the displayed parameter progression, each moving **column** lies in a translate of a genuine two-axis score progression with steps \(N(41849739547)^3,-3N\beta(41849739547)\) and coordinate pairs \((j^3,j)\). No claim of an asymptotic balanced carrier containing all three translated columns is made.

Despite these genuine properties, **every one of the nine faces is removed by the inherited crossed paired-divisor cutoff**. In even a single foreground column \(i\), regroup the four same-column roots from two different rows into the two actual cross-row opposite-sign scores. Their physical differences are
\[
           A_i(v_*-v_j),\quad C_i(v_*-v_j).
\]
Thus both scored differences share the large integer \(|v_*-v_j|\), in accordance with §1. This obstruction applies to any common affine physical row parameter through the top, and §1 proves a broader rational-chart version. The finite example only negates deductions from the three foreground gaps, nonzero norm and prime labels **without** the full crossed primitive hypothesis. It cannot be used to disprove a statement on the surviving high-density strip.

[Exact finite regression](../experiments/support_triangular_rational_chart.py). The remaining gap is to force a small menu of endpoint charts through the actual top, a different locally paid chart, or a suitable original-measure cut on the genuinely varying fully primitive strips.

## 4. Implicit conics need not be rational graphs in either physical role

The endpoint-chart result also covers an arbitrary **geometrically irreducible plane conic** in the two actual endpoint roles. The conclusion is \(n^{\theta+o(1)}\) rows if the actual top is on that conic. There is a sharper \(n^{o(1)}\) bound without that top assumption when its quadratic homogeneous part has nonzero discriminant. These statements are uniform even if the supplied defining coefficients have no height bound: a conic with at least five distinct actual integer points permits a nonzero rational degree-at-most-two equation by integer minors on the six monomials. By Bézout, two distinct degree-at-most-two curves cannot share five points on a geometrically irreducible conic unless it is their common component. The recovered equation therefore defines that same conic, with polynomial-height integer coefficients. Fewer than five points already give the required bound.

Write the recovered equation as \(a x^2+bxy+cy^2+d x+e y+f=0\). For \(\Delta=b^2-4ac\ne0\), a bounded unimodular coordinate change makes \(a\ne0\) if necessary. With \(W=2ax+by+d,\ E=2bd-4ae,\ F_0=d^2-4af\), completing squares gives
\[
       (2\Delta y+E)^2-\Delta(2W)^2= E^2-4\Delta F_0 .
\]
The right side cannot be zero on a geometrically irreducible conic, since the invertible affine transform would then factor it over an algebraic closure. All new quantities have polynomial height and the transformation is injective. If \(\Delta\) is a square, ordinary factorization gives divisor-many choices. Otherwise in its quadratic field an element of fixed nonzero norm generates an ideal dividing the ideal of that norm, and there are at most divisor-many such ideals. An imaginary quadratic field has a bounded unit group. In a real quadratic field, distinct nontrivial unit absolute logarithms have absolute positive spacing (use the integral trace and norm \(\pm1\)); the two embeddings of the allowed element have polynomial upper bounds and inverse polynomial lower bounds. Thus each ideal allows only \(O(\log n)\) generators up to sign. This is uniform in the drifting discriminant and gives \(n^{o(1)}\) actual pairs.

If \(\Delta=0\), the quadratic part is a nonzero rational multiple of \(w^2\) for an integer linear form \(w=u x+v y\). The remaining linear coefficients must be independent of \((u,v)\), since otherwise the conic splits into parallel lines over an algebraic closure. The two linear relations solve both \(x,y\) as rational polynomials in \(w\) with a common constant integer denominator \(D\ne0\) of polynomial height. In particular \(w\) is an injective parameter on this conic, and the two true integer points at \(w,w_*\) satisfy
\[
       w-w_*\mid D(x-x_*),\qquad w-w_*\mid D(y-y_*).
\]
By (1), \(|w-w_*|/\gcd(|w-w_*|,|D|)<n^\theta\). The divisor count is the same as for the rational graph. For example the parabola \(w=y-2x,\ x=w^2+w\) fits this criterion even though neither physical coordinate by itself gives a rational inverse on the whole conic.

For a reducible degree-two chart containing the top, apply a line argument only on the **same** irreducible line as that top. It is false to pass freely between parallel components: \((0,0)\) and \((j,j+1)\) lie on the union \(y=x,\ y=x+1\), with \(\gcd(j,j+1)=1\) for arbitrarily many integers \(j\). This synthetic planar example only explains why the component qualifier is needed; it is not a true cubic example.

## 5. Complete bounded-degree geometric genus-zero chart exit

More generally let an implicit geometrically irreducible algebraic curve of bounded degree contain the endpoint-role pairs, and suppose its geometric normalization has genus zero. On a private fan it contributes at most \(n^{\theta+o(1)}\) rows if it contains the actual top. If the normalization has at least two distinct geometric points above the line at infinity, the \(n^{o(1)}\) bound does **not** require the top. Both statements concern actual physical endpoint pairs in one face, not an algebraic chart in formal score coordinates.

**Recover the model and parameter height.** If there are more than \(d^2+O_d(1)\) distinct actual integer points on a degree-\(d\) curve, integer minors on the degree-at-most-\(d\) monomials recover an implicit integer equation of polynomial height; Bézout with the given geometrically irreducible curve forces it to be the same one. Discard the boundedly many singular points for purposes of a parametrization and choose three actual smooth rational points. The genus-zero normalization over \(\mathbf Q\) is \(\mathbb P^1\) since it has a rational point. Normalize its birational morphism to the projective plane curve to send \(0,1,\infty\) to the three selected ordered points. Its three homogeneous coordinate forms \(F,G,H\) have degree \(d\); they have no common geometric root.

Here is a way to bound their height without assuming the supplied curve chart was efficient. Introduce the \(3(d+1)\) coefficients as variables, impose the identity of the implicit equation after substitution, impose the three normalized point conditions, and set one nonzero coordinate coefficient to 1. To impose no common root, select two bounded integer linear combinations of the three forms with nonzero homogeneous resultant, and add an inverse variable for that resultant. Such two combinations exist by avoiding the at most \(d\) root hyperplanes of the first chosen nonzero form. The degrees and dimension of the system are fixed, and coefficient heights are polynomial in \(n\). Any solution gives a morphism of degree \(d\) in its pullback of the plane hyperplane, so, having image the degree-\(d\) curve, it is birational. The three point conditions then determine it uniquely: the inverse images of smooth points are unique and three points determine the normalized Möbius change. The system has a unique rational solution in this chart (including the inverse variable). The fixed dimension/degree isolated-solution height bound, e.g. [Bilu–Strambi, Proposition 2.6](https://www.impan.pl/shop/publication/transaction/download/product/82405#page=6), gives polynomial-height coordinate forms. For an actual smooth pair \((x,y)\) its reduced parameter \([a:b]\) also has polynomial height: at least one of \(F-xH,G-yH\) is a nonzero homogeneous form, and apply the rational-root bound. Singular moving points were only a bounded exception.

**A fixed divisor menu for the denominator.** Clear a common denominator of \(F,G,H\), keeping no common geometric root. Choose a bounded integer linear combination of \(F,G\) having no common root with \(H\). The homogeneous resultant identity (apply in both affine charts) shows that
\[
 H(a,b)\mid C
\]
for one fixed nonzero integer \(C\) of polynomial height, whenever \((a,b)=1\), \(H(a,b)\ne0\), and \(F(a,b)/H(a,b),G(a,b)/H(a,b)\) are both integers. Indeed \(H\) then divides the linear-combination value, so divides the resultant times a power of each of \(a,b\), hence the resultant itself.

If \(H\) has at least two distinct geometric roots, either it has an irreducible factor of degree at least three, an irreducible quadratic, or two distinct rational linear factors. Every chosen primitive factor value divides \(C\) up to a fixed numerical content already present in \(H\). In the degree-at-least-three case the primitive Thue bound of [Bombieri–Schmidt](https://doi.org/10.1007/BF01405092) (with [their correction](https://doi.org/10.1007/BF01389050)) yields \(n^{o(1)}\) parameters, uniformly in the form. For a quadratic use the nonzero norm and polynomial parameter-height argument of §4. For two independent linear factors their values determine both integer coordinates exactly. This proves the off-top case.

If \(H\) has a single geometric root, that point is rational and an integer unimodular parameter change puts it at infinity. Thus \(H\) is a constant times \(b^d\), the moving parameter denominators \(b\) are in a fixed subpower divisor menu, and \(x=f(t),y=g(t)\) are rational-coefficient polynomials in \(t=a/b\). The top \((x_*,y_*)\) is an affine point of the curve, so it has at least one finite geometric normalization preimage. Consequently the polynomial
\[
  J(T)=\gcd_{\mathbf Q[T]}(f(T)-x_*,\,g(T)-y_*)
\]
is nonconstant. This is true even at a singular top with **no rational preimage**. Choose \(J\) with integer coefficients by clearing denominators, and for each moving denominator \(b\) put \(J_b(a)=b^{\deg J}J(a/b)\). After multiplying by one fixed polynomial-height integer \(D_b\) (a coefficient denominator times a bounded power of \(b\)), \(J_b(a)\) divides each of \(D_b(x-x_*),D_b(y-y_*)\). The exact zeros of \(J_b\) give bounded exceptions. For every other \(a\), (1) gives
\[
       |J_b(a)|/\gcd(|J_b(a)|,|D_b|)<n^\theta .
\]
There are \(n^{\theta+o(1)}\) possibilities for this integer polynomial value by divisor enumeration; every value has boundedly many \(a\). Summing over the subpower denominator menu proves the asserted genus-zero bound, without conflating geometric rationality of the chart with a rational lift at the particular top point.
