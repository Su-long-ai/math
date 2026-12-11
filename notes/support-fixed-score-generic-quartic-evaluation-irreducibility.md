# Generic algebraic obstruction to supplying a fixed-score quartic evaluation

This is a function-field statement at an actual fixed score. It complements the [integer graph receiver, c6f47c4c](https://github.com/Su-long-ai/math/blob/c6f47c4c/checkpoints/original-five-anchor-rational-root-two-sided-denominator.md): it rules out a universal rational-in-target recipe for its late site, but not a supplier exploiting thin genuinely integral points. It gives no bound on the size of an arbitrary fixed-score roster.

## The statement

Over an algebraically closed field \(k\) of characteristic zero (also characteristic \(>3\)), fix a cubic \(F\) with nonzero leading coefficient and a scalar \(s\). Let \(K=k(V)\), where the **ordered** affine level
\[
 V:\quad \sum_{i=1}^4 F(y_i)=s
\]
has raw coordinates \(y_i\), and \(P(Z)=\prod_i(Z-y_i)\). Fix any irreducible polynomial \(H(Z,W)\in k[Z,W]\) which is neither vertical nor \(W\), up to scalars. Its coefficients can depend arbitrarily on the fixed source. Then
\[
 H(Z,P(Z)) \quad\text{is irreducible over }K.
\]
More precisely, write \(H(Z,Z^4+D)=\sum c_{ij}Z^iD^j\). Its degree in \(Z\) after the evaluation equals \(\max_{c_{ij}\ne0}(i+3j)\). In particular there is no generic rational or quadratic site for a nonzero fixed graph. The only nonvertical type with generic site degree at most three is \(W=Q(Z)\) for a monic quartic \(Q\). That site has generic degree **three**, not one. Thus a monic quartic forecast can work at a rational site only on arithmetic specializations; no different universal low-degree algebraic formula supplies the desired nonzero evaluation. \(H=W\) is precisely the excluded site at a target root.

An affine translation and scaling of the score allow \(F(y)=y^3+\kappa y\); the translation of \(Z\) is made simultaneously, leaving each \(Z-y_i\) unchanged. The top form \(\sum_i y_i^3\) is irreducible (its projective surface is smooth), so \(V\) is integral at every \(s\).

## Fixed-source base: the symmetric incidence

In unordered coordinates \(a=e_1(y), b=e_2(y), d=e_4(y)\), the remaining coordinate is determined by the score:
\[
 e_3(y)=ab-a^3/3-\kappa a/3+s/3.
\]
The symmetric level is therefore affine three-space with free \(a,b,d\). In its polynomial ring with \(Z\) added, \(W=P(Z)\) is an invertible coordinate replacement for \(d\), since the coefficient of \(d\) is one. Consequently the symmetric incidence \(H(Z,P(Z))=0\) is geometrically integral and its function field is \(k(H)(a,b)\), where \(k(H)\) is the plane-curve function field with coordinates \(z,w\). Here \(z\) is nonconstant and \(w\ne0\) as a rational function since we excluded the vertical and zero graphs.

This argument alone does not give irreducibility over **ordered** roots. The following geometric calculation is what permits that base change.

## The quartic retains its full \(S_4\) ordering cover on the incidence

Shift the four generic roots by \(z\), writing \(u_i=y_i-z\), and now use \(a,b\) for their first two elementary coefficients (an invertible change of the two free coordinates over \(k(H)\)). Let \(c=a+2z\). Using
\[
 \sum_i F(u_i+z)
 =\sum_i u_i^3+3z\sum_i u_i^2+(3z^2+\kappa)\sum_i u_i+4(z^3+\kappa z)
\]
and the Newton identity shows that the quartic with these shifted roots is
\[
 R_a(U)+b\,U(U-c),
 \qquad R_a(U)=U^4-aU^3+\big(a^3/3+za^2+(z^2+\kappa/3)a-s'/3\big)U+w,
 \quad s'=s-4(z^3+\kappa z).
\]
In particular \(R_a(0)=w\ne0\), and \(R_a(c)\) as a polynomial in \(a\) has degree four with leading coefficient \(1/3\). The denominator \(U(U-c)\) is squarefree for generic \(a\). Over the algebraic closure of the constant field \(k(H)(a)\), the map
\[
 U\longmapsto -R_a(U)/[U(U-c)]
\]
has degree four with simple poles at \(0,c\) and a double pole at infinity. Its geometric monodromy on the four sheets over \(b\) is transitive; inertia at infinity is a transposition from the ramification indices \(1,1,2\).

There is no nontrivial block system. Otherwise the rational map factors through two maps of degree two, by the degree-two intermediate field and Lüroth's theorem. In that factorization the outer map must have two simple poles: a double pole would give only even pole orders in the composition. The inner quadratic map has a unique double pole **above one of those two outer pole sites**, at \(U=\infty\), and the two points \(0,c\) map to the other site. Its nontrivial deck transformation thus fixes infinity and swaps \(0,c\), so is \(U\mapsto c-U\). The denominator \(U(U-c)\) is invariant under that affine involution. Invariance of the numerator quartic would force its cubic coefficient to be \(-2c\), so \(a=2c\), impossible for free \(a\) and \(c=a+2z\). This rules out imprimitive monodromy without a genericity assertion about \(s,z,w\). A primitive transitive subgroup of \(S_4\) containing a transposition is \(S_4\): take the graph of all conjugates of that transposition; its connected components form a block system, and the transpositions of a connected graph generate the full symmetric group.

Thus the pullback of the symmetric incidence to the ordered-root cover is generically integral, since enumerating all orderings over its function field is a single Galois orbit of size 24. There are no competing components of that dimension mapping to a lower-dimensional subvariety of the symmetric incidence, because the root-ordering map is finite. In particular its equation, regarded over \(K\) in the free coordinate \(Z\), has only one irreducible factor. It occurs with multiplicity one: over the generic squarefree quartic locus the ordering map is finite étale, so the base change of the reduced symmetric incidence is reduced there.

## Degree and the arithmetic frontier

After replacing \(W\) by \(Z^4+D\), the actual \(D=P(Z)-Z^4\) has degree three and leading coefficient \(-e_1(y)\), transcendental over \(k\). Terms of maximal weight \(i+3j\) contribute a nonzero polynomial in that coefficient (for each \(j\) there is at most one such \(i\)); hence the stated degree is exact. If the degree is at most three and the graph is nonvertical, the transformed polynomial must be linear in \(D\) with constant nonzero coefficient and remaining terms of degree at most three. This is exactly the monic-quartic forecast type. The degree-four bound outside this class is sharp already for \(H=W-\lambda\) with \(\lambda\ne0\).

For any fixed finite menu of nonzero graph forecasts, a rational site recipe in the ordered raw coordinates can satisfy one of them only on a proper Zariski closed subset (after also accounting for poles of the recipes and the excluded zero reading). The statement still holds if the recipes and each graph are specified after an entire source row: that row is frozen in \(k\). A lower-dimensional algebraic subset can contain many of the actual integer points of a finite, very sparse alphabet, and integer sites may be chosen without any rational formula. The theorem neither pays those specializations nor supplies a genuinely economical menu of them.

## Exact finite checks

[GitHub Actions job 150132219836](https://github.com/Su-long-ai/math/actions/runs/48827384612/job/150132219836), source `2d6938bcad4f64d0f33eb5dcb87618ca5e7379c2`, checked the shifted quartic identity on 6,761 actual ordered raw quartets at three fixed scores over p=11,13,17, and encountered 2,328 separate excluded zero evaluations. For the same symmetric pencils it independently found 109 split quartics, 1,826 irreducible quartics, and 1,169 squarefree quartics with two linear factors and one irreducible quadratic. The cases include pure, positive lower coefficient, and negative lower coefficient at exact zero score; this tests formulas and gates, not the geometric irreducibility proof or any claim of an integer supplier.


## Horizontal graphs need no coefficient-height assumption

There is an additional exact integer receiver for the horizontal case, distinct from the generic theorem. For any nonzero prescribed **integer** \(N\), however large, count actual quartets of one fixed score from a raw signed alphabet in \([-M,M]\), having \(P(t)=N\) at some integer \(t\). The bound is still \(M^{o(1)}n\). Moreover the sites with \(|t|>C M^4\) contribute only a bounded number of quartets altogether, with no dependence on \(N\).

Indeed in the complementary bounded-site branch \(N=P(t)\) itself has polynomial height, hence the exact integer graph receiver applies as stated there. In the enormous-site branch, put \(\sigma=\sum y_i\), \(v_i=4y_i-\sigma\), and \(R=4t-\sigma\). Necessarily \(N>0\), and
\[
 256N=\prod_i(R-v_i)
      =R^4+e_2(v)R^2-e_3(v)R+e_4(v).
\]
Thus \((256N)^{1/4}=|R|+O(M^2/|R|)\), which determines \(|R|\) as the unique nearest integer; try both signs of \(R\). With \(C\) an absolute sufficiently large constant, all three displayed lower coefficients have magnitude \(<|R|/4\). Take balanced remainders modulo \(|R|\), dividing by the **signed** \(R\) after removing each digit, to recover \(e_4(v),-e_3(v),e_2(v)\) exactly. Along with \(e_1(v)=0\) this recovers the centered multiset. For any ordering, the real score equation \(\sum_i F((v_i+\sigma)/4)=s\) is a nonzero cubic in \(\sigma\) with fixed nonzero leading coefficient, and hence has at most three candidates. Neither selecting the sites nor factoring the giant value \(N\) is needed. This improvement does not supply a horizontal graph meeting any large part of an actual level. The [signed huge-site regression](https://github.com/Su-long-ai/math/actions/runs/48827882167/job/150133987503) recovers the same centered shape from actual evaluations at both signs of the site. The two disjoint quartets \((1,5,9,15)\) and \((3,7,11,17)\) have the same exact score for \(F(x)=x^3-298x\), and translating the site by two preserves the huge evaluation exactly.


## If the actual raw sum is given, reflection is the unique extra graph

Keep the depressed normalization \(F(y)=y^3+\kappa y\). Additionally fix the actual first raw sum \(A=\sum y_i\), and assume \((A,s)\ne(0,0)\). On the corresponding ordered function field the only additional irreducible nonvertical graph that can admit a rational site is
\[
 H(Z,W)=W+\tfrac13(A-2Z)\big(F(A-Z)+F(Z)-s\big).
\]
This graph is the genuine reflection identity: its composition is \(P(A-Z)\), whose four rational sites are \(A-y_i\), i.e. the sums of the other three actual roots. Here the zero-value gate is still applied at any arithmetic site, just as before.

For the proof, the symmetric level has two free variables \(b,d\), and the same coordinate change \(W=P(Z)\) gives its symmetric incidence over \(k(H)(b)\). In the shifted pencil \(a=A-4z,\ c=A-2z\). The two possible common roots of numerator and denominator are at \(U=0,c\): \(R_a(0)=w\) and \(R_a(c)=P(A-z)\). They account for the zero and reflection graphs, respectively, since
\[
 3\big(P(A-z)-P(z)\big)=(A-2z)\big(F(A-z)+F(z)-s\big).
\]
Away from those graphs, \(z\) remains transcendental and the pole pattern and imprimitivity test are unchanged. Indeed the deck transformation in original coordinates must be \(Y\mapsto A-Y\). Its required equality of cubic coefficients would imply \(A=0\). In that case \(s\ne0\) and the nonzero odd term \(-sY/3\) of \(P(Y)\) excludes the symmetry. Thus the generic \(S_4\) ordering argument still applies, giving irreducibility of the composition. Here one replaces \(W\) by \(Z^4-AZ^3+D\) for the degree test: the true \(D\) has degree two with transcendental leading coefficient \(b\). The exact degree is the maximal weight for weights \((1,2)\), hence a nonvertical graph has degree at least two. The unrestricted symmetric level itself has this same \(S_4\) ordering cover, as is also seen by keeping \(z,w\) free instead of imposing a graph. The ordered raw level is geometrically integral: the defining plane and cubic give components of dimension two and all must dominate the symmetric level under the finite ordering map. The excluded \((A,s)=(0,0)\) case has the familiar opposite-pair degeneracy. This uniqueness does not select or compress the late raw-sum name \(A\).
