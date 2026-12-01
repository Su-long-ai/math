# All distinct commensurate templates: strict off-line saving and thin exceptional scores

This strengthens the [degree-six fixed-level lift](all-commensurate-centres-fixed-level-affine-degree-six.md). Keep the same notation and distinct positive \(r_i\); allow a fixed general cubic. Write \(B=H+H^3/G\) and \(\gamma=1/2+1/\sqrt6<1\). For each fixed true \(d\) and one admissible first-moment value \(k\), there are at most 36 affine lines on the lifted graph surface, even over \(\mathbb C\). The number of *true points lying off all these lines* is \(O_\eta(B^{\gamma+\eta})\). For each rational actual line with a primitive nonvertical integer t-direction \(v_*\), its actual population is at most
\[
 O\left(1+\min\{n,H/\|v_*\|_\infty\}\right).
\]
These assertions do not assume that the conic-cubic directions are all distinct, all irrational, or all simple. The [independent-residue common-pitch case](commensurate-centres-common-pitch-fixed-level.md) follows with \(B=RH+DH^3/G\) and the same unit t-direction.

There is also a uniform *exceptional-level* bound at the critical scale. Suppose \(R\) is bounded (or subpower), \(H\ll\sqrt G\), and \(G\gg_P R^2(H+1)\) with a sufficiently large fixed implicit constant. The last condition is automatic on the critical bounded-multiplier scale for large G. Take \(H\asymp n\) for the strict fifth-scale energy comparison below. Across the entire fixed four-role template, only \(O_{P,\eta}(M^\eta(1+H))\) distinct true levels d can have a lifted rational line containing two or more actual root records, still grouping each record with its actual k. All other d therefore satisfy \(c_d\ll_{P,\eta}M^\eta H^\gamma\). In particular the true scalar square mean of this four-role bank obeys
\[
 \sum_d c_d^2\ll_{P,\eta}M^\eta\left(n^4H^\gamma+H^3\right).
                                                               \tag{1}
\]
No such template or scope is asserted for the generic scalar eighth. Common-pitch versions of the exceptional-level bound follow under \(D H^2\ll G\) and \(R^2 D(H+1)\ll G\) (the latter ensures the nonzero physical first moment in the nontaxicab case). All exponents may absorb a free subpower factor.

## 1. Uniform finite lines for each fixed d and k

A line in source graph coordinates projects to an actual affine line in the three t-coordinates: the projection is a graph isomorphism and a pure extra-coordinate line is impossible. Its projective direction \(v\) in those three coordinates lies in \(C_3(v)=Q_2(v)=0\) on \(\mathbf P^2\), a scheme of degree 6 because the forms are coprime. For fixed \(v\), every F-line in that direction lies on the hypersurfaces \(F=\partial_vF=0\). Since the absolutely irreducible cubic F has irreducible top ternary form, its derivative in any nonzero constant direction is nonzero and of smaller degree. Thus the intersection is a curve of degree at most six, and contains at most six line components. There are at most 36 source lines, independently of all coefficients. On a rational line containing an integral true point, all other integral t-points differ by integer multiples of the primitive direction. The t-box gives the \(H/\|v_*\|_\infty\) population cap, and any nonconstant actual root coordinate gives the cap \(n\).

For the strict off-line integral bound, use the bounded projective linear finite birational projection of the degree-six lift to the sextic Y and argue exactly as in [the rational-direction-free case](line-free-degree-six-fixed-level-saving.md), but remove the source lines. Each projected rational line meeting the smooth locus of Y has, above its generic smooth point, a degree-one source curve, hence a source line. It cannot contribute an off-line source point over any regular image point because the map is an isomorphism there. The source points above the image singular locus lie on a degree-bounded proper curve, obtained by pulling back a nonzero partial derivative of the defining sextic and intersecting it with X. Its source lines are discarded and its other components cost \(O_\eta(B^{1/2+\eta})\); non-Q lines have at most one rational point. On the regular image the Salberger curve cover (as quoted in Vermeulen Proposition 5.1) has \(O(B^{1/\sqrt6}\log B)\) bounded-degree curves and \(O_\eta(B^{2/\sqrt6+\eta})\) leftover points. Apart from lines just covered, each curve costs \(O_\eta(B^{1/2+\eta})\). Thus \(O_\eta(B^{\gamma+\eta})\) controls all original off-line points. Additionally, if no source rational line has two actual points at this d,k, the at most 36 possible line points can all be added for free.

