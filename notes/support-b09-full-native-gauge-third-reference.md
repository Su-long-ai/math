# Native full additive–Mellin gauge graph: a third-reference bound with actual column gauges

**Result.** On the true two-port B09 matrix at one exact nonzero level \(t\) and one good native prime \(p\mid t\), the subgraph where the **full** native additive and multiplicative labels separately factor by arbitrary row and column gauges has at most \(M^\epsilon(N^{5/3}+nN)\) edges on balanced \(N\)-state shores. Original factorizable pad weights satisfy a matching weighted version. Column gauges need not be algebraic: only *relative* labels are used to construct curves. This is an upper against exact full-label coherence, not a lower for one shared character, nor a level aggregation.

## 1. Original matrix, orientation and cheap actual conflicts

Use the [literal mixed native receiver](https://github.com/Su-long-ai/math/blob/main/notes/b09-mixed-native-relative-common-curves.md), with both physical source and target states at the **same exact** \(t\ne0\). A source \(E=(a,b)\) has true chord scores \(G,G'=G-t\), and a target \(F=(c,e)\) scores \(D,D'=D-t\). Retain all actual nonzero-score, signed-clean, active-shift and phase-unit masks; in particular the globally root- and score-injective native dictionary is available. Both raw chords have two different genuine roots, and the four raw roots of a state are private. Write
\[
 H_E(F)=(G-D)\big(Z(a,c)-Z(b,e)\big),\qquad
 Q_E(F)=-\frac{G'}{D'}\theta(a,c)\theta(b,e),
\quad
 Z((x,y),(u,v))=\frac{u-x}{x-y-u+v}.
\tag{1}
\]
This is the same two original ports in one physical row/action. Let \(H,Q\) now denote their reductions at the native \(p\).

For arbitrary maps of the individual vertices
\[
 \alpha_E,\beta_F\in\mathbb F_p,\qquad
 \lambda_E,\mu_F\in\mathbb F_p^\times
\]
keep a clean physical edge only when
\[
 H_E(F)=\alpha_E+\beta_F,\qquad
 Q_E(F)=\lambda_E\mu_F .
\tag{2}
\]
Further graph masks only thin the counted edges.

Two exact symmetries verify the dual arguments below. Under transposition of source and target, \(Z(c,a)=Z(a,c)\), so \(H_F(E)=-H_E(F)\). The actual one-leg reversal identity \(\theta(c,a)=-(G/D)\theta(a,c)\) follows from the gauge-free antisymmetry of \(\phi(a,c)=G\theta(a,c)\). Thus (1) gives
\[
 Q_F(E)=-\frac GD\theta(a,c)\theta(b,e)
       =\frac G{G'}\frac{D'}D\,Q_E(F).
\tag{3}
\]
The same two formulas hold on swapping the two complete port positions of **both** states, now at exact level \(-t\). In particular the rational correction in (3) is a row times a column factor, and it reduces to 1 at \(p\mid t\) on the original live score chart. It is not a mixed-atom gauge. All arguments therefore transpose, including arbitrary endpoint labels in (2).

Exclude the \(O(nL)\) critical derivative rows on either shore, \(L=M^{o(1)}\): at most two true raw roots per prime are derivative-critical, choose one such root and its real mate in a chord, then its opposite true score is prescribed, with at most \(L\) ordered lifts. These vertices can later be restored at their actual weights. On retained vertices call a pair inadmissible if the two **unordered pairs of raw head roots** are equal, or if the states have an identical full directed chord in a corresponding role. Both relations have degree \(O(L)\) at fixed \(t\). In the first, once both actual heads are known up to their two placements, the exact \(t\) specifies the difference of the actual tail scores. It must be nonzero by physical privacy and score injectivity, so the true cubic divisor bound pays it. In the second, the other true score is fixed directly.

For any other pair, one state has a head absent from both heads of the other; swap complete ports of all states if needed to use it as the first head. The original score-injective dictionary then gives \(f(x_1)\ne f(x_2)\) and \(f(x_1)-t\ne f(X_2)\) in the native field, since \(p\mid t\). This satisfies the genuine mixed receiver without assuming nonresidue conditions, unequal primed gaps or cubic-resonance exclusions.

## 2. Curves from relative equations, with no use of algebraic gauges

Fix two admissible reference rows \(E_1,E_2\). If \(F\) is a common graph neighbour, the **only** equations required to build its parent algebraic locus are
\[
 H_{E_1}(F)-H_{E_2}(F)=\alpha_{E_1}-\alpha_{E_2},\qquad
 Q_{E_1}(F)/Q_{E_2}(F)=\lambda_{E_1}/\lambda_{E_2}.
\tag{4}
\]
In particular neither column gauge enters these equations. Work on the clean saturated graph at the native score \(d(e)=d(c)-t\). The original mixed receiver makes the first chord projection nondominant. Over every fixed geometric \(c\) in the live chart the multiplicative equation in the second chord \(e\) becomes a prescribed value of \(\phi(b_1,e)/\phi(b_2,e)\) on its own nonzero score cubic. By the [all-fixed-score lemma](support-b09-adjacent-generic-projection-separation.md), this is nonconstant since the true reference chords \(b_1,b_2\) are not identical. Thus the actual total four-root algebraic locus of (4) is a bounded union of curves and points, not only a proper plane image. Clean flags, exact true scores and multiplicities still apply to physical points. Its total physical fibre is \(O(nL)\). Both the curve statement and the \(O(nL)\) fibre also apply dually to two admissible target columns, by (3) and the physically true fixed level.

## 3. Third references on heavy curves

Fix one curve \(\Gamma\) from (4). Curves carrying only \(O(L)\) genuine graph neighbours have already reached the needed triple-codegree scale. On any heavier curve, preselect a bounded number of genuine \(F\)'s on \(\Gamma\), all neighbours of \(E_1,E_2\), pairwise admissible as target pairs. This is possible by greedy selection using the \(O(L)\)-degree bad relation. Select more than \(B_0+1\), where \(B_0\) is a uniform bound for the number of points at which any non-identically-zero original phase/coordinate flag for a third row can vanish on such a bounded-degree curve. The threshold to do so is only \(O(L)\).

For a third reference \(E_3\), (2) can be tested relative to the **already fixed** \(E_1\): the two differences/ratios have the constants \(\alpha_{E_3}-\alpha_{E_1}\), \(\lambda_{E_3}/\lambda_{E_1}\). If either equation fails to be an identity on \(\Gamma\), bounded-degree Bézout gives only \(O(1)\) points there. If either obligatory live factor vanishes identically, there are no genuine clean edges from that curve to \(E_3\). Otherwise a containing \(E_3\) is live for at least two of the fixed seeds \(F_1,F_2\). It need not meet arbitrary extra thinning there. Subtract the two relative additive equations and compare the two relative quotient equations at those seeds:
\[
 \begin{split}
 H_{E_3}(F_1)-H_{E_3}(F_2)
   &=H_{E_1}(F_1)-H_{E_1}(F_2),\\
 Q_{E_3}(F_1)/Q_{E_3}(F_2)
   &=Q_{E_1}(F_1)/Q_{E_1}(F_2).
 \end{split}
\tag{5}
\]
The right sides are fixed actual native labels. By (3), these are the original transposed two-reference relative equations on the true \(E_3\)'s, with only fixed gauge factors in the quotient. The seed pair is admissible, so at most \(O(nL)\) real \(E_3\)'s can satisfy them. A bounded number of seed pairs and curve components gives at most \(O(nL)\) exceptional third rows at each fixed admissible \((E_1,E_2)\).

Thus outside those \(O(nL)\) third rows every clean triple has only \(O(L)\) physical common targets. No assertion of algebraicity of \(\beta_F,\mu_F\) or of retained weights entered (4)–(5). In particular the dual step did not count an invented statistic of different outer leaves.

## 4. True count and old weighted pads

For retained sizes \(N_L,N_R\) let \(d_F\) be the physical degree of column \(F\). In its ordered triple roster the bad first pairs and exceptional third rows contribute altogether \(O(nL d_F^2)\). For \(d_F\gg nL\), at least a fixed fraction of \(d_F^3\) is therefore good. Sum over the original targets: each good triple belongs to only \(O(L)\) physical columns, so
\[
 \sum_{F:\,d_F\gg nL} d_F^3\ll L N_L^3 .
\]
By Hölder and the low-degree bound the edge count is
\[
 O\!\left(L^{1/3}N_L N_R^{2/3}+nL N_R\right)
\]
on retained rows. The dual gives the mirror estimate. Restoring the removed critical vertices adds at most \(O(nL(N_L+N_R))\). This yields \(M^\epsilon(N^{5/3}+nN)\) on balanced shores.

The identical proof preserves arbitrary nonnegative **factorizable** original weights \(u_E v_F\). Write \(S_L=\sum_Eu_E\), \(S_R=\sum_Fv_F\), \(u_*=\max u_E,v_*=\max v_F\). The bad triple weight at \(F\) is \(O(nL u_*)d_{F,u}^2\), where \(d_{F,u}=\sum_{E\sim F}u_E\). A clean row triple has at most \(O(L v_*)\) total weight of true common targets. Thus the retained graph has weight
\[
 O\!\left((L v_*)^{1/3} S_L S_R^{2/3}+nL u_* S_R\right)
\]
or its dual, with removed vertex weights paid as their actual marginals. One must not substitute this expression for an arbitrary nonfactorizable pair weight without a genuine comparison.

This is stronger than merely saying that full labels are broad at one port: it limits an arbitrary full native row–column gauge relation even with the old graph masks. A single character of \((H,Q)\) can identify many labels, and a scalar lower does not assert that full labels land on any such gauge. The original coherence transfer and scalar eighth remain open.

[Exact regression](../experiments/check_b09_joint_gauge_dual.mjs): 1,480 transpose and whole-port-swap checks on real states at the fixed integer level (t=72992), including 740 direct checks that the exact diagonal correction reduces to 1 at the original prime 2281. This checks the phase placement, not the geometric incidence bound.
