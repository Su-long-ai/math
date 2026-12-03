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
