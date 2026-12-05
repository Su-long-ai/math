# Full-level root-displacement energy by projected translate surfaces and a true two-roster cube

**Status:** proved an improved receiver at arbitrary actual \(t,t'\), with old positive pair masks and exact raw four-root shifts, using [Jing–Wu, Theorem 1.1](https://arxiv.org/pdf/2608.14467) as a stated preprint theorem. It is not an unrestricted scalar eighth theorem: the old scalar source has not been proved to generate the needed full-raw displacement collision. This extends [the exact fixed ordinary-defect receiver](support-fixed-ordinary-defect-raw-surface-energy.md), without restricting the ordinary defects.

Fix \(f(X)=X^3+\kappa X\), a common strict positive integer root tail \(A\subset[1,M]\), \(n=|A|\). In signed coordinates \(X=(a,v,-b,-u)\), a true row at \(t\ne0\) is on \(S_t:\sum_i f(X_i)=t\). The sign transform does not change vector coincidences. Let \(B,C\) be subsets of the actual distinct-root rosters at levels \(t,t'\), with all original \((p,t)\) and \((p,t')\) masks left in place. Let \(m\) be any line-occupancy cap for each roster, \(m\ge1\); indeed the smaller of the two caps suffices in the mixed formula. Uniformly \(m\le n\). It can be smaller after a real line deletion, but a fixed-defect line deletion alone is not sufficient.

For actual pre-mode weights \(c(x,y)\ge0\) on original compared pairs, suppose \(c(x,y)\le a(x)b(y)\) for nonnegative envelopes on the two rosters. Set \(A_0=\sum a,\ B_0=\sum b,\ W=\sum_{x,y}c(x,y)\), \(\beta=\max_{x,y}c(x,y)\), and \(r(\sigma)=\sum_x c(x,x+\sigma)\). Exclude \(\sigma=0\) on live identical-level comparisons, as does the actual eight-root-private mask. With \(L=M^{o(1)}\),
\[
     E_{\mathrm{raw}}(c):=\sum_\sigma r(\sigma)^2
         \ll L m^{1/3}\beta^{2/3}(W A_0B_0)^{2/3}.
\tag{1}
\]
No complete Cartesian lower is imposed on the old mask. In particular an unweighted \(b_0\)-row single level has full physical vector energy
\[
                    E_2^{\rm vec}(B)\ll L m^{1/3}b_0^{8/3}.
\tag{2}
\]
The diagonal omitted from (1) can be included in (2): the argument with \(c=1_B\otimes1_B\) handles it separately, or its direct contribution to \(E_2^{\rm vec}\) is \(b_0^2\). Equation (2) gives a fixed gap from cubic raw vector energy as soon as \(b_0\gg n^{1+\delta}\); it is stronger than converting the previous full-layer difference-set expansion through BSG.

## 1. Geometry of each truly translated pair of levels

