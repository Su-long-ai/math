# The ordinary-subsum cut and the smooth-dual-conic obstruction for linear templates

The following is an absolute deletion on a real projected source, followed by an exact classifier of the remaining *supplied linear templates*. It was motivated by [the full four-place local witnesses](support-full-fixed-e7-circuit-critical-height-rotation-obstruction.md), whose two common ordinary centres put them in a globally payable sector. It does not force an arbitrary counterexample to be a linear template or prove the unrestricted eighth moment.

## 1. Fixed full and partial ordinary defects cost \(n^4\)

Let \(A\subset[1,M]\cap\mathbb Z\) be positive, \(|A|=n\), with cubic \(f(x)=x^3\). Prescribe the full ordinary defect
\[
 d=\sum_{i=1}^4 x_i-\sum_{j=1}^4 y_j
\]
and one partial ordinary defect \(b=\sum_{i\in I}x_i-\sum_{j\in J}y_j\), where \(J\) is a nonempty proper subset of the four opposite positions. Keep the exact original cubic equality \(\sum_i x_i^3=\sum_j y_j^3\). Then the number of original tuples is \(O_\epsilon(M^\epsilon n^4)\) for every fixed pair of values \((d,b)\), uniformly in their heights. Indeed fix the entire true plus quartet. The two sums of the \(J,J^c\) groups on the minus side are specified.
- If the groups have sizes one and three, the singleton is fixed and the other group has fixed ordinary and cubic sum. Its three positive pair sums have fixed nonzero product by \((a+b+c)^3-a^3-b^3-c^3=3(a+b)(b+c)(c+a)\). Divisor choices recover the triple.
- For group sizes two and two, let the positive sums be \(S,T\), and the ordinary gaps be \(u,v\). By the cube-pair identity the exact scalar equation gives \(Su^2+Tv^2=N\) with \(N\) specified. If \(N=0\) there is at most one gap vector, and if \(N<0\) none. Otherwise the norm \(SN\) of \(Su+v\sqrt{-ST}\) is positive. Its principal ideal divides \((SN)\) in the imaginary quadratic field, uniformly with only subpower many possibilities; the units have bounded order. Hence the actual opposite gap vectors, and therefore pairs, are divisor-many.

In particular on the exact \(d=0\) stratum every proper ordinary subsum match between the two original sides is absolutely paid, even when the exact square defect is nonzero. A subcritical supplied menu of \((d,b)\) values costs the menu size times the same bound; this does not treat an unspecified menu of projected width \(J\).

There is also a useful \(b=0\) deletion without fixing \(d\) when the ordinary match is **two versus two** and the original eight roots are distinct. Recut these four roots as the first block, let \(x,S-x\) and \(y,z\) be its pairs with \(y+z=S\), and let \(t\) be its actual cubic difference. Then \(t=3S(y-x)(z-x)\), nonzero by privacy. For fixed \(t\), three nonzero divisor labels determine \(S,y-x,z-x\), hence the entire block. Choose the remaining four real roots freely; their cubic subtotal determines \(t\). This gives \(O_\epsilon(M^\epsilon n^4)\) on the complete original source, independently of the full ordinary defect.

## 2. Dual geometry of an ordinary-indecomposable rank-three linear identity

Consider eight rational homogeneous linear forms in three independent parameters giving an identity of four plus cubes and four minus cubes, with exact signed linear sum zero. Assume there is a real positive-domain point with all eight actual roots different, and the raw forms span rank three. Absorb the signs into the eight forms. Call it ordinary-indecomposable if no proper nonempty signed subset of those forms sums identically to zero (such a subset must meet both positive sides on a real positive domain). The previous section pays all actual solutions on a decomposable template, as part of the whole absolute sector, not one template at a time.

**Claim.** In an ordinary-indecomposable template the eight coefficient directions are pairwise distinct in the dual plane and lie on one **smooth rational conic**.

Group the coefficient directions projectively, and combine the signed cubic coefficients within each group. A group of cancelled cubic coefficient requires at least four original forms: a single nonzero cube cannot cancel, a sum of two cubes equal to zero would give equal opposite actual roots, and three nonzero cubes cannot sum to zero over \(\mathbf Q\) (the exponent-three Fermat theorem). The surviving distinct directions, with nonzero coefficients, satisfy a full-support relation on degree-three forms. In particular they have the Cayley–Bacharach property for cubics: any cubic vanishing on all surviving points except one vanishes there as well.

