# Secant coefficients and length directions in same-view cubic comparisons

Let \(A\subseteq[1,M]\cap\mathbb Z\), \(n=|A|\), and let \(\mathcal S\) be any subfamily of four-distinct ordered blocks \((x,y,c,d)\in A^4\) with level \(x^3-y^3+c^3-d^3\). Write \(r_t\) for its level fibres and \(E=\sum_t r_t^2\). A **same-view comparison** is two blocks of the same level sharing \(y\), with all seven actual roots distinct. Interchanging the signs and roles gives the symmetric statement for a shared \(x\).

For a comparison with row coordinates \(x_1,x_2\), label \(c_1,d_1,c_2,d_2\) respectively, there are exactly three active chords in the equality
\[
(x_1^3-x_2^3)+(c_1^3-c_2^3)-(d_1^3-d_2^3)=0.
\]
Orient the three chords from the second block to the first, with signs \(+,+,-\). The normalized secant coefficients are
\[
\beta=\sum_i \epsilon_i X_i (Y_i-X_i)^2,\qquad
\gamma=\sum_i\epsilon_i (Y_i-X_i)^3.
\]
The shared \(y\) contributes zero. Note that the lengths in this note compare labels **across two rows in the same column**. They are not the individual within-cell companion lengths \(c_i-d_i\).

## 1. One full anchor pair and an arbitrary secant-coefficient curve

Fix \(x_1\ne x_2\). Uniformly for any nonzero real polynomial \(F(\beta,\gamma)\) of degree at most a fixed \(D\), the number of possible four companion endpoints satisfying the same-view cubic equality and \(F=0\) is
\[
O_{D,\eta}(M^\eta n).
\tag{1}
\]
Here \(y\) is not needed to impose the cubic equality and may be given as a separate anchor selecting \(F\). The true common score is not an input for the proof.

