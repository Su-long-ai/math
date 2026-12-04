# A rooted B09 ladder switch preserves the shared aggregate projector and both literal phase channels

**Exact scoped transfer, not a signed lower.** On one parallel true two-transition cell, the two vertical four-root records and the two horizontal ones can be oriented so that their **aggregate C01 code is exactly the same**, although their individual carry levels usually differ and neither new level need be divisible by the old prime. Their literal quotient ratio and the two additive voltages are the original checkerboard B09 holonomies (one sign convention for the graph voltage below). The four original row factors are read on the old physically used edges, not on the new mixed rows. This provides a real local input for the [one-projector aggregate Gram](support-native-covariance-shared-projector-arity.md), distinct from the impossible adjacent single-cycle substitution. The same-cell switch is a permutation, however; by itself it supplies no centered cancellation or above-diagonal inter-cell lower.

## 1. Two actual paths and four literal witness chords

Use the standard orientation of a [true parallel ladder cell](integrator-parallel-ladder-s4-b09-holonomy.md), with witness chords \(a,b\) along one path and \(a',b'\) along the other. Write \(d(c)=P(u)-P(v)\) for the score of an ordered witness chord \(c=(u,v)\), with first coordinate its head, second its tail. Assume the eight witness roots are distinct, and
\[
 d(b)-d(a)=d(b')-d(a')=D\ne0,\qquad
 d(a')-d(a)=d(b')-d(b)=\Delta\ne0 .
\]
For the anchored version let the true graph paths be \(X_0-Y-X_1\) and \(X'_0-Y'-X'_1\) with literal old levels \(t,t'\). Thus \(d(a)=t-P(X_0)+P(Y)\), \(d(b)=t-P(X_1)+P(Y)\), and the analogous two identities hold in the other path. All carries and slopes are on these same roots.

For a true transition record \(e=(c,d)\) of two ordered chords with score difference \(T=d(c)-d(d)\), define
\[
 \Gamma(e)=P(u_c)+P(v_d),\quad U(e)=\phi(u_c)+\phi(v_d),\quad
 V(e)=\phi(v_c)+\phi(u_d),\qquad \phi(X)=3a_3X^2+2a_2X
\]
for \(P(X)=a_3X^3+a_2X^2+a_1X+a_0\). The opposite pair-sum is \(P(v_c)+P(u_d)=\Gamma(e)-T\) exactly. Compare the actual pair states
\[
 I=((a',a),(b,b')),\quad \text{levels }(+\Delta,-\Delta),\qquad
 J=((b,a),(a',b')),\quad \text{levels }(+D,-D).                       \tag{1}
\]
For the **plus** aggregate, \(I\) and \(J\) select exactly the same four slots for \(\Gamma,U\):
\[
 u_{a'},\quad u_b,\quad v_a,\quad v_{b'},
\]
and the complementary four for \(V\). Their three aggregate codes agree identically over the integers. The order reversal on one record of each orientation is important; the two same-directed vertical records would not select these slots. A legitimate full shared \((\gamma,r,s)\) projective factor at the common scaling \(\lambda=1\) therefore equals one on this switch. This uses the genuine same-root arithmetic closure, not a claim of two componentwise projector equalities.

