# Generic rank three of the actual elliptic projection, with an all-branches witness

The [polar Gram result](support-polar-gram-triple-trace-elliptic-projection.md) gives full rank three for the Fermat triple trace and rank at least two after the genuine three-Eckardt-elliptic projection in the nonpure case. The projected rank can in fact be three on every generic ordered-sheet component. Here is a literal certificate that does not require transitivity of the six-line monodromy.

Fix a nonzero \(\kappa\). Treat \(t=\sum_i f(x_i)\) as a function of the raw affine four-space and work on the open \(\mathcal U\) where the cubic threefold and its Eckardt elliptic curve are smooth, the direction scheme has six distinct points with smooth polar conic, and the three pair sums used in the cone projection are nonzero. The directions form a degree-six finite étale cover of \(\mathcal U\), and the ordered triples of distinct directions also form a finite étale cover. For all but finitely many exact \(t\), the projected triple-sum map
\[
 \big(\ \textstyle\sum_{\ell\in T}\gamma_{12}(\ell),\
          \sum_{\ell\in T}\gamma_{13}(\ell),\
          \sum_{\ell\in T}\gamma_{14}(\ell)\ \big)
\]
has differential of rank three on each component of the level-\(t\) cover except a bounded-degree locus of dimension \(\le2\). A fixed projected name therefore gives only \(O(1)\) true rows **off that critical locus**. At rank-zero elliptic levels this improves the projected-name budget from \(nM^{o(1)}\) to \(M^{o(1)}\) off that locus; the rank-two theorem still governs the genuine critical points. The finitely many exceptional exact levels can be paid as entire levels by \(r_t\ll n^2M^{o(1)}\). No claim that the critical locus is empty, that all of it can be removed cheaply, or that rank zero is supplied at general levels.

## Exact differential of the three actual projections

Let \(x=(x_i)\) be a true affine point (or its residue for the certificate), \(g_i=3x_i^2+\kappa\), \(v\) a direction in the affine direction chart, normalized by one nonzero coordinate. For an actual tangent displacement \(q\) with \(g\cdot q=0\), differentiating the three direction equations gives
\[
 g\cdot \dot v=-6\sum x_i v_i q_i,\qquad
 2\sum x_i v_i\dot v_i=-\sum v_i^2 q_i,\qquad
 3\sum v_i^2\dot v_i=0 .
\]
Use also \(\dot v_{\rm chart}=0\). This is an invertible linear system at a simple direction. The exact cone intersection for pair \(i,j\) uses \(u=x_i+x_j\), \(W=v_i+v_j\), and the two remaining coordinates of \(R=W x-u v\), denoted \(r,s\); the literal projected point is \([r:s:W]\) on \(B_t\). Differentiate with the same system, \(\dot R=\dot W x+Wq-\dot u v-u\dot v\). The elliptic invariant differential at this point, applied to the variation, is 
\[
 \frac{\dot r W-r\dot W}{3s^2+\kappa W^2},
 \quad\text{or}\quad
 -\frac{\dot s W-s\dot W}{3r^2+\kappa W^2}
\]
when \(W\ne0\), choosing a nonzero denominator. For \(W=0\), use the \(r=1\) chart at \([1:-1:0]\); the value is \(-\dot W/(3r)\). These expressions follow directly from the residue differential \(d(r/W)/(3(s/W)^2+\kappa)\). Invariant differentials add under the elliptic group law, so summing the three branch derivatives is the differential of the same actual sum, not of a substituted average.

For reference, the analytic tangent calculation also gives the radial term of the full Albanese derivative. Use the notation of the [polar Gram proof, §1](support-polar-gram-triple-trace-elliptic-projection.md#1-exact-gram-matrix-of-the-full-triple-trace). Differentiating \(\mathcal F(\alpha_v,\alpha_v,\alpha_v)=0\) in \(u\) gives \(\mathcal F(V_i,V_i,\alpha_{uv})=0\). Differentiating \(\mathcal F(\alpha_u,\alpha_v,\alpha_v)=0\) in \(u\) yields \(\mathcal F(V_i,V_i,\alpha_{uu})=-2\mathcal F(p,V_i,\alpha_{uv})\). Thus for the same normalization of branch \(i\) used for its coefficient \(c_i\),
\[
               d\alpha(L_i)(q)
               =c_i\big[q_P(v_i,q)V_i-\tfrac12\mathcal F(V_i,V_i,q)p\big].
\]
In particular the radial correction is not supplied ad hoc; the certificate below avoids computing the individual Albanese scale by using the exact cone maps instead.

## From one lift to all generic sheets

For \(\kappa=1\) the genuine separated row \((1,14,-9,-22)\) has literal score \(-8648\). Modulo 13 it is \((1,1,4,4)\) at \(t=10\); the level/cubic and elliptic smoothness tests hold. [The executable certificate](../experiments/support_projected_elliptic_triple_rank3_witness.js) enumerates all six distinct directions, solves each direction differential system in three independent tangent directions, evaluates the three cone derivatives, and verifies that the determinants for **all twenty** unordered triples are nonzero. The original integral row is separated although its reduction need not be. All directions and differential identities lift by Hensel at the actual integer row to characteristic zero with the same nonzero ranks. This lifting is a geometric witness at the integer level, not a claim that its six directions or any triple are rational over \(\mathbb Q\).

The raw open \(\mathcal U\) is geometrically irreducible. Every nonempty connected component of its finite étale ordered triple cover is surjective onto \(\mathcal U\), so the all-branches witness meets every component. It follows that the locus of projected rank less than three is proper on each component, of dimension at most three over the varying \(t\). The projection to the exact \(t\)-line therefore has fibre dimension at most two off a finite set of levels (vertical components and exceptional fibre jumps). All degrees are bounded by the displayed fixed-degree incidence and invariant differential equations after resolving finitely many charts. In particular the resulting uniform fibre-degree bound for the regular part follows as in the prior cone receiver. Dilation \(x\mapsto \sqrt\kappa\,x,\ t\mapsto \kappa^{3/2}t\) over the algebraic closure carries this statement for coefficient 1 to any fixed \(\kappa\ne0\); the counting claim still concerns actual rational records and rational elliptic labels on the original level.
