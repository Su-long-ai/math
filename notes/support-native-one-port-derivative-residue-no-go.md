# One-port discrete derivatives: exact operator typing and a root-private CRT-residue obstruction

**Result.** The heavy derivative of [main 2c8b5453](https://github.com/Su-long-ai/math/commit/2c8b5453f738e8c4e3fd71748811a73dbff9153a) is a genuine one-port object. It is not the old complete-record relative \(H,Q\) label. Moreover both fixed centers can have a simultaneous linear-size, fully root-private derivative fibre in the actual pure cubic residue formulas, with the same nontrivial group derivative and the same nonzero canonical CRT **residue** displacement. The construction can be realized by positive CRT-lifted integer roots, but it does **not** enforce one exact integer \(h\) or one exact integer upper score displacement. Those exact constraints remain essential. Separately, an exact 12-root example shows that the four Jacobi phase arguments do not descend pointwise to the shared literal \(H,Q\).

## 1. What actually differentiates

Write \(f(X)=X^3+\kappa X\), \(R(a,b)=a^2+ab+b^2+\kappa\). On a fixed physical one-port comparison \(c=(x,y)\), \(d=(A,V)\), let \(j=x-y,\ r=A-V,\ G=f(x)-f(y)\), \(D=f(A)-f(V)\). The group map in the [integrator's formulas](https://github.com/Su-long-ai/math/blob/2c8b5453f738e8c4e3fd71748811a73dbff9153a/notes/integrator-two-port-voltage-phase-label-curve.md) is
\[
F_c(d)=(\zeta,\theta),\qquad
\zeta=\frac{r(G-D)}{j-r},\qquad
\theta=\frac{\lambda}{\mu}
=\frac{(f(A)-f(x))(j^2R(A,V)-Gr)}
 {Gj\{(A-x)R(V,y)-(V-y)R(A,x)\}} .
\tag{1}
\]
The native two-port wedge of [the center-rank note](https://github.com/Su-long-ai/math/blob/2c8b5453f738e8c4e3fd71748811a73dbff9153a/notes/integrator-center-score-two-port-generic-rank.md) instead uses source ports \(c_1=(X,X-j_1),c_2=(X,X-j_2)\) sharing the center root, and two independent outer records. For valid port choices the wedge label is \(F^{(2)}_e(u)F^{(1)}_e(s)^{-1}\), namely \((-\zeta_1+\zeta_2,\theta_2/\theta_1)\). Shifting just \(s\) while holding a genuine independent \(u\) cancels the second factor in the derivative. This identity does not require reusing a free corner: the same fixed \(u\) may be an admissible neighbor for both \(s,s+d\). For any such two actual walks, the product of their unaltered reciprocal-row weights is
\[
  (N_e^4 N_s N_{s+d}N_u^2)^{-1}.
\]
This identity produces no common-boundary lower between two centers on independent shifted bases. If one wants a common right boundary in a globally root-private strip, sharing a right boundary root already forces the same physical outer record on the right. On the left, a boundary on \(s\) cannot agree with one on \(s+v\) for a nonzero translate \(v\) in that same strip. A relabeling of score states does not identify these roots or their row populations.

The old [CP50 complete-record labels](support-native-fixed-carry-literal-two-port-fibres.md) have a different physical incidence. There are two disjoint forward source chords \((x,y),(u,v)\) and two forward target chords \((A,V),(W,B)\), with second scores \(-G,-D\) at the old native prime. Set \(k=u-v,\ s=W-B,\ U_f=f(u)-f(W),\ V_f=f(v)-f(B)\). Then
\[
H=(G-D)\left(1+\frac{A-x}{j-r}+\frac{W-u}{k-s}\right),\qquad
Q=\theta((x,y),(A,V))\,\theta((B,W),(v,u))
 =\frac{G V_f}{D U_f}\theta_1\theta_2 .
\tag{2}
\]
In particular the first CP50 additive fraction has \(A-x\), not the target gap \(r\) of (1). The literal second port in (2) is not the forward second port. Even if a separate physical construction aligned the first ports, the missing group correction is
\[
\left(H-\zeta_1,\ Q/\theta_1\right)
\]
on the **same** actual cell. A discrete derivative of (1) fixes only one factor of the derivative of (2). The upper score translation is \(f(A')+f(W')-f(A)-f(W)\), which does not give the first chord score increment \(D'-D\). A genuine two-port symbolic Jacobian rank certificate can check independence of additional coordinates; it is not a supply of their concentration.

In main the common derivative is \(\partial_dF_{e_0}(s)=\partial_dF_f(s+v)\), with many \(v\). The old relative fourth trace instead evaluates its two physical sources at exactly the same two targets under (2), retaining the original weights in all cells. No proof here transports a lower to that trace.

## 2. A simultaneous two-center obstruction over the actual prime fields

Use \(f(X)=X^3\), \(q>3,\ q\equiv 2\pmod3\), and take the fixed source chords \(c_0=(1,2),c_1=(3,4)\) in \(\mathbf F_q^2\). For every sufficiently large such \(q\), there exist a common \(\beta=(b,m)\in\mathbf F_q\times\mathbf F_q^\times\) with \(b\ne0,\ m\ne1\), and a common \(v\in\mathbf F_q^\times\), with the following properties. Each center has \(\gg q\) pairs of four-root residue records
\[
(a,c;\,z,w),\quad (a',c';\,z',w')
\]
on which (1) in the port \((a,c)\) has derivative \(\beta\). Record upper and lower scores are \(f(a)+f(z),f(c)+f(w)\). The two scores of every record agree modulo \(q\). Across each arrow the upper score displacement modulo \(q\) is \(v\). All records on the two shores, and the two centers after their own completion to four roots, can be made mutually root-private even after identifying every residue with its negative. All their native \(q\) score columns can be made distinct.

### Noncritical active chords and two-center phase energy

For each center, restrict \((a,c)\) to the open locus on which (1) has nonzero required factors and nonzero Jacobian \(\partial(\zeta,\theta)/\partial(a,c)\). This removes \(O(q)\) chords: the cleared equations have bounded degree, and the exact Jacobians at \((a,c)=(6,9)\) in the order \((a,c)\) are
\[
\frac{250528050}{80143},\qquad \frac{186390}{259},
\]
respectively. This works outside finitely many \(q\). The restrictions \(a,c\ne0,\ a\ne\pm c\) and no signed equality with a center endpoint also remove only \(O(q)\). Each regular phase value has \(O(1)\) active chords, by the bounded-degree isolated fibre count for the two cleared equations: at a point of this open locus the two fibre equations have independent differentials. Write \(w_i\) for the resulting active-chord counts in \(G_q=\mathbf F_q\times\mathbf F_q^\times\); thus \(w_i\le B\) absolutely and \(\sum w_i\asymp q^2\).

Let \(r_i(\beta)=\sum_y w_i(y)w_i(\beta y)\) count the active pairs with derivative \(\beta\). Abelian group orthogonality, or regrouping equal differences, gives
\[
\sum_\beta r_0(\beta)r_1(\beta)
  =\sum_\gamma \left(\sum_y w_0(y)w_1(\gamma y)\right)^2
 \ \ge\ \frac{(\sum w_0)^2(\sum w_1)^2}{|G_q|}
 \ \gg q^6.
\tag{3}
\]
Every individual count is \(O(q^2)\). Across all \(\beta\), active pairs with any signed repeated root have \(O(q^3)\) total multiplicity, simply by fixing a signed coincidence among four coordinates. Deleting them costs \(O(q^5)\) in (3), as does deleting the \(O(q)\) phase differences with \(b=0\) or \(m=1\). One remaining common \(\beta\) has \(\gg q^2\) active pairs at **each** center.

Fix this \(\beta\). For each active pair exclude at most four \(v\) of the form \(f(x')-f(x)\) with \(x'\in\{a',c'\}\), \(x\in\{a,c\}\). Averaging the rejected proportions over nonzero \(v\) chooses a single \(v\) with an \(O(q^{-1})\) proportion lost at both centers. The choice of \(v\) is made before completing or choosing any individual surviving edge.

### Completing in the same canonical CRT residue direction

Choose an independent inert prime \(p\ge q\), \(p\ne q\). Fix two nonzero distinct prime-\(p\) score rows \(i,i'\). For a native \(q\) column \(C\), let \(\rho(C)\) be the unique integer in \([0,pq)\) in residues \(i\bmod p,\ C\bmod q\). For fixed \(v\), the difference \(\rho(C+v)-\rho(C)\) has at most two possible values differing by \(pq\). Fix a sector of \(\ge q/2\) columns on which it is constant, denoted \(\Delta\rho\ne0\).

For any surviving active edge, choose \(C\) in that sector, and complete by
\[
\begin{array}{ll}
f(z)=C-f(a),&f(w)=C-f(c),\\
f(z')=C+v-f(a'),&f(w')=C+v-f(c').
\end{array}
\tag{4}
\]
All four are uniquely defined in \(\mathbf F_q\) because cubing is bijective. Two complementary roots could agree identically in \(C\) only in the cases excluded when choosing \(v\), or if the active roots already agreed in a record. Each opposite-sign collision among complementary roots determines at most one \(C\), since \(q>2\); equality with any prescribed signed root also forbids at most two \(C\). At each greedy step with \(L\) previously used edge pairs, old columns and old roots therefore forbid only \(O(L+1)\) choices of \(C\). The active edge pool at either center loses \(O(q)\) candidates for each prescribed signed root in any of the four positions: fix that root, choose its one same-port mate, and read the opposite phase value from \(\beta\); that opposite regular fibre has \(O(1)\) possibilities. Thus all previous active/complementary roots exclude \(O((L+1)q)\) candidate active pairs. Start by completing both center records at two fresh columns, and greedily alternate between the two original pools. The \(\gg q^2\) starting counts permit \(\gg q\) total steps, with all the flags just stated, on each shore.

One can simultaneously realize the rows \(i,i'\) at \(p\) with full signed root injection. In each record independently choose the residues of \(a,c\) modulo \(p\); cubing bijective then uniquely determines the residues of \(z,w\) from the two \(p\) sums. Each earlier signed root and each within-pair alias forbids \(O(1)\) choices of the next free endpoint. Taking a sufficiently small absolute constant in the number of greedy steps leaves choices, since \(p\ge q\). Thus independently specified residues lift to positive distinct integer roots below \(pq\) by CRT. These integer roots satisfy the actual modular two-row conditions, the native \(q\) one-port derivative and the common canonical \(\Delta\rho\). **They need not have a common exact integer \(h=f(a)+f(z)-f(c)-f(w)\), and they need not share the exact upper score displacement \(U_*=\Delta\rho+pq\Delta L\).** This is a strength of the obstruction within residue geometry, not an example on the exact strip to which main's terminal question applies. It shows why a proof working solely with the two-center, regular \(q\)-geometry and the retained \(p,q\) residue rows cannot establish a fixed-power deficit. It does not price the true characteristic-zero carrier.

## 3. Exact loss of four phase arguments under the diagonal Mellin projection

For \(f(X)=X^3\), use \(p=743,\ q=173\), and the following forward orders \((x,y;u,v)\):
\[
(87,72;11,42),\qquad (115,91;39,85),\qquad (80,67;21,20).
\]
All three records have **the same exact integer** carry \(f(x)-f(y)+f(u)-f(v)=212498=286p\), prime to \(q\). Their exact upper scores \(f(x)+f(u)\) are \(659834,1580194,521261\). The two differences from the first are \(-920360,138573\) in source-minus-target order, both nonzero multiples of \(q\) and nonzero modulo \(p\). All 12 physical roots are distinct up to sign at both primes. Use the same first record as source in (2); direct phase evaluation in the true second reverse order gives
\[
\begin{array}{c|cc|cccc}
& H&Q&\lambda_+&\mu_+&\lambda_-&\mu_-\\\hline
1&143&515&63&353&328&434\\
2&143&515&374&325&364&116 .
\end{array}
\]
In particular even the first independent argument differs on two real atoms with the same \(H,Q\). For a **single same** \(\chi\), \(\chi(Q)=\chi(\lambda_+\lambda_-)\overline{\chi(\mu_+\mu_-)}\), as it must. Arbitrary independent tests on the four phase arguments cannot all factor pointwise through that diagonal Mellin coordinate and \(H\). This is an information loss, not a claim that no separate positive-to-signed argument can compress the actual aggregate. No weight equality of these two atoms is asserted.

[Exact regression](../experiments/check_support_native_one_port_derivative_residue_no_go.js) tests the true three-record fixture and two CRT-residue models. The models use positive integer lifts and BigInt exact carries. They explicitly report distinct exact levels and exact translations, rather than silently replacing them by congruences.