## 2. Nontaxicab templates: at most twelve possible line scores per k

Let \(C_0=\sum_i\epsilon_i r_i^3\ne0\). Fix a rational direction \(v\) satisfying the three infinity conditions (A) from the previous note. All four \(v_i\) are nonzero: three nonzero entries contradict Fermat for exponent 3, two nonzero entries in the cubic condition must have equal absolute values, and then the linear directional condition would equate the corresponding \(r_i^2\). A single nonzero entry is impossible from the cubic alone.

Write \(Y_i=x_i+b/(3a)\) for the actual rational depressed coordinates, so \(P(x_i)=a(Y_i^3+\kappa Y_i)+\text{constant}\) with fixed \(\kappa\), and put
\[
 \tau_i=Y_i/v_i,\quad w_i=\epsilon_i v_i^3,\quad
 \rho_i=r_i/v_i,\quad {\cal B}(u,z)=\sum_i w_i u_i z_i.
\]
The vanishing coefficients of the scalar cubic along a line parallel to v are
\[
 {\cal B}(\mathbf1,\mathbf1)=0,\qquad
 {\cal B}(\tau,\mathbf1)=0,\qquad
 {\cal B}(\tau,\tau)=-\frac{\kappa}{3}\sum_i\epsilon_i v_i .
\]
Fixing the actual first moment k is exactly \({\cal B}(\tau,\rho^2)=l\), with \(\rho^2=(\rho_i^2)_i\) and \(l=\sum_i\epsilon_i r_i^2Y_i=G C_0+O_P(R^2(H+1))\ne0\) at the stated critical scale. In the common-pitch case the last error is \(O_P(R^2 D(H+1))\). The class of \(\rho^2\) belongs to the nondegenerate two-dimensional quadratic quotient
\[
 {\cal V}=\mathbf1^\perp/\langle\mathbf1\rangle
\]
because the true direction's linear infinity condition says \({\cal B}(\rho^2,\mathbf1)=0\). This class is nonzero. Indeed if all \(\rho_i^2\) were equal, all signed \(\rho_i\) would have at most two distinct values. The directional cubic and quadratic equations give the zeroth and first weighted moments \(\sum_i w_i=\sum_i w_i\rho_i=0\), so each of those groups has zero weight. Two groups would have to cancel in pairs giving \(r_i=r_j\), contrary to distinctness. One group implies \(v\) is proportional to r, hence \(C_0=0\), also contrary to hypothesis.

Modulo translation along v, \(\tau\) is a class in \({\cal V}\); each class corresponds to one affine line. Its fixed linear constraint \({\cal B}(\tau,\rho^2)=l\) is an affine line in this two-dimensional quotient. If \(\rho^2\) is nonisotropic there are at most two intersections with the specified norm level, since the orthogonal complement has nondegenerate norm. If \(\rho^2\) is isotropic then the orthogonal complement is its own span; writing \(\tau=\tau_0+s\rho^2\), the norm changes by the nonzero linear term \(2sl\), hence at most one intersection. Consequently for each k and each of at most six rational directions, there are at most two physical lines on which the cubic is constant, regardless of the actual scalar d. Each such physical line supplies only one d. As k ranges over \(O(1+R^2H)\) values in the entire template, at most \(O_R(1+H)\) true levels can contain any such line.

This exceptional set is genuinely needed. For \(P(x)=x^3\), \(r=(10,11,2,13)\) and \(v=(1,2,1,2)\), the line \(x_i=G r_i+s v_i\) has constant level \(126G^3\), first moment k=0, distinct centers, and many actual integer points in the critical windows.

## 3. Taxicab templates: a single possible k and at most \(M^\eta H\) true line scores

If \(C_0=0\), the only possible infinity direction is \(v\) proportional to r. To see this set \(\lambda_i=v_i/r_i\) and weights \(\omega_i=\epsilon_i r_i^3\). The infinity conditions and \(C_0=0\) are the first four weighted moments of the four \(\lambda_i\), from degree zero up to degree three. Group equal \(\lambda_i\) and apply Vandermonde. Every group's summed weight must vanish. No proper nonempty group vanishes: weights are singly nonzero, all positive multiplier magnitudes are different so no pair can cancel, and vanishing of a triple would force the remaining singleton to vanish. Thus all \(\lambda_i\) equal, even over \(\mathbb C\). For this direction the coefficient of the scalar's squared line parameter is a nonzero scalar multiple of \(l=\sum_i\epsilon_i r_i^2Y_i\), so a physical affine line can only occur for \(l=0\), at most one allowed k over the whole template.

