# Generic and exceptional genera of a true ternary translation section

This is the exact geometric secondary analysis for the pure same-level displacement in [the physical vector paper](support-true-ternary-noncube-physical-displacement-incidence.md). Let \(u=(u_1,u_2,u_3)\in\mathbf Z^3\) have three nonzero entries and arise from two distinct positive triples at the same rational \(L>0\). Let \(C_u=X_L\cap Q_u\) be its projective (3,2) section, assumed geometrically integral; a geometrically split positive noncube section already has boundedly many rational points by the Picard argument. Then the geometric genus of \(C_u\) is **at least two**, and at least three when the \(u_i\) are pairwise distinct and no pair is opposite. More exactly, all singularities are ordinary nodes and there are at most two of them. Thus neither a rational polynomial chart nor a general rational multi-pole chart can produce a growing multiplicity for a true fixed nonzero displacement with three nonzero components. This is a geometry statement, not an unconditional uniform rational-point bound across all parameter curves.

## Affine singularities

In midpoint coordinates \(X_i=x_i+u_i/2\), write \(C=\sum_i u_i^3\ne0\) (by the exponent-three Fermat theorem). The exact two equations are
\[
Q=3\sum_i u_iX_i^2+C/4=0,\qquad
G=\sum_i X_i^3+\tfrac34\sum_i u_i^2 X_i=L .
\]
The affine quadric is smooth since its critical point is the origin, not on \(Q=0\). At an affine singularity, proportional gradients force all ratios \(X_i/u_i\) to be roots of a single quadratic with product \(1/4\). If all ratios are the same \(R\), then \(R^2=-1/12\) and \(L=2RC/3\) is nonreal. Otherwise write the two distinct ratios as \(t/2\) and \(1/(2t)\) with \(t\ne0\), assigning \(t/2\) to the singleton coordinate after inverting \(t\) if needed. Let the sums of direction cubes in the two groups be \(A\) (one cube), \(B\) (two cubes), with \(A+B=C\). Put \(r=t^2\). The exact equations give
\[
 3A r^2+(A+B)r+3B=0,\qquad
 8L/t=A(r+3)+B(1+3r)/r^2 .
\]
When \(B=0\), the nonzero \(r=-1/3\) again yields nonreal \(L\). Otherwise, reduce \(r[A(r+3)+B(1+3r)/r^2]^2/64\) modulo the first equation. Its degree-one remainder has coefficient of \(r\) equal to
\[
 -\frac{(A-B)(A^2-34AB+B^2)}{576B}.
\]
This is nonzero: \(A=B\) would express a nonzero integer cube as a sum of two nonzero integer cubes, and the vanishing of the second factor would give the irrational ratio \(A/B=17\pm12\sqrt2\). Since the expression equals the rational \(L^2\), \(r\) is rational. The second identity with \(L\ne0\) then forces \(t\) rational as well. In particular \(r>0\), and \(A,B\) have opposite signs.

Every such singularity is an ordinary node. For the constrained Hessian, \(\nabla^2(G-\lambda Q)\) is diagonal with entries \(6u_i(X_i/u_i-\lambda)\) and the two parenthesized values are nonzero and opposite. The restriction to the tangent plane of \(Q\) is degenerate exactly if its normal vector \(n_i=6u_iX_i\) satisfies \(n^{\mathsf T}(\nabla^2(G-\lambda Q))^{-1} n=0\). With the two ratios this would force \(A t^4=B\), impossible by the opposite signs. The local quadratic plane-curve cone therefore has two distinct complex tangent directions.

There is a useful joint bound on the partitions, not just one node per partition. The first relation gives \(-B/A=r(3r+1)/(r+3)=f(r)\), and \(f(1/r)=1/f(r)\). Substitution in the second relation gives
\[
 8L=\frac{A(r-1)^3}{t(r+3)},\qquad
 \frac{|L|}{|C|}
 =\frac{(r-1)^2}{24|t|(r+1)}
 =\frac{T-4/T}{24},\quad T=|t|+|t|^{-1}.
\]
Thus the same \(L,C\) fix \(r\) up to reciprocal, and the only two possible singleton coefficients \(A\) sum to \(C\). Both cannot occur as distinct coordinates, for then the remaining displacement coordinate would be zero. So a single value \(A\) accounts for all affine singularities. The two displayed identities also give at most one node for a given singleton: \(f\) is strictly increasing on \(r>0\) (differentiate), and \(L\) fixes the sign of \(t\) since \(r=1\) would force \(C=0\). Hence at most two affine nodes (there cannot be three equal displacement components for an actual positive shift on the same level), and at most one if all components are pairwise distinct.