The reference row weights are old. If \(p\mid t,t'\), then each old graph edge with witness chord \(c\) has first row \(g_{\rm old}=-d(c)\pmod p\) in the displayed companion orientation, so its old \(b_c=(n^2N_{g_{\rm old}})^{-1}\) is read directly from the actual chord and its known role. More generally at known original carry \(t\pmod p\) the row is \(t-d(c)\) in that convention. Thus both descriptions (1) have precisely
\[
 \Omega_I=\Omega_J=b_a b_b b_{a'} b_{b'}
\]
from the four already used graph edges. Reopen another orientation only with these same pulled-back weights; they are not the newer populations \(N_g\) for the recut rows. All other true cycle-edge factors, if present, remain outside these four slots.

## 2. The genuine mixed-row Haar code requires no new divisor prime

For a transition of exact level \(T\), write \(\tau=T\bmod p\), \(g=d(c)\bmod p\). Its chord rows are the literal \(g,g-\tau\). The phase obtained from
\[
 e_p(\gamma(g-\tau))\,L_{g}(\gamma,r,s)\,L_{g-\tau}(\gamma,s,r)
\]
on these slots is precisely \(e_p(-\gamma\Gamma(e)-r U(e)-s V(e))\), in the conventions of [the four-root C01 expansion](../checkpoints/c01-full-frequency-fixed-delta-scaled-gram.md). Indeed \((g-\tau)-P(u_c)-P(u_d)=-P(u_c)-P(v_d)\). The fixed row multiplier matters: using \(e_p(\gamma g)\) instead assigns the other pair-sum, which differs by \(\tau\); in the *plus aggregate* of (1) the two known offsets cancel because its two carries sum to zero. This is a new mixed-row identity, not a claim that the equal-row C01 input already includes these switches. Entry weights are as specified in §1.

For completeness the aggregate norm proof persists with distinct **fixed exact** levels on input and output. Once \(e'\) of one output level is fixed, the aggregate \(C\) determines \(\Gamma(f')\) in the remaining output record of fixed level \(T'\). Its two alternate pair-sums are now \(\Gamma(f')\) and \(\Gamma(f')-T'\pmod p\), both fixed. The shifted two-potential argument uses only those fixed sums, not their equality. It again gives \(O(n)\) genuine \(f'\) on the regular union and \(O(1)\) when all aggregate potentials vanish and the \(p-1\) shared scalings must all be counted. At root scale the true degree with multiplicity is \(O((n+p)R_D)\) forward and \(O((n+p)R_\Delta)\) reverse, with \(R_D,R_\Delta\ll n^2 M^{o(1)}\) the fixed *exact* transition counts (orientation sign does not affect this upper). With the pulled-back four old factors \(\Omega\le n^{-8}\), rectangular Schur consequently gives
\[
 O_P\!\left(n^{-8}(n+p)\sqrt{R_D R_\Delta}\right).
\]
At the historical scale use normalized scaling or unit per-entry union weight as in the earlier theorem, or separately pay that all-zero axis. This is a genuine \((D,\Delta)\)-fixed upper; summing over independently varying levels needs an additional argument. Its extra weight factors are normalization, not extra power savings. It applies with the actual one-\(\chi\) phase and any held fixed \(\xi\) or carry frequencies **independent of the averaged Haar triple**.

## 3. Literal additive and multiplicative ratios

On the original B09 live chart use the literal rational quotient \(\theta(c,d)\), with reversal
\(\theta(d,c)=-[d(c)/d(d)]\theta(c,d)\). Define
\[
 Q_I=\theta(a',a)\theta(b,b'),\qquad Q_J=\theta(b,a)\theta(a',b').
\]
Reversing both factors in each list introduces the same unit
\(d(a)d(b')/[d(a')d(b)]\) in numerator and denominator. Hence
\[
 Q_J/Q_I
 =\frac{\theta(a,b)\theta(b',a')}{\theta(a,a')\theta(b',b)}
 =\mathcal H_{\mathrm{B09}} .                                        \tag{2}
\]
This is one physical character of the literal quotient; no modulus or denominator has been frozen.

For source \(c=(x,y)\), target \(d=(a_0,b_0)\), gaps \(j=x-y,\ q=a_0-b_0\), and score difference \(L=d(c)-d(d)\), write the two original additive forms
\[
 Z_1(c,d)=\frac{qL}{j-q},
 \qquad Z_2(c,d)=\frac{(a_0-x)L}{j-q}.
\]
They obey \(Z_1(d,c)=Z_1(c,d)+L\) and \(Z_2(d,c)=-Z_2(c,d)\) by direct substitution. Let \(H_i\) be the checkerboard horizontal sum minus vertical sum (same orientations as the numerator and denominator of (2)). The reversed lists (1) have exactly the same difference \(H_1\), because the \(L\)-corrections in each list are opposite true levels and cancel. Their graph voltage difference is \(-H_2\). Thus a single actual additive–Mellin phase is preserved, with the fixed sign change of the graph-frequency convention only. This is different from freezing \((j-q)^{-1}\) or paying a second Fourier averaging.

## 4. The precise remaining obstruction to a lower

On the actual **same-cell** subgraph the correspondence \(I\mapsto J\) in (1) is a permutation of the eight true root slots, hence one-to-one. With the weights in §1 its compressed kernel in counting coordinates is a phase-decorated partial permutation, with nonzero singular values exactly the physical atom weights \(\Omega_I\), independently of \(\chi,\xi\) on the live chart. A direct trace against the permutation back to \(I\) correctly counts the weight once. Bounding only by a norm, or by the nuclear norm \(\sum\Omega_I\), permits the whole positive mass. Similarly a squared-frequency pairing with weighted-constant inputs counts two atom weights, not the singly weighted trace term. Thus (2) does not by itself force a nonprincipal mode or turn that positive trace into a decorrelated off-diagonal matrix. A useful next step must compare genuinely **different** physical cells or expose an actual varying complementary coordinate, at the needed original weights.

There is a second simple guardrail if the complementary Hilbert coordinates contain the entire outside of both circles and one plans to fix \(\Delta\). The outside then knows \(X_0,X_1,X'_0,X'_1,t,t'\). The only two missing graph vertices satisfy exactly
\[
 P(Y')-P(Y)=\Delta-t'+t+P(X'_0)-P(X_0).                               \tag{3}
\]
On fully cross-root-private paths and an integer score-injective macro this known right side is nonzero. The actual binary difference divisor bound therefore fixes both readers \(Y,Y'\) to \(M^{o(1)}\) possibilities; all four witness scores and their true ordered chord lifts are then divisor-thin as well. If the paths allow the same middle physical root, the zero right side may have \(n\) choices and is not included in this claim. In particular one cannot freeze *all* outside data, exact \(\Delta\), and cross privacy and still assume a broad independent live local-cell summation. This is the same original physical constraint, not an invented orthogonal coordinate.

## 5. True rooted fixture

For \(P(x)=x^3,\ p=173\), take the two actual graph paths
\[
 (12,133,10),\qquad (9,170,1),
\]
with respective witness pairs
\[
 a=(2,29),\quad b=(30,37),\qquad a'=(6,62),\quad b'=(45,69).
\]
Their literal carries are \(-2375290,-5150383\), both divisible by 173, while \(D=728,\ \Delta=-213731\) are both units. All 14 positive roots are signed raw/score injective on their own complete support. The original four marked rows are \(161,125,64,28\), with actual multiplicities \(2,3,3,4\). The shared three-coordinate integral aggregate is \((380114,19614,21726)\). The old checkerboard phase (quotient, recut voltage, graph voltage) is \((171,136,18)\pmod{173}\); the switch gives \((171,136,155)\). All denominators are live, and (3) really reads a nonzero integer. This is a genuine pair of rooted **two-edge paths**, not an assertion that these two paths already extend to a prescribed pair of private induced closed cycles or carry a large centered trace.

## 6. Distinct actual cells can meet the shared projector without agreeing on the signed holonomy

The relation is not limited algebraically to the same-cell permutation. Here is an off-diagonal **rooted** control at \(p=101\). Use \(P(x)=x^3\), common literal \(D=90909,\ \Delta=2402848\). In each row of this table the first two chords belong to the left path and the last two to the right path:
\[
\begin{array}{c|cc|cc}
 & a&b&a'&b'\\\hline
 {\rm A}&(116,179)&(131,185)&(112,147)&(193,207)\\
 {\rm B}&(114,85)&(158,144)&(198,165)&(150,24)
\end{array}
\]
The two actual graph paths for A are \((102,89,99)\), \((48,22,27)\); for B they are \((102,39,99)\), \((48,67,27)\). The old common **boundary** pairs are the same on corresponding shores, and the four middle roots are different. Across the two cells all sixteen witness roots are distinct; all 24 occupied true roots (including boundary and middles) are nonzero and signed raw/score-injective modulo the same old prime. In the full ambient support there is exactly one ordered representation for each of the eight nonzero witness scores in this oriented table. The four true old levels are \(-3818204,-1671651,1869308,3080096\). They are all nonzero multiples of 101 and are absent from the full actual difference set. The old rows in the four paths are \((12,3),(55,46),(70,61),(12,3)\); their literal \(N_g\)'s in this common 24-root support are \((9,7),(7,7),(7,9),(9,7)\). No one-to-one weight substitution is made between A and B.

Their genuine aggregate codes reduce respectively to
\[
 (28,79,53),\qquad (28,70,93) \pmod {101}.
\]
So the actual shared \((\gamma,r,s)\) orthogonality retains the different-cell interaction at \(\lambda=17\): \(17\cdot70=79,\ 17^{-1}\cdot93=53\) in the same field. Both literal holonomies are live, but their quotient phase values are 64 and 42 respectively, a square and a nonsquare. The single quadratic character is therefore not a deterministic function of this common scaled aggregate class. This is not a claim that the full actual scalar selects \(\lambda=17\) or that these finite cells give an above-baseline lower. In particular they do **not** share exact old ancestor levels on their corresponding paths; their known boundary sharing is not sixteen new independent graph-anchor slots.

The distinction is structural. With the actual two boundary pairs and \(D,\Delta\) fixed, if one fixes **both** old levels, (3) leaves only divisor-many fully private cells. Even if the common old level \(t\) is released but its difference \(t'-t\) remains fixed, (3) still fixes the middle pair up to divisor cost. On the same raw-injective first-prime dictionary with \(p\mid t,t'\), each of the four witnesses now has one prescribed score **residue**, because the actual graph ends are fixed. At most \(3n\) true choices of any one selected witness remain (choose its actual first root, use raw injectivity for the cubic mate), and its exact score fixes \(t\); the three remaining actual chord lifts are then divisor-thin. Thus this *released-\(t\) fixed-boundary* fibre has only \(O(nM^{o(1)})\) actual cells. The positive catalogue would have to release a further physical anchor or change a legally imposed modulus to meet a superlinear root-scale spectral threshold.

There is also a limited same-slot uniqueness worth making explicit. Requiring the horizontal and vertical aggregate alignments to select the **same** physical slots amounts to choosing one head and one tail across every edge of the four-chord square. The two choices are exactly its checkerboard colouring and its complement, which keeps the same aggregate \(\Gamma\) and merely exchanges \(U,V\). The third perfect matching connects same-colour vertices and cannot share that slot selector. An additional equality involving that matching might occur for arithmetic reasons, but does not follow from relabelling the four actual chords. Thus the first genuine shared projection cannot be counted twice by invoking another formal matching.

## 7. All physically matching exact shift pairs can enter the receiver at once

The fixed-shift clause at the end of §2 can be improved for this genuine switch compatibility. From a vertical input
\[
 I=((a',a),(b,b'))
\]
one reads \(\Delta_I=d(a')-d(a)=d(b')-d(b)\) and \(D_I=d(b)-d(a)\), the latter also equal to \(d(b')-d(a')\). Likewise a horizontal output
\[
 J=((\widetilde b,\widetilde a),(\widetilde a',\widetilde b'))
\]
reads both \(D_J,\Delta_J\) from its own slots. Keep the actual exact shift compatibility
\[
 (D_I,\Delta_I)=(D_J,\Delta_J).
\]
Then the two-shift labels are **state labels on both shores**, not a choice of an untracked modulus or another average. The union of kernels is a true weighted direct sum over these labels.

There is also a sharper physical receiver on this same union. Fix \(I\). The first output record \((\widetilde b,\widetilde a)\) lies on the now identified exact \(D_I\)-level, with at most \(R_{D_I}\) actual choices. After reading this one real record, the second output's two individual witness scores are fixed:
\[
 d(\widetilde a')=d(\widetilde a)+\Delta_I,\qquad
 d(\widetilde b')=d(\widetilde b)+\Delta_I.
\]
They are nonzero on the original active chart and each has divisor-many actual binary lifts. Thus the genuine forward degree is \(M^{o(1)}R_{D_I}\), even before testing \(\Gamma\) and the scaled potential constraints. Likewise fixing \(J\) gives reverse degree \(M^{o(1)}R_{\Delta_J}\). For example in reverse one first chooses \((a',a)\) on exact \(\Delta_J\); the two scores of \(b,b'\) are known after adding \(D_J\). This is an extra **exact** shift equation, not a residue approximation to the prior \(O(n)\) last-state receiver.

Keep one unit-bounded coefficient per supported entry (including a genuinely normalized scaling average, if that is the chosen physical projection). With the four actual native witness-edge factors \(\Omega\le n^{-8}\), at fixed \((D,\Delta)\) the directional-block norm is at most
\[
 M^{o(1)}n^{-8}\sqrt{R_D R_\Delta}.
\]
The norm on the full floating-\((D,\Delta)\) union is the supremum, hence \(M^{o(1)}n^{-6}\). No \(D\)- or \(\Delta\)-frequency summation penalty is needed for **this operator with both exact guards**. With unnormalized \(\lambda\)-count the all-zero aggregate potential axis can still multiply its bound by \(p-1\) (thus \(M^{o(1)}n^{-5}\) at root scale), absent an actual phase/axis estimate; do not identify the original B09 Mellin character with a character of this scaling variable just to cancel it. One can if needed use the finer block estimate by applying Cauchy in the true weighted input/output masses of these state blocks instead of taking the maximum.

This direct sum neither manufactures admissible different cells nor improves a purely positive expectation of a catalog already supported on its one-cell diagonal. In particular fixed \(D\) determines both pairs of original outer boundary roots to \(M^{o(1)}\) by the real binary divisor bound (each pair represents the same nonzero \(D\)). Therefore the fixed-\(t,t'\) and fixed-\(\tau=t'-t\) catalogue caps in §6 actually hold **without separately freezing the outer boundaries** if \(D\) is kept fixed. A source which is supposed to be thick must genuinely release a label that it is entitled to release. The operator bound detects common two-shift support of a true inter-cell correlation, not its lower.

[Exact regression](../experiments/check_support_rooted_ladder_mixed_row_shared_projector.js). The unrestricted scalar eighth is still open.
