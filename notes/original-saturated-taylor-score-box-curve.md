# Saturated Taylor minors on genuinely supplied score boxes

**PROVED local curve/surface supply; unrestricted scalar eighth moment OPEN.** Assume the actual cubic score box of rank \(r\ge2\) in [the linear Taylor rank-drop note](original-taylor-score-box-rank-drop.md) and write \(K=\max_i |w_i|/\prod_{j\ne i}L_j\). Fix \(\eta>0\), take \(M\) sufficiently large in terms of \(r,f,\eta\), and take a true raw interval of length \(1\le R\le M\). If
\[
                       R^3 \le K M^{-\eta},
\]
then a nonzero polynomial of bounded degree \(O_r(1+\eta^{-1})\) on the original cubic-score hypersurface vanishes on all its actual rows in this interval. Projection to the **actual \(r\) score box coordinates** then lies on a nonzero bounded-degree polynomial (rank two: real algebraic curve and the existing \(W^{1/3}\) receiver). There is no condition on arithmetic common factors of the strides, on prime-power lift masks, or on which actual points occupy the root interval. This is a locally supplied algebraic object, not the globally supplied curve of the rank-two receiver.

## Exact quotient basis and Taylor shear

Write \(h=x-x_0\), and choose \(j=r\) maximizing \(K\), reordering if necessary. On the hypersurface \(S\), \(a_3 h^3\) is a linear combination of \(1,h,h^2,z_1,\ldots,z_r\) and \(a_3=\mathrm{lc}(f)\ne0\). The usual normal forms, with the \(h\)-exponent at most two, form a vector-space basis of the polynomial quotient by the defining equation: divide as a polynomial in \(h\) over the polynomial ring in \(z\), since the leading coefficient \(a_3\) is a nonzero constant. Give \(h,z_i\) weights \(1,3\) respectively, and take the basis
\[
 \mathcal B_D=\{h^a \prod z_i^{b_i}:0\le a\le2,\quad a+3|\boldsymbol b|\le D\}.
\]
The cubic division never increases weight. Let \(F_2(h)\) be the Taylor polynomial of \(f(x_0+h)\) through degree two. The substituted last coordinate
\[
 z'_r=z_r+\sum_{i<r} (w_i/w_r)z_i +(a-F_2(h))/w_r
\]
equals \(a_3h^3/w_r\) exactly on \(S\). The change from old monomials to expressions with \(z'_r\) is unitriangular **in the quotient**: order first by weight, then by exponent \(b_r\). The same-weight terms replacing \(z_r\) by another \(z_i\) have strictly lower \(b_r\) and leave the \(h\)-power unchanged. Any term using \(F_2(h)\) or the constant has strictly lower weight, still lower after division of \(h^3\). The coefficient of the original monomial is one. Thus every square evaluation determinant using all columns of \(\mathcal B_D\) is unchanged. No integrality of the sheared coordinates is claimed; the determinant in the *old* basis remains an integer.

## True cubic gain in the archimedean determinant

Let \(s=|\mathcal B_D|\), \(A_D=\sum_{\mathcal B_D}a\), and \(B_D=\sum_{\mathcal B_D}b_1=\cdots=\sum_{\mathcal B_D}b_r\). Here \(A_D\ll_r D^r\) and \(B_D\gg_r D^{r+1}\) for \(D\) sufficiently large; this follows by lattice counting in the fixed-dimensional simplex (or by restricting to a fixed proportion with \(b_1\gg D\)). For \(s\) original rows the sheared basis bounds the determinant by
\[
 |D_{\rm eval}|
  \le s!\, O_{r,D,f}(1)\, R^{A_D}
     \left(\frac{\prod_{i<r}L_i\, R^3}{|w_r|}\right)^{B_D}
  = O_{r,D,f}(1)\, R^{A_D}\left(\frac{R^3}{K}\right)^{B_D}.
\]
Choose \(D\) with \(\eta B_D>2 A_D\), then take \(M\) sufficiently large in terms of the fixed parameters. Then this is \(<1\), so the integer determinant is zero. When there are fewer than \(s\) rows the column dependence is automatic. A nonzero annihilator in the span of the normal forms is not a multiple of the hypersurface equation. In the rank-two case its resultant in \(h\) with \(f(x_0+h)-a-w_1z_1-w_2z_2\) is nonzero: the latter is irreducible in the whole polynomial ring (linear in \(z_2\) with nonzero constant coefficient there), primitive as a polynomial in \(h\), and the annihilator has \(h\)-degree at most two by construction. Gauss and the degree bound for resultants give the same conclusion for arbitrary fixed \(r\). All roots retain their true coordinate vectors. In particular no genus condition or unspecified "projected global curve" enters the proof.

## Critical-scale meaning, and an unresolved accumulation loss

Suppose \(|X|=m\), the actual roots are in a positive shell \(x\asymp M\asymp m^2\) with actual occupied span \(H\asymp M\), and the score volume is \(W\le m^{3-\delta}\). The true score span is \(\asymp_f M^3\), so \(K\gtrsim M^3/W\gtrsim m^{3+\delta}\), with no extra independent stride assertion. Choose \(\eta\) sufficiently smaller than \(\delta\); then intervals of length \(R=m^{1+\delta/4}\) satisfy the displayed criterion for large \(m\). With \(J\ll m^{1-\delta/4}\) intervals, all but a small fixed fraction of actual roots belong to intervals with \(\gg m^{\delta/4}\) roots (count the shortfall in the *same* actual partition). Their local projections lie on genuine bounded-degree curves in rank two. Summing the prior \(M^\varepsilon W^{1/3}\) per curve over a power-many windows **does not** prove the sharp occupancy bound. Chaining the lower-degree linear Taylor case uses a genuine Vandermonde for the overlaps, and is not automatic for these higher-degree curves.

There is a modest shared step-vector improvement for \(J\) different local rank-two curves. Cut each real projection curve into a degree-dependent number of monotone arcs and real lines, as in [the prior rank-two receiver](https://github.com/Su-long-ai/math/blob/176f45e231e5eaaaec9d3874d5d08d395ab533ce/notes/support-rank-two-cubic-curve-occupancy-and-shared-minor.md). On any line, orient actual points monotonically along a primitive direction. In each ordinary arc order successive actual points monotonically, regardless of their order in raw \(x\). A fixed nonzero step vector \((\Delta u,\Delta v)\) yields the same true nonzero score difference \(w_1\Delta u+w_2\Delta v\) on **all** arcs, after retaining an injective score tail and assigning one coordinate per root. Steps with zero score difference cannot connect distinct retained points, and each other step vector has only \(M^{o(1)}\) actual root pairs by divisors and the fixed-gap quadratic. Short steps of coordinate lengths \(\le X_1,X_2\) therefore cost \(M^{o(1)}(1+X_1)(1+X_2)\) in total. Long steps cost \(O_D(J(L_1/X_1+L_2/X_2))\) by total variation on each monotone piece. When \(X_i=J^{1/3}L_i/W^{1/3}\) are both at least one, this gives \(M^\varepsilon J^{2/3} W^{1/3}\) points after including the \(O_D(J)\) arc endpoints (if \(J>W\) the trivial count suffices). If one cutoff is less than one, do not infer the balanced bound; the displayed short/long-step accounting still applies at arbitrary cutoffs at least one. The step bound is a genuine gain over multiplying a full sharp count by \(J\), but still insufficient at the critical \(J\) above. Use it as a diagnostic, not a global solution.

**Next:** price the true irreducible local components simultaneously. The immediate obstacle is that the projection can switch components across short-window overlaps and many locally generated curves need not be one global curve. The fifth-scale ordinary interval embedded with mixed digits is a mandatory control; pure interpolation or additive-carry labels alone are not sufficient.
