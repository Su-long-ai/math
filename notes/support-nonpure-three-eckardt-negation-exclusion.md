# No generic opposite three-Eckardt name on a cubic level

Fix a smooth nonzero literal level \(V_{\kappa,t}\) of \(f=x^3+\kappa x\), with the four actual signs absorbed. Use the three genuine cone maps \(\gamma_j=\gamma_{1j}\) for \(j=2,3,4\) of the [finite Fano receiver](support-polar-gram-triple-trace-elliptic-projection.md#2-genuine-nonpure-cone-coordinates-and-the-finite-fano-map). The plane elliptic base \(r^3+s^3+\kappa(r+s)W^2=tW^3\) has infinity flex \((1:-1:0)\), and **negation exchanges \(r,s\)** (the chord through the flex has fixed \(r+s\) in affine coordinates, and the projective formula extends). Use these literal elliptic origins, not translated names.

**Geometric exclusion.** Let \(L\subset V_{\kappa,t}\) be an affine line not contained in the three planes \(U_j=X_1+X_j=0\) (here these are ambient hyperplanes). Suppose \(h:W\), \(h=\sum_iX_i\), is a nonconstant map on \(L\), equivalently the affine raw direction has nonzero sum. Unless all three cone intersections on \(L\) coincide, there is **no** affine \(L'\subset V_{\kappa,t}\) outside those same cone hyperplanes with
\[
                  \gamma_j(L')=-\gamma_j(L)\qquad(j=2,3,4).
\]
This includes genuine projective gates at infinity and exactly two coincident gates. If all three gates coincide, there are at most a bounded number of such lines at each fixed \(t\).

**Actual arithmetic consequence.** Every true integer row admitting an unordered Galois-stable pair of distinct lines through it whose three literal elliptic sums are all zero costs \(nM^{o(1)}\) per exact \(t\), for any fixed \(\kappa\); there is no rank assumption on \(E_{\kappa,t}(\mathbb Q)\). This concerns a zero projected trace, not an arbitrary stable pair with nonzero elliptic name. A subpower projected-name theorem for general positive-rank levels is not obtained.

## 1. Projective gating and the exact involution

Define the rational linear involution preserving \(h,W\) by
\[
 T(X_1,X_2,X_3,X_4,W)=(-h-X_1,h-X_2,h-X_3,h-X_4,W).
\]
On \(U_j=0\) it maps the cancelling pair to another cancelling pair and exchanges the other two coordinates, exactly implementing the elliptic negation at that gate. But the original cubic equation transforms by the nonzero *literal* defect
\[
   F_{\kappa,t}(TX)-F_{\kappa,t}(X)=-6U_2U_3U_4. \tag{1}
\]
Indeed \(h,W\) are unchanged, so only the homogeneous cubic terms matter. The difference vanishes identically on each of the three distinct hyperplanes \(U_j=0\), is cubic, and its value at \((1,0,0,0,0)\) is \(-6\). In particular \(T\) is not an automorphism of the cubic.

On \(L\) the map \(h:W\) is a projective linear isomorphism; no point on it has \(h=W=0\). At any gate its parameter is read by the elliptic point as \((r+s:W)\), preserved by negation, even at \(W=0\). A candidate \(L'\) with negated labels also has nonconstant \(h:W\) if there are at least two different gate parameters, because its corresponding gate pairs have these same parameters. Synchronize the linear embeddings of the two projective lines via the common homogeneous coordinates \(h,W\). Then the raw linear forms of \(L,L'\) at each gate can be compared with the same projective scale, since \((h,W)\ne(0,0)\). In particular this argument does not infer an affine ordering, or require root-injection at infinity.

If the three gate parameters are distinct, for each \(i>1\) the identity \(X'_i+X_i=h\) holds at the two gates whose cancelled pair does not include \(i\), because negation there exchanges precisely the two untouched coordinates. It holds identically as an equality of homogeneous linear forms on the common parameter line. The total sums then give \(X'_1=-h-X_1\) identically. Thus \(L'=T(L)\), contrary to (1) since \(L\) is in none of the three hyperplanes.

Suppose exactly two gates coincide, say \(U_2=U_3=0\), at \(R=(a,-a,-a,b,W)\). Their negated candidates fix the third-line point uniquely, equal to \(T(R)\): the first, second, third, fourth raw values there are \((-b,b,b,-a)\). At the other distinct gate, the two untouched coordinates and the sum of the cancelled pair are determined by the negated label; the only undetermined displacement relative to \(T(L)\) is along \(e_1-e_4\). Thus on the entire parameter line \(X'=TX+c(e_1-e_4)\), where the linear form \(c\) vanishes at \(R\). Since \(U_2,U_3\) are nonzero linear forms with the same zero, write \(U_3=\lambda U_2,\ c=\alpha U_2,\ \lambda\ne0\). Put \(D'=(TX)_1-(TX)_4\). Changing the difference of a pair with sum \(-U_4\) from \(D'\) to \(D'+2c\) changes its cubic sum by \(-3U_4 c(D'+c)\); its linear sum is unchanged. Thus
\[
       F_{\kappa,t}(X')=-3U_4\,[2U_2U_3+c(D'+c)].
\]
Vanishing identically would imply either \(2\lambda=0\) if \(\alpha=0\), or \(D'\) proportional to \(U_2\) otherwise. Neither is possible: \(D'(R)=-h(R)\ne0\), for at a finite \(R\) the alternative \(b=a\) gives score zero, and at an infinite \(R\) the pair \((h,W)\) is nonzero by the projective parameter condition.

If all three gates coincide, the point is \((a,-a,-a,-a,1)\): at infinity the cubic condition otherwise gives \(-2a^3=0\). Thus \(t=-2f(a)\), at most three possible geometric centers with \(a\ne0\) and \(f'(a)\ne0\) since the level is smooth. At each point the tangent normal has four equal nonzero raw coordinates, and the polar on the sum-zero tangent space has rank 3 (the inverse diagonal norm on the all-ones vector is \(-2/a\ne0\)). The conic and cubic of directions have no common component, as that would yield a plane in the smooth cubic. There are at most six lines through each center.

## 2. Actual rows and the trace-zero application

If one of the pair lines is contained in a tested cone hyperplane, its common true row already has a cancelling raw pair. This costs \(nM^{o(1)}\) by the binary divisor factorization at \(t\ne0\). Cone containment in a rational hyperplane is a Galois-invariant condition; in the remaining case both lines are outside the three cones. If one line has nonconstant \(h:W\) and its three gates do not coincide, the preceding exclusion applies to its zero-name companion regardless of which line is rational. The bounded exceptional lines of §1 cost \(O(n)\).

Finally, for the case of constant total raw direction, one may use the [known constant-defect affine-line cut](affine-line-cubic-fibre-cut.md); here its one-side physical count is transparent and even permits conjugate directions. The signed slope vector has zero sum and zero sum of cubes, so the four-cube identity on the sum-zero hyperplane gives a paired cancellation, after reordering of the four signed coordinates. If there are two nonzero opposite-slope pairs, the \(s^2,s\) coefficients along the line give
\[
      a^2 S+b^2 T_0=0,\qquad aS D+b T_0 E_0=0
\]
in pair sums \(S,T_0\) and pair differences \(D,E_0\). These sums are actual integers at the true row. Unless both zero (which would give \(t=0\)), shifting the affine parameter sets \(D=E_0=0\), and
\[
                 4t=(S+T_0)(S^2-ST_0+T_0^2+4\kappa).
\]
Hence there are divisor-many \(S,T_0\) (after fixed coefficient clearing), and at most two geometric slope ratios from the first equation. If only one opposite-slope pair moves, its own pair sum is zero and the stationary binary pair has nonzero exact score \(t\), giving divisor-many possibilities. Every resulting line costs \(\le n\) rows by a varying coordinate. This last payment depends on actual integer roots and does not apply to an arbitrary virtual rational row or line without a true point.

This proves the stated zero-trace-pair result without invoking rank zero or a signed-to-positive transfer. On a rank-zero, torsion-free elliptic level zero is automatic for the rational name; at other levels this note uses zero as a genuine exact restriction. A separate consequence over a function field, whenever the elliptic group over the *base* is trivial, is that a quadratic-conjugate line family must either have constant total direction, be cone-contained, or lie in the special three-gate coincidence family: its three traces to the base are automatically zero. No such triviality is asserted on arbitrary quadratic base changes or at most integer specializations.

[Regression](../experiments/support_nonpure_three_eckardt_negation_exclusion.js) checks the cubic defect for all raw samples, the exact projective gate swap, and genuine finite-gate nonpure lines including a two-gate coincidence. The test passes 14,641 cubic-defect identities, six exact gate swaps and 189 two-gate correction identities. It tests the formulas and obstruction, not the availability of zero elliptic trace in the original scalar excess.