## Infinity and the total genus loss

At infinity the homogeneous terms are \(\sum X_i^3=0\), \(\sum u_i X_i^2=0\), and gradients in the \(W\) direction vanish. Dependence of the two gradients would force the nonzero coordinates \(X_i\) to be proportional to the corresponding \(u_i\); their indexed cube sum would then be zero. Hence singularities at infinity occur precisely at the flexes belonging to opposite displacement pairs. They are ordinary nodes: for \(u=(a,-a,b)\), normalize the difference of the first two midpoint coordinates to \(1\), let \(S\) be their sum and \(Z\) the third. The quadric reads
\[
3aS+3bZ^2+b^3W^2/4=0.
\]
Substitute into the score equation \( (S^3+3S)/4+Z^3+(3/4)(a^2 S+b^2 Z)W^2-LW^3=0\). The local quadratic cone is a nonzero scalar multiple of \(Z^2+b^2W^2/12\), hence nondegenerate.

If there are no opposite pairs, the affine bound supplies at most two nodes, and at most one for three pairwise distinct shifts. Exactly one opposite pair makes the three components distinct, hence at most one affine plus one infinity node. Two opposite pairs force a permutation of \((a,a,-a)\) or its negative. Singleton \(A=a^3\) then gives \(B=0\); \(A=-a^3,B=2a^3\) has quadratic discriminant \(73a^6\) and no rational \(r\). Thus in that case there are precisely two infinity nodes and no affine nodes. By adjunction the complete intersection has arithmetic genus four, proving the geometric genus statements.

For fixed normalized \(u\) and normalized ratio of \(L\) to the cube of its common scale, the resulting genus-\(\ge2\) curve has only finitely many rational points by Faltings, so simply scaling one such parameter pair cannot generate an unbounded multiplicity. No height-uniform genus-\(\ge2\) bound is inferred from that theorem, and no physical shift compression is inferred from scalar equality.

## Rational denominator forces a stronger smooth short-shift window

Let \(H=\max_i|u_i|\) be the **actual** absolute shift size (not primitive direction height). At any affine node with integral \(L\), write \(t=a/b\) with coprime integers \(a,b\), \(ab\ne0\). Set \(U=a^2(3a^2+b^2)\), \(V=b^2(a^2+3b^2)\), \(e=\gcd(U,V)\). Then \(e\mid12\): an odd common prime dividing one of \(a,b\) can only be \(3\), with valuation at most one in the other factor; an odd prime dividing neither cannot divide both \(3a^2+b^2,a^2+3b^2\) since their determinant is \(8\); at 2, only odd \(a,b\) contribute and both factors then have valuation exactly two. As \(B/A=-U/V\), write \(A=\ell V/e\), \(B=-\ell U/e\) for \(\ell\in\mathbf Z\setminus\{0\}\). The exact second formula for \(L\) becomes
\[
 8L=\frac{\ell(a^2-b^2)^3}{e a b}.
\]
Since \(\gcd(ab,a^2-b^2)=1\), integrality of \(L\) gives \(ab\mid\ell\). If \(Z=\max(|a|,|b|)\), then \(\max(|A|,|B|)\gg |\ell|Z^4\gg Z^5\), whence \(Z\ll H^{3/5}\). Using \(T=|a/b|+|b/a|\ll Z\) from the preceding identity for \(|L/C|\), we obtain
\[
 \boxed{\ L\ll H^{18/5}\quad\text{at an affine singularity.}\ }
\]
At a macro level \(L\asymp M^3\), all truly short shifts \(H=o(M^{5/6})\) therefore have no affine singularities; unless there is an opposite pair they give smooth genus-four shift sections. Infinity singularities are exactly the explicit nodes above.

There is also a scale-free balance test. For a genuine positive shift \(L\ge\max(|A|,|B|)\), since each is a subtotal of signed displacement cubes and \(L\) is at least the sum of positive (or negative absolute) displacement cubes by either endpoint. If \(r\ge1\), then \(|L/B|=(r-1)^3/[8r^{3/2}(3r+1)]<\sqrt r/24\); hence \(r>576\) and \(|B/A|=f(r)>1720\). For \(r\le1\) interchange the groups. An affine node cannot occur unless its two cube subtotals are so unbalanced. Neither exclusion is a substitute for a uniform integral-point estimate on the smooth genus-four curves.