Here the needed plane-geometric bound is elementary. Removing a line from such a set gives a residual set with that property for quadrics, by multiplying a quadratic by the line equation. A nonempty set of at most five points with no four collinear cannot have the property for quadrics: for each point, the at most four others can be covered by two lines avoiding it (partition them into allowable pairs/singletons). Thus if there are at most seven surviving directions, a line of maximal occupancy leaves no residual: if it has at most three points, the residual has at most five points and no four collinear; if it has at least four points, the residual has at most three. Hence those surviving directions are all collinear, and at least five are needed for a nontrivial cubic relation on a line. Rank three would require a cancelled direction off that line, taking at least four more slots, impossible in eight. If no direction survives, rank three similarly takes at least three cancelled groups, impossible. Consequently all eight directions are distinct and survive.

For eight noncollinear directions, a maximal line with at least five points is again impossible by its small residual. If it has four, the four residual points must be on another line, giving a reducible conic; if it has three, the residual-five bound gives a contradiction. If no three are collinear, remove any two points by their line. The remaining six have the quadratic property, so their six square evaluation conditions have nontrivial kernel, giving a conic. Such a conic must be smooth (two lines cannot cover six points without three collinear). Two such residual sets associated to pairs sharing one point have five common points and therefore the same conic by Bézout. Vary the pairs to get all eight on one smooth rational conic.

It remains to pay the reducible-conic case. The two lines each have four coefficient directions and their intersection is not one of the eight (otherwise one line would contain at least five). Write \(U\) for the common direction of the two lines, and \(V,W\) for their independent complements. The four signed cubes on the first line sum to \(\lambda U^3\), since that sum depends only on \(U,V\) and also is minus the second line's sum in \(U,W\). Similarly their linear sum is \(eU\), and the two second-line parameters are \(-\lambda,-e\). For one line write the four forms as \(a_i U+b_i V\), with all \(b_i\ne0\). From \(\sum b_i=\sum b_i^3=0\), the \(b_i\) pair into \((b,-b,c,-c)\). (For four variables of sum zero their cube sum is a product of three pair sums up to a nonzero factor.) Denote the corresponding sums of the \(a_i\)'s by \(A,C\), and their within-pair differences by \(B,D\). The \(UV^2,U^2V\) coefficients give \(C=-(b/c)^2A\) and, unless \(A=C=0\), \(D=(c/b)B\). Hence
\[
 e=A+C,\qquad \lambda=(A^3+C^3)/4 .
\]
If \(e=0\), the first line's whole four-slot linear sum already vanishes. Otherwise put \(t=(b/c)^2>0,\ t\ne1\); then
\[
 4\lambda/e^3=(1+t+t^2)/(1-t)^2 .
\]
For the second line \((\lambda,e)\) both change sign, so the same value forces \(t'=t\) or \(t'=1/t\), by factoring the cross-multiplied equation as \((t-t')(1-t t')=0\). The two pair sums of the second line are therefore \(-A,-C\), possibly interchanged. One pair from each line gives a zero proper signed subsum. Thus every reducible-conic template is ordinarily decomposable, as claimed.

## 3. Exact smooth-conic successor

Parametrize the smooth rational conic through any of its rational points and choose a rational coordinate with all eight parameters \(t_i\) finite and distinct. After one invertible rational linear parameter change the signed forms are
\[
 c_i(U+t_i V+t_i^2 W),\qquad c_i\in\mathbf Q^\times,\qquad P(T)=\prod_{i=1}^8(T-t_i).
\]
The cubic identity is exactly \(\sum_i c_i^3 t_i^j=0\) for \(0\le j\le6\), since each exponent occurs in the expansion of \((U+tV+t^2W)^3\). By Vandermonde its one-dimensional kernel gives \(c_i^3=\kappa/P'(t_i)\) for \(\kappa\ne0\). The ordinary constraints \(\sum_i c_i t_i^j=0\), \(0\le j\le2\), independently give \(c_i=B(t_i)/P'(t_i)\) with \(B\in\mathbf Q[T]\), \(\deg B\le4\): these five dimensions follow directly from Lagrange interpolation. Thus an exact equivalent test is
\[
 B^3\equiv \kappa(P')^2\pmod P,\qquad B(t_i)\ne0.
\]
A proper zero ordinary subsum here must have size four, because every at most three columns \((1,t_i,t_i^2)\) are independent, also for the complement. For a partition \(P=P_I P_{I^c}\) into two quartics, Lagrange interpolation on the first four points shows its ordinary subsum vanishes exactly when \(B\) is in the rational linear span of \(P_I,P_{I^c}\).

So an escaping exact linear fixture requires this smooth-conic polynomial congruence with \(B\) **outside every** such quartic span, plus an actual positive macro domain and the native masks. The criterion does not imply existence; it is not permissible to treat it as a supplier. For comparison, even \((63,64,97,101)\) versus \((62,70,85,108)\) is an actual ordinary-indecomposable scalar collision with distinct roots, but no rank-three linear family follows from that one point.