The leading homogeneous diagonal cubic in four variables is smooth projectively, hence irreducible over the complex numbers. Consequently each affine \(S_t\) is absolutely irreducible. The polynomials for \(S_t\) and \(S_{t'}-\sigma\) cannot be proportional unless \(t=t'\) and \(\sigma=0\): their cubic leading parts match exactly; comparing quadratic coefficients after a nonzero translation shows a nonzero term \(3\sigma_i X_i^2\). If the translation is zero but the levels differ the constant terms differ. Thus except for the indicated identical case, their affine intersection has dimension at most two, total degree at most nine, and only boundedly many geometric components.

No nonzero \(S_t\) contains an affine plane, even over the complex numbers. On a candidate plane the four coordinates have rank-two affine-linear parametrizations. Cubes of at most four distinct projective slopes in two variables are linearly independent (the binary Vandermonde after avoiding the infinite slope). The top degree cancellation requires each slope group to contain at least two nonzero members. Rank two and four total slots imply exactly two slope groups of two slots, no zero directions. Within each group the leading cancellation and the quadratic cancellation force the **full affine** forms to be proportional, with their cubic parts cancelling identically. For the remaining \(\kappa\)-weighted linear parts to sum to a constant, their coefficients on the two independent slopes must both vanish; proportional intercepts then make the constant zero as well. This contradicts \(t\ne0\). This is the original no-plane fact from [fixed-level ordinary vector dispersion](fixed-level-ordinary-vector-dispersion.md), recalled here to distinguish it from absence of lines (false).

Let \(Q\) be a geometric 2-dimensional component of this intersection carrying some finite part \(D\) of the actual translated roster. If \(Q\) is not invariant under complex conjugation, its real points lie in \(Q\cap\overline Q\), of dimension at most one, so use the curve branch below. Otherwise choose a generic **real linear** map \(\pi:\mathbb R^4\to\mathbb R^3\). Its projective center at infinity can avoid the bounded-degree projective closure of \(Q\): the intersection with the infinity hyperplane has dimension at most one since the original component is affine. The projective projection is finite there (a positive-dimensional fiber would contain the whole line through the excluded center), and its image closure is a conjugation-invariant geometrically irreducible surface of bounded degree. This projected surface is **not a plane**: the affine span of \(Q\) cannot have dimension two by the no-plane fact; if it is three, choose the projection injectively on its parallel 3-space; if it is four, a putative projected plane would put \(Q\) in its 3-dimensional affine preimage. Its defining real polynomial is therefore irreducible of degree at least two, the precise Jing–Wu hypothesis.

Besides these finitely many algebraic exclusions, further avoid every real kernel line inside the difference span of any actual noncollinear triple of \(D\), and every nonzero difference of distinct points of \(D\). This is a finite union of proper linear conditions on the projection direction; it need not be independent of \(D\) because the theorem is degree-uniform in the real coefficients. There are then no new collinear triples and no identifications of actual vertices. Any projected affine line carrying at least three points comes from a collinear subset of \(D\): once two actual preimages are fixed, every third is collinear with those two. Thus the line cap after projection is at most \(\max(2,m)\). The linear projection preserves all exact vector parallelograms (it can also be chosen to preserve their inequality by avoiding finitely many extra kernels, but an upper only needs preservation of equality). Jing–Wu gives \(E(D)\ll_\epsilon M^\epsilon m|D|^2\).

For a lower-dimensional component use it separately: on a nonlinear irreducible curve \(D\), a nonzero translation cannot stabilize the curve (else a full line of each point lies in the curve), and two distinct bounded-degree curves have bounded intersection. Thus \(E(D)\ll|D|^2\); a line has \(E(D)\le m|D|^2\), and points are immediate. Complex non-real components were already reduced to curves or points by conjugation. Finite component splitting changes the bound by a bounded factor, by covering with disjoint actual point subsets and Minkowski for their Fourier norms. The same argument with rank-dyadic magnitude decomposition as in the fixed-defect note yields, for arbitrary weights \(\xi\) on one actual translate intersection,
\[
                      E(\xi)\ll Lm\,\|\xi\|_{\ell^2}^4 .
\tag{3}
\]
Rank splitting costs a subpower only, independent of the weight ratio; within each block the signed fourth moment is majorized by the nonnegative block maximum.

## 2. The true two-roster trilinear identity and its lower

Define
\[
   g(\sigma,u)
    =\sum_x c(x,x+\sigma)c(x+u,x+\sigma+u),\qquad
   C_3(c)=\sum_{\sigma,u} g(\sigma,u)^2.
\]
The four and eight arguments are the original actual raw vector variables, and the same static pair mask enters both appearances of \(c\). There is no prime averaging, choice of a scalar correction phase, or quotient of the raw roots. The first marginal is exact,
\[
                \sum_u g(\sigma,u)=r(\sigma)^2;
\]
the other is bounded by the respective original envelope autocorrelations,
\[
                \sum_\sigma g(\sigma,u)\le r_a(u)r_b(u).
\]
The second inequality is just \(c\le a b\) in all four coefficients; after \(y=x+\sigma\), the product sums factor into the true \(a\) and \(b\) correlations. It need not be equality for an actual mask.

Now \(\sum_\sigma r(\sigma)=W\), and
\(\sum_u \sqrt{r_a(u)r_b(u)}\le A_0B_0\) by Cauchy. Delete shifts with \(r(\sigma)<E_{\rm raw}/(4W)\), and delete \(u\)'s with \(\sqrt{r_a(u)r_b(u)}<E_{\rm raw}/(4A_0B_0)\). These deletions lose at most a quarter of the total \(g\)-mass each, and the two surviving sets have size respectively at most \(4W^2/E_{\rm raw}\), \(4(A_0B_0)^2/E_{\rm raw}\). Cauchy on their actual product gives
\[
 C_3(c)\ge
     \frac{E_{\rm raw}(c)^4}{64 W^2(A_0B_0)^2}.
\tag{4}
\]
This is the elementary mixed/masked version at the level of actual shifts of [Shkredov's nonnormalised Gowers bound, Proposition 35 and Lemma 37](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v21i3p44/pdf). The direct proof here verifies the real weights and the exact projection order needed for this application. A phase-centred or arbitrary signed mask would not have these positive lower marginals; its upper can instead majorize the magnitudes.

For the upper, fix the actual \(\sigma\) and take \(\xi_\sigma(x)=c(x,x+\sigma)\) on \(S_t\cap(S_{t'}-\sigma)\). Then \(\sum_u g(\sigma,u)^2=E(\xi_\sigma)\), and (3) gives
\[
 C_3(c)\ll Lm\sum_\sigma
                 \left(\sum_x c(x,x+\sigma)^2\right)^2
           \le Lm\beta^2 E_{\rm raw}(c).
\tag{5}
\]
Combining gives (1). For full unmasked product weights one can also retain \(\sigma=0\) on the same level: \(\xi_0=ab\), and \(r_{ab}(u)\le\beta_a\beta_b\,r_{a,b}(u)\) termwise by dropping \(b(x)a(x+u)\) to its maximum. This handles that one diagonal as an extra \((\beta_a\beta_b)^2 E(a,b)\). With an arbitrary same-level mask we only use the actual all-private zero-shift exclusion, or else add its true contribution separately. For unweighted (2), applying (1) to the all-unequal pairs inside a single roster and adding back the exact zero displacement gives the same result; edges sharing some roots may be retained so long as the full shift is nonzero.

## 3. Full-level rich real lines: pure and nonpure statements differ

For pure cubes, the existing [whole rational affine-line classification, §4](affine-line-cubic-fibre-cut.md#4-pointwise-meta-n-for-the-entire-pure-cube-line-stratum-at-nonzero-level) pays the complete rational-line part at \(\ll Ln\) per nonzero \(t\). Then the residual real line occupancy is \(O(1)\): any real **contained** line with two integer points is rational and was removed, and any *noncontained* line meets the cubic at at most three points. Here \(m=O(1)\) in (2) follows from that **whole-level pure-cube** classification, not from the fixed-defect line argument.

For general fixed \(\kappa\), one can always take \(m=n\). It is false that merely deleting fixed-\(d\) lines makes \(m=O(1)\). An explicit positive whole-level line for \(\kappa=10374\) is
\[
    (x,w;y,z)=(s+144,\ 12s-1;\ 9s,\ 10s),
    \qquad t=4469465,\quad d=143-6s .
\]
The cubic and quadratic line coefficients vanish by direct identities and the linear coefficient is canceled by this fixed \(\kappa\). For \(s\ge100\) the actual four roots are distinct on the positive tail; \(d\) changes, so each fixed-defect line argument sees at most one point of this family.

A genuine rich-line trim is available over **all** exact \(t\)'s for general fixed \(\kappa\). Work in signed coordinates \(X\) on the strict tail and let \(N_\ell\) count actual rows on a line \(\ell\) in a nonzero true level. A full direction vector \(v\) between two such actual points has four nonzero entries. Three nonzero terms would contradict Fermat exponent three, one is impossible, and two would force equal absolute slopes and then two opposite signed root values by the quadratic coefficient, contrary to the true chart. Choose two same-sign direction entries in the four signed coordinates, and project the two actual points to these slots. Their values fix two entries \(v_i,v_j\) of the full raw displacement; their cube sum is nonzero. The other signed entries \(r,s\) satisfy \(r^3+s^3=-v_i^3-v_j^3\), yielding divisor-many actual candidates. The two remaining base roots \(X_k,X_l\) then satisfy \(r^2 X_k+s^2 X_l=\text{known}\) and \(r X_k^2+s X_l^2=\text{known}\), the latter including the fixed \(\kappa\sum_i v_i\). Its resultant leading coefficient after linear elimination is \(r(r^3+s^3)/s^3\ne0\). Thus each ordered pair on the genuine projected line has at most \(L\) true full directed pairs above it, uniformly across all levels and actual lines. The second full point fixes the line once it is recovered. This is the two-point lift from [the existing real line square mean](rational-affine-cubic-line-square-mean.md), and the key nonzero coefficient does not depend on \(\kappa\).

For a threshold \(m_0\ge2\), each true rich line projects to a line with at least \(m_0\) points in a real \(n\times n\) signed grid (both its chosen slopes are nonzero). The [Szemerédi–Trotter theorem](https://trotter.math.gatech.edu/papers/38.pdf) and dyadic counting of projected line pairs give \(O(n^4/m_0+n^3)\) such ordered pairs (a projected line can have at most \(n\) grid points). Lifting them gives
\[
 \sum_{\ell:N_\ell\ge m_0}N_\ell(N_\ell-1)\ll L n^4/m_0 .
\]
Therefore the set of all actual rows on these lines has size \(\ll Ln^4/m_0^2\) across all nonzero exact \(t\)'s. In an original positive hard roster dyad of width \(U\) the raw compared pair loss from deleting these rows is \(\ll L U n^4/m_0^2\); attaching old marks on nonzero genuine score differences adds only the existing divisor factor, not a new free prime. If its genuine positive stock is \(n^{5+\delta-o(1)}\), one may safely choose \(m_0\) of order \(\max(2,n^\eta\sqrt{U/n^{1+\delta}})\) with fixed small exponent slack and retain the stock up to subpowers. This equips all remaining such layers with full real line cap \(m\le m_0\) for (1) and (2), even with varying ordinary defect. It does not claim the untrimmed generic \(m=O(1)\).

The exact [weighted/raw-shift regression](../experiments/support-full-level-weighted-raw-cube.js) uses two actual old marked subrosters with a non-product static pair cut and original root differences, verifies the two marginals, exact inequality (4) and the 70 true varying-defect integer points. These finite checks complement the generic projection proof; they are not a manufactured scalar-to-raw source.