Write \(y_i=Y_i/r_i-Y_4/r_4\); then \(y_4=0\). The affine line classes correspond to these y's with \(\sum\omega_i y_i=0\) and with binary quadratic norm
\[
 \sum_i\omega_i y_i^2=-\frac{\kappa}{3}\sum_i\epsilon_i r_i .
\]
On the two-dimensional quotient the form is nondegenerate (eliminate \(y_3\); its matrix determinant is \(-\omega_1\omega_2\omega_4/\omega_3\)). If the fixed norm on the right is nonzero, integral coordinates after clearing bounded, or subpower, denominators are counted by the uniform binary norm divisor estimate, at most \(M^\eta\). If it is zero, the quotient lies on at most two rational lines if there are nonzero rational points; choose a nonconstant y-coordinate on each. In the unit-pitch t-box its spacing is \(\gg_R1\) and effective span \(O_R(H)\), since the common G cancels. In the common-pitch case its spacing is \(\gg_R D\) and span \(O_R(D(H+1))\), with supplied residue-dependent translates. Thus only \(O_\eta(M^\eta(H+1))\) actual affine lines, and therefore candidate scalar levels, can occur. A \(y\) counted here need only have one actual point, which is stronger than required for the exceptional-level bound. The norm estimate or spacing justifies the claimed subpower multiplier dependence.

## 4. Square mean and comparison with the earlier line cut

For every d the original degree-six estimate is \(O(M^\eta H)\) in the critical case. Off the exceptional level set the at most finitely many line points can be added to the strict bound, so \(\sum_{d\ {\rm good}} c_d^2\le \sup_{d\ {\rm good}}c_d\cdot\prod_i|A_i|\ll M^\eta H^\gamma n^4\). Exceptional levels contribute \(O(M^\eta H^3)\). This proves (1), a strict saving for the complete four-role bank's square mean at \(H\asymp n\). All roles have distinct centres; no claim is made about the diagonal/cancelling scenarios if this is dropped.

The earlier `affine-line-cubic-fibre-cut.md` gives the target-scale **global pairs on the same line** and, for pure cubes, a subpower enumeration of physical rational lines at each true nonzero scalar level without any cluster assumption. Here the new facts are different: the nonline part of a given critical commensurate template pays a strict \(H^\gamma\), and across this template only \(O(M^\eta H)\) levels can have qualifying lines. Mixed pairs on different and noncollinear unmarked templates are still not supplied by the new count.

## Mixed absorption of many supplied actual templates

The strict square mean works for any subset of the records belonging to one template. For such a subset \(E\) with \(m=|E|\), replace \(n^4\) in (1) by m, since only the total mass on good levels was used. If \(\mathcal T\) is a supplied collection of K critical distinct-centre templates of comparable \(H\asymp n\), assign each marked actual four-record to one eligible template, so the assigned masses sum to at most \(O(n^4)\). No disjointness of root banks or score supports is required. Let \(c_{\mathrm{marked}}\) be their total true score profile. By Minkowski in \(\ell^2\) of scores and then Cauchy on the square roots of assigned masses,
\[
 \|c_{\mathrm{marked}}\|_2^2
 \ll M^\eta\left(K n^4 H^\gamma+K^2 H^3\right).
\]
Thus already \(K\le n^{1-\gamma}\) with subpower allowance is removable in arbitrary mixed same-score eight-root counts: Cauchy against the unrestricted remaining score profile gives \(\|c_{\mathrm{marked}}\|_2\,T_8^{1/2}\) and Young absorbs it at the fifth scale. Here the four signed slots have the same \(2+2\) signs as above (an appropriate ordering of the total balanced equality can always be fixed in advance). This does not infer a menu of such templates from a generic large eighth moment. A separate exact-\(d\) menu may be chosen adaptively per d if its good-level and exceptional-line budgets are controlled directly; one must not sum an independent exceptional-level estimate for a different arbitrary menu at every d.