Proof: let \(U=x_1^3-x_2^3\ne0\), and translate the secant coefficients to remove the known first chord. Call the two translated coordinates \(b,c\). The last two signed chords have score \(-U\). The conic
\[
Q(b,c)=3b^2+3bc+c^2+Uc=0
\]
forces their rank-one determinant to vanish, since if their first coefficient is \(a\), then \(3a+3b+c=-U\) and \(Q=-3(ac-b^2)\). Indeed each chord contributes a scalar multiple of a rank-one matrix \((X,Y-X)^{\mathsf T}(X,Y-X)\). The actual two nonzero-length companion chords are then proportional, and since all roots are positive they can be written \((ku,kv),(lu,lv)\) with \(\gcd(u,v)=1\), \(k,l>0\). Their score gives
\[
(v^3-u^3)(\epsilon k^3+\epsilon' l^3)=-U.
\]
The two factors are nonzero. Enumerate their divisor-many values; each signed two-cube sum or difference then has divisor-size multiplicity. This case costs \(O_\eta(M^\eta)\).

Replace a general real cut by a larger integer cut of polynomial height, by taking a short nonzero vector in the kernel of evaluation on the attained integer coefficient points (the bounded-degree monomial evaluation matrix has integer entries of polynomial height). Discard all factors \(Q\) after counting the preceding case. The remaining polynomial is nonzero on the irreducible conic \(Q=0\); irreducibility follows from its nonzero projective determinant at \(U\ne0\).

Expose the base \(X\) of one companion chord, with second root \(Y\) still unknown. The other signed chord has unknown base \(Z\) and signed nonzero length \(d\). The two necessary congruences modulo \(|d|\) are
\[
U+\epsilon(Y^3-X^3)\equiv0,\qquad
F\bigl(\epsilon X(Y-X)^2,\epsilon (Y-X)^3\bigr)\equiv0 ,
\]
where \(F\) denotes its translated version after removing the \(Q\)-factors. Their resultant in \(Y\) is a nonzero polynomial in \(X\) of bounded degree. Indeed the score curve \(U+\epsilon(Y^3-X^3)=0\) is absolutely irreducible (as a monic cubic in \(Y\), \(X^3-\epsilon U\) is not a cube of a rational function because its roots are simple); its coefficient image is dense in \(Q\). The density follows since it lies in \(Q\), and \(c=\epsilon(Y-X)^3\) is nonconstant: a fixed nonzero length \(Y-X\) always permits a complex quadratic lift of the score. Thus these two polynomials have no common curve component. For \(O_D(1)\) exceptional \(X\) with zero evaluated resultant, choose actual \(Y\in A\) and finish by the nonzero binary divisor bound. In every other case enumerate divisor-many signed \(d\)'s using the nonzero integer resultant.

For fixed \(X,d\), the full score equation in \(Y,Z\) is absolutely irreducible: as a quadratic in \(Z\) its completed-square discriminant has odd degree in \(Y\). Unless the full cut contains it, Bézout yields \(O_D(1)\) solutions. To bound containing lengths, specialize \(Y=X\): then the score of the last chord is exactly \(-U\). The resultant in \(Z\) of its one-chord score and cut is a nonzero polynomial in \(d\), independently of \(X\). This is the same irreducible one-chord curve just used, in coordinates \((d,Z)\), whose image is dense in \(Q\). Thus only \(O_D(1)\) signed lengths can make that specialization have a common root, as must happen in the containment case. For each exceptional length fix \(Z\in A\), then complete the other chord by its prescribed nonzero binary score, at cost \(O_\eta(M^\eta n)\) over all such lengths. Summing all branches proves (1). The argument is the one-full-anchor version of [the general secant coefficient cut](algebraic-secant-coefficient-cuts.md#4-arbitrary-four-root-adaptive-curves-for-pure-cubes).

## 2. Quantitative heavy-level transfer

Let \(J\ge1\). For each exposed triple \((x_1,x_2,y)\), independently prescribe a list of at most \(J\) nonzero curves of bounded degree for \((\beta,\gamma)\), before observing either companion pair or their actual common score. By (1) the total number of comparisons captured by those lists is
\[
O_{D,\eta}(M^\eta J n^4).
\tag{2}
\]

On the other hand, the comparison count is \(\gg_\eta M^{-\eta}E/n-O(n^4)\). For each true level color the four roles disjointly, keeping a constant fraction of its \(r_t\) blocks. Each fixed \((x,y)\) has divisor-many lifts because its complementary chord has nonzero score. Keep one label pair. At a vertex, fixing either one of the two label roots leaves a difference of two cubes, or sum of two positive cubes, with divisor-many solutions in the remaining label and outer root. The zero difference is impossible in disjoint colors. Greedy edge thinning gives a proper label of each type at each vertex while retaining \(e_t\gg_\eta M^{-\eta}r_t\) edges. Two different rows incident at the same column \(y\) now give genuine seven-distinct comparisons. Their number is
\[
\sum_y \deg_t(y)(\deg_t(y)-1)\ \ge\ \frac{e_t^2}{n}-e_t .
\]
Sum over all true levels, use \(\sum_t e_t\le n^4\), and shrink the internal divisor loss to obtain the claim. In particular if \(N_{\rm out}\) is the number of genuine same-view comparisons outside the selected lists, then
\[
E\ll_{D,\eta}M^\eta\bigl(J n^5+nN_{\rm out}\bigr).
\tag{3}
\]
Thus a putative \(E\ge n^{6-\delta}\) at critical density cannot be covered by \(n^{1-\delta-o(1)}\) curves per exposed triple without a substantial residual. This is a bound across levels. It does not exclude a different curve list chosen with the true score already known.

## 3. Stronger necessary spread in cross-row ordinary-length ratios

Set \(h=c_1-c_2,\ k=d_1-d_2\), and \(S_c=c_1+c_2,\ S_d=d_1+d_2\). All lengths are nonzero. With \(W=x_2^3-x_1^3=-U\), the exact comparison gives
\[
3(hS_c^2-kS_d^2)=4W-h^3+k^3 .
\tag{4}
\]
For a prescribed signed nonzero ratio \(h/k\), write \(h=g r,\ k=g s\), where \(r,s\) are coprime signed integers and \(g>0\), allowing both orientations. Each companion signed score is divisible by its length, so \(g\mid W\), giving divisor-many possible lengths at that ratio. If the right side in (4) is nonzero, the [uniform quadratic norm bound](pair-sum-norm-bands.md#why-the-norm-estimate-is-uniform) gives \(O_\eta(M^\eta)\) centers \((S_c,S_d)\) and hence companion quadruples. Coefficients, bounds and right sides have polynomial height, and the binary form is nondegenerate since \(hk\ne0\); reorder and rescale to see its split, indefinite and definite cases all fall under that norm estimate.

The entire resonance \(h^3-k^3=4W\), with no specified ratio, has divisor-many \((h,k)\) for fixed \(x_1,x_2\). For fixed \(h,k\), one literal label endpoint of the \(c\) chord in \(A\) fixes its center, and the homogeneous equation \(hS_c^2=kS_d^2\) fixes at most one positive \(S_d\), or none. Thus all resonant comparisons cost \(O_\eta(M^\eta n^4)\) over the exposed triples.

It follows that for \(J\) arbitrary allowed ratios selected after \((x_1,x_2,y)\), the total captured comparisons are
\[
O_\eta\bigl(M^\eta (n^4+J n^3)\bigr).
\tag{5}
\]
Consequently one may strengthen (3) to
\[
E\ll_\eta M^\eta\bigl(n^5+J n^4+nN_{\rm out}\bigr)
\]
for a ratio-list cut. Near \(E=n^{6-\delta}\) this forces cross-row ratios to spread on the \(n^{2-\delta-o(1)}\) scale per fixed outer triple in the weighted-cover sense; there are only \(O_\eta(M^\eta n^2)\) actual companion quadruples at any such triple, regardless of level. A ratio list can depend on the outer information, but an extra hypothesis forcing such a list has not been found.

For an exact \(K_{3,3}\), fix all six outer roots rather than just the selected comparison's triple. A prescribed list of \(J\) allowed cross-row ratios on any one specified same-column row comparison costs
\[
O_\eta\bigl(M^\eta(n^7+J n^6)\bigr)
\]
grids. Indeed a nonresonant solution to (4) determines its true level from the known shared column and one companion pair, then all remaining seven cells are divisor-lifted. The resonance costs at most \(O_\eta(M^\eta n)\) choices for the comparison and level per fixed outer sextuple. This is a conditional grid saving for a different direction selector than the [within-cell length ratio](high-density-disjoint-cubic-grids.md#a-cut-for-prescribed-companion-length-ratios).

The known actual level does fix each individual companion score, but not its cross-row length ratio before the companion lifts. Eliminating the level from those scores gives exactly (4); it does not impose a small candidate ratio list or a known secant curve. Neither (3) nor (5) alone controls the generic fixed-level grid.

## 4. Fixed-score slicing cannot supply a polynomial in the nine same-column slopes

This statement concerns exactly the putative mechanism of eliminating a common level to force one low-degree relation in the cross-row directions. Fix a true complex score \(t\) and distinct outer roots whose cube values are distinct. In a given column the three signed cell levels \(V_i=t-x_i^3+y^3\) are then distinct; assume they are all nonzero. The three labels vary independently on \(c_i^3-d_i^3=V_i\). The inverse cross-row slopes
\[
\sigma_{ij}=(d_i-d_j)/(c_i-c_j),\qquad 1\le i<j\le3,
\]
are jointly Zariski-dense in \(\mathbb C^3\) on this label variety.

Choose distinct nonzero \(w_i\) with \(w_i^3=V_i\), and near \(d_i=0\) use the analytic branch \(c_i(d_i)\) near \(w_i\), with derivative \(c_i'=d_i^2/c_i^2\). At \((d_1,d_2,d_3)=(e,0,0)\) for small nonzero \(e\), multiply the Jacobian rows for \((12),(13),(23)\) by the respective nonzero denominators \(c_1-w_2,c_1-w_3,w_2-w_3\). The matrix becomes
\[
\begin{pmatrix}
1-e c_1'/(c_1-w_2)&-1&0\\
1-e c_1'/(c_1-w_3)&0&-1\\
0&1&-1
\end{pmatrix}.
\]
Its determinant is \(e c_1'((c_1-w_3)^{-1}-(c_1-w_2)^{-1})\ne0\). Nearby labels can all be distinct, with neither chord length zero, and the inverse function theorem gives an open slope image. The same argument works independently in all three columns, so the complete nine-vector of these directions has Zariski-dense image in \(\mathbb C^9\), even at this fixed score and with all six outer roots fixed. Reciprocation gives the same conclusion for \(h/k\) wherever it is defined. Thus no nonzero polynomial in those nine slopes can be imposed by the exact fixed-score grid identities alone. This does not address restrictions across both kinds of row/column directions, or arithmetic selectors using actual integer roots in \(A\).
