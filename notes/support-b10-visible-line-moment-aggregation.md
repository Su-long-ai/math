# Global non-pure visible-line fourth count with exact three-plus-five top recovery

This improves the aggregate in the [three-companion non-pure same-line cut](support-b10-nonpure-three-companion-interpolation.md), without giving up its **same actual** lower line pair, scalar changes, or original positive \(U\)-budget. It pays the many-line term at arbitrary fixed-power companion degree; the remaining term is concentrated on unusually line-rich **sparse ternary levels**.

## 1. Sum the four visible choices before exposing the line

Fix the sign \(\varepsilon\) of the true shared hub and write
\[
 \mathcal S_C=\{(x,y,z)\in A^3:f(x)-f(y)-\varepsilon f(z)=C\},\qquad S_C=|\mathcal S_C|.
\]
The projected point \((x,y)\) has at most three actual \(z\) lifts (degree three). This uses the actual integer coordinates only. At fixed \(C\) and an actual visible line \(\ell\), let \(K_{\ell,C}\) count actual rows above that line. Count admissible lines with primitive height \(P_{\rm vis}\ge P_0\) and neither constant-coordinate nor constant-internal-gap exception; those exceptions have their previous true one-slot or constant-gap cuts. By the [verified line lopsided bound](support-b10-nonpure-three-companion-interpolation.md#3-a-third-genuine-companion-gives-all-coefficients-for-every-fixed-cubic),
\[
                 K_{\ell,C}\le K_0=M^{o(1)}(1+M/P_0)^{1/3}.
\]
In a fixed dyadic \(K\) range, the number of genuine such lines with \(K_{\ell,C}\asymp K\) is at most
\[
                 O(S_C^2/K^3+S_C/K).
\]
This is the [Szemerédi–Trotter rich-line bound](https://trotter.math.gatech.edu/papers/38.pdf) on the set of literal projected points at that particular \(C\), with the bounded projection multiplicity absorbed in constants. We use \(K\) of fixed-power size, so lines determined only by a bounded number of distinct points are irrelevant. Thus the number of ordered quadruples of actual visible rows on these lines is at most \(O(S_C^2 K+S_C K^3)\). Quadruples with all required privacy and distinct visible scores are a subset. No new artificial lift is selected during this count.

From any such visible quadruple, use the same original three distinct nonzero score changes, the divisor-sized hidden shifts, full coefficient interpolation and the nonzero starting quadratic of the cited non-pure note. It attaches all four actual hidden rows at \(M^{o(1)}\) cost without assuming the top or hub. Every relevant original path must have at least \(R\) actual qualified distinct partners on both same lines, so it has \(\gg R^3\) tuples to forget (bounded slot fibres delete only \(O(M^{o(1)}R^2)\)). The original labels reattach at the previous divisor cost. This never replaces the actual partner count by all rows in the cubic carrier.

## 2. Two simultaneously valid top/hub reconstructions

The usual \(nU M^{o(1)}\) bound on the tops and shared hub remains valid here, since the hidden reconstruction fixes both exact shape shifts once an actual hub is chosen. There is also a top/hub bound attached to the **same visible level** \(C\):
\[
 T_C=\#\{(a,b_2,h):a,b_2\text{ literal ordered chords},\
                   \operatorname{score}(b_2)-\operatorname{score}(a)
                          -\varepsilon f(h)=C\}.
\]
Indeed the real lower visible score is
\(\operatorname{score}(v_2)=\varepsilon(f(z)-f(h))+\operatorname{score}(b_2)-\operatorname{score}(a)\)
on the original shape. After choosing the actual \((a,b_2,h)\) from this very \(C\), the other true top score \(\operatorname{score}(b_1)\) is fixed by the hidden reconstructed base row and has only divisor-many actual nonzero chord lifts. Conditions on \(U\) and on the original prime marks may only shrink this upper count. The same paths are therefore bounded using \(\min(nU,T_C)\) up to divisor cost. For the following exact moment identities \(S_C,T_C\) are the unrestricted counts (allow all repeat/zero atoms), so that no erroneous diagonal equality is asserted:
\[
          \sum_C S_C^2=E_6,\qquad \sum_C S_C T_C=E_8 .
\]
The first is the actual three-plus-three signed collision; the second is the actual three-plus-five signed rearrangement, with four positive and four negative coefficients for either \(\varepsilon\).

The total relative path bound against the original \(U E_8\) in this sector follows as
\[
 \frac{M^{o(1)}}{U E_8 R^3}
       \sum_C \min(nU,T_C)( S_C^2 K_0+S_C K_0^3)
 \ \ll\ M^{o(1)}\left(
       \frac{n^2 K_0}{\sqrt{E_8}\,R^3}+\frac{K_0^3}{U R^3}\right).
\]
The first term uses \(nU\), \(\sum S_C^2=E_6\), and \(E_6\le M^{o(1)}n\sqrt{E_8}\); the second uses \(T_C\), not an independent \(n\)-hub sum. One may restrict the second term precisely to dyadic appearances with \(S_C<K^2\): for \(S_C\ge K^2\) the Szemerédi–Trotter linear term \(S_C K^3\) is already bounded by \(S_C^2 K\). More explicitly the second term's numerator can be replaced by
\[
  M^{o(1)}\sum_{\substack{K\ {\rm dyadic}\le K_0\\ C:S_C<K^2\\
                 \exists\text{ required real }K\text{-row visible line at }C}}
                     K^3 S_C\min(nU,T_C),
\]
prior to dividing by \(U E_8 R^3\). This is an explicit same-level target for further power savings; no assumption of many lines inside those sparse levels is made.

## 3. Critical-height consequences

The low-pitch branch is as usual: on the two originally actual small-class lines take the visible larger primitive pitch, and let \(|D|\le Y\) on both columns. If \(P_{\rm vis}\le P_0\), the one-pair inventory \(M^{o(1)}P_0\sqrt Y\) pays a fraction \(M^{o(1)}P_0\sqrt Y\,n^2/(R\sqrt{E_8})\) via the exact same target moments. Separately handle all previously paid nonzero norm exceptions. At \(M\asymp n^2\), \(E_8\ge n^{5+\delta}\), choose \(P_0\asymp R n^{1/2+\delta/2-\xi}/\sqrt Y\) with fixed small \(\xi>0\). On the remaining high pitch the two nonterminal relative bounds are
\[
 M^{o(1)}\left[
  Y^{1/6} n^{-2\delta/3+\xi/3} R^{-10/3}
   +\frac{\sqrt Y\, n^{3/2-\delta/2+\xi}}{U R^4}\right].
\]
Choose the small class exponent and \(\xi\) below the fixed excess reserve. The first term pays arbitrary positive-power \(R\). The second also does if \(U\ge \sqrt Y\, n^{3/2-\delta/2+\text{margin}}\); more generally it is enough that \(U R^4\) exceed that right side by a power. On an original significant dyadic \(U\) carrying \(E_8 n^{-o(1)}\) actual marked rectangles before the link, one has \(U\ge n^{1+\delta-o(1)}\), since each nonzero raw rectangle has only bounded/subpower attached prime choices and \(\sum_{u:V_u<2U} V_u^2\le2U\sum_u V_u\le2U n^4\). In that regime it suffices that \(R\ge Y^{1/8}n^{(1-3\delta)/8+\eta}\) with fixed slack and an actual positive-power \(R\). In particular for \(\delta>1/3\) (with the small-class exponent chosen in its margin), all such two-line cells are paid at this height independent of shallow positive-power \(R\).

The unrestricted residual remains: for smaller excess with lower \(U\), a significant family could still be concentrated on sparse ternary levels whose individual ambient visible lines have much larger \(K\) than the guaranteed true two-line companion count \(R\). Neither the planar incidence theorem nor \(3+5\) moment identity alone asserts that such lines are absent.

## 4. Two different projections of one ternary triple cannot both be rich on the same short-class flags

There is an exact extra cut on the sparse-level term. For \(\varepsilon=+1\), compare the two literal projections \((x,y)\) and \((x,z)\), sharing coordinate \(x\). For \(\varepsilon=-1\), use \((x,y)\) and \((z,y)\), sharing \(y\). Both required directions in both projections must have all coordinates moving. Then a fixed line in each projection together determines one rational affine line in \((x,y,z)\), with all three direction coefficients nonzero. Its true ternary value \(f(x)-f(y)-\varepsilon f(z)\) is a cubic on that line with nonzero leading coefficient by exponent-three Fermat. Therefore two such projected lines at exact common \(C\) have at most three genuine common rows. This statement is independent of \(\kappa\), and the three-row finite case is real.

Suppose a **base row itself** is on a \(K'\)-rich such line in the second projection, with \(K'\ge K\), while its counted visible line is in the \(K\)-dyadic range of the first projection. In the remaining sparse-level regime \(S_C<K^2\), there are \(O(S_C/K)\) respective rich lines in each projection by the same actual incidence bound. Their intersections thus contribute at most \(O(S_C^2/K^2)\) tagged original visible-base incidences, including the original line tag. The three other visible companions each cost at most \(O(K)\); this entire base subcase contributes \(O(S_C^2 K)\). It therefore joins the already paid first term in §3. A real second projected line of size \(\ge K\) is needed at the exact same base and ternary level; no requirement that the other visible companions lie on the second projected line is used.

A complementary consequence can be stated directly on the true flagged graph of **one** fixed ternary fan. Suppose it has \(F\ge M^\nu\) rows, divisor-thin fixed-slot multiplicities as in the real B10 fan, and distinct literal endpoints on flagged pairs. Let \(g_x,g_y,g_z\) be the three native differences between the same two rows. For any two different pairs of coordinate slots \((i,j)\), \((i,k)\), and for sufficiently small fixed \(\theta>0\) depending on \(\nu\), one has a fixed-power bound
\[
  \#\{(\mathbf r,\mathbf r'):\ |\operatorname{sf}(g_i g_j)|\le F^\theta,\
                         |\operatorname{sf}(g_i g_k)|\le F^\theta\}
                          \ll M^{o(1)}F^{2-e}
\]
for some fixed \(e>0\). To see this, apply the [all-gcd geometric inverse](support-b10-all-gcd-anchor-inverse.md) and the [multiquadratic real line-peeling cut](support-b10-fan-multiquadratic-line-reduction.md) to each of the two projections, on the **same initially flagged graph**, not separately to independent rows. Each projection has the same type of true nonzero-slot ternary equation after a permutation and sign choice. The genuine single-slot wedge assures the large-gcd hypotheses separately because the two class *magnitudes* are small. On an alleged \(F^{2-e}\) dense graph, each decomposition loses only a fixed small fraction of its original flags and retains at most \(F^{\rho+O(e)+o(1)}\) real lines for arbitrarily small fixed \(\rho\) with compatible density reserve (as in those notes). Intersect the two retained flag sets. Each pair of projected lines contains at most three real rows by the same Fermat coefficient, for any common moving coordinate slot. Its ordered flag contribution is bounded, so the entire intersection has only \(F^{2\rho+O(e)+o(1)}\) flags, a contradiction. An arbitrary menu of few but large-magnitude classes cannot be substituted unless the two genuine large-gcd conditions are supplied separately. In particular a small within-lower-column switched class forces each mixed class involving the same actual third root to be larger on almost all of its original flags; this is an escape of those labels, not a proof they are forced small.

[Exact regression](../experiments/check_support_b10_visible_line_moment_aggregation.js) checks the \(\sum S_C T_C\) identity for both signs with both sides computed independently, literal top/hub reconstruction on the original marked witness, actual three-row double-projection nonzero leading checking, and actual visible-line quadruple binning of the 20-root linked non-pure return. These are finite algebraic and counting checks, not a proof of the incidence theorem.