## Affine singular shifts as a whole are divisor-paid (also mixed levels)

This separate statement counts displacement vectors, rather than points in one section. Let the two positive noncube integer levels be \(L,L'\), let \(D=L'-L\), and assume all three \(u_i\ne0\). At an affine singular point the uncentered endpoint gradients are proportional, so
\[
 x_i+u_i=\epsilon_i s x_i,\qquad \epsilon_i\in\{1,-1\}
\]
with one nonzero \(s\). No \(x_i\) is zero and \(s\ne\pm1\): otherwise a corresponding \(u_i=0\), or all endpoints are negatives and \(L'=-L\). Write \(A,B\) for the sums of \(u_i^3\) in the plus and minus groups, \(C=A+B\), and \(S=s^2\). Solving the two score equations gives
\[
 A=\tfrac12(s-1)^3(L+L'/s^3),\quad
 B=\tfrac12(s+1)^3(L'/s^3-L),
\]
\[
 C=D-3LS+3L'/S,\qquad 2A-C=s\left[L(S+3)-L'\left(3/S+1/S^2\right)\right].
\]
Here \(A\ne B\): for two groups use the exponent-three Fermat theorem on a singleton cube and the sum of two cubes; for one group use \(C\ne0\). The two roots of \(3L S^2+(C-D)S-3L'=0\) are real with opposite signs. Squaring the last identity gives a positive rational number \(S\) times the square of a real nonzero rational function of \(S\). Thus \(S>0\). If its quadratic conjugate were distinct, it would be negative and yield a negative value for the same rational square. Hence \(S\in\mathbf Q\), and the unsquared identity gives \(s\in\mathbf Q\).

It follows that
\[
 W=3(LS+L'/S)\in\mathbf Q,\qquad
 W^2=(C-D)^2+36LL' ,
\]
and \(W\) is an integer. Hence \(W\pm(C-D)\) are divisors with fixed product \(36LL'\), leaving only \(M^\epsilon\) possible values of \(C\) for levels and coordinate bounds polynomial in \(M\). Given \(C\), the positive \(S\) is unique, the sign choices \(s=\pm\sqrt S\) give at most two choices, and \(A,B\) are fixed. In the two-group case one is a singleton cube, fixing its physical displacement, and the complementary sum is a nonzero signed two-cube divisor problem. If that other sum were zero, the first identities would imply \(s^3=L'/L\) after swapping the group signs if necessary, and the singleton would be \((s-1)^3 L\), violating noncube \(L\). Consequently the two-group case yields \(M^\epsilon\) actual displacements in total. In particular for \(L=L'\) the one-group case is impossible (it would force \(s=1\) after sign choice), so the total is \(M^\epsilon\) without exception.

If \(L'\ne L\) and all signs are uniform, the branch is possible only if \(s^3=L'/L\) for positive rational \(s\) after changing signs, and then \(\sum u_i^3=(s-1)^3L\). This is a genuine degree-three displacement surface, already quadratic-energy-paid by the [dimension-two incidence cut](support-true-ternary-noncube-physical-displacement-incidence.md#bounded-parameter-incidence-improvement-and-exact-one-dimensional-menus). Thus in any same-level analysis affine-singular shifts have total mass \(O_\epsilon(M^\epsilon m)\) and energy \(O_\epsilon(M^\epsilon m^2)\); infinity singulars are the union of the three physical planes \(u_i+u_j=0\), also quadratic-energy-paid. Geometrically split sections have bounded rational multiplicity. All genuinely superquadratic displacement energy must therefore come from smooth genus-four shift sections, not from singular or rational geometric degeneracies. In the mixed case the corresponding affine exceptions are divisor-many plus at most the one displayed physical surface.

For a same-level true positive pair, we additionally have \(|C|<L\). If \(s=a/b\) in lowest terms, \(W\pm C\) are \(6Ls^2\) and \(6L/s^2\), so \(a^2b^2\mid 6L\) after discarding signs and \(s^2\) is in \(((\sqrt{37}-1)/6,(\sqrt{37}+1)/6)\). In particular **squarefree** \(L\) has no affine singular shift: then \(|a|,|b|\) divide \(6\), and the interval forces \(|a|=|b|\), the excluded \(s=\pm1\). This is a structural sieve, without implying that the native large levels must be squarefree.
