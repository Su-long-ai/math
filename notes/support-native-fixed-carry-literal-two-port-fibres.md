# Constant full two-port fibre on the actual fixed-carry CP50 source

**Result.** At the root-count-scale first-prime bank, the full **literal** signed record-block labels \((H,Q)\) have at most 495 target residue lifts once the complete source record and the target's actual alternate score plane are fixed, after three explicit algebraic source cuts. The cuts and ordinary port chart failures cost only the already payable fifth-scale positive mass on the actual globally clean supports. This addresses a gap in the inference of [C04 CP50](https://github.com/Su-long-ai/math/commit/aed0ef9b): a full source record fixes two source ports but not either target port, so a known single-port point fibre did **not** imply the claimed full record fibre. Correctly using both alternate score equations closes that inference. This is different from the [shared-\(h\) transposed graph theorem](support-native-shared-translate-signed-fibres.md). Scalar eighth is **not** claimed closed.

## 1. Literal record phases and residue model

Let \(f(X)=X^3+\kappa X\), \(p>3\), \(p\equiv2\bmod3\), and take two actual records at equal nonzero integer carry \(t_0\), \(p\mid t_0\). Write the forward source chords \((x,y),(u,v)\) and target chords \((A,V),(W,B)\), so that their residues satisfy
\[
 f(x)+f(u)=f(y)+f(v),\qquad f(A)+f(W)=f(V)+f(B)=C.            \tag{1}
\]
The target plane \(C\) really is fixed. There is no assertion that the \(q\)-score column used after a second mark has been fixed too.

Use \(j=x-y,k=u-v,q_1=A-V,q_2=W-B,G=f(x)-f(y),D=f(A)-f(V)\); \(G,D\ne0\) on the old clean chart. The second forward scores are \(-G,-D\) mod \(p\). The signed block uses \(((x,y),(A,V))\) and \(((B,W),(v,u))\), i.e. the second **opposite** ordered leg. Let \(\theta_1,\theta_2\) denote the two forward quotient phases with \(R(a,b)=a^2+ab+b^2+\kappa\) as in the [literal crossing audit](support-c08-cross-partition-phase-transport.md). Set \(U_f=f(u)-f(W),V_f=f(v)-f(B)\). Exact transfer, with the row gauge retained, gives in the residue field
\[
\begin{split}
 H &=(G-D)\left[1+\frac{A-x}{j-q_1}+\frac{W-u}{k-q_2}\right],\\
 Q &=\frac{G}{D}\frac{V_f}{U_f}\,\theta_1\theta_2 .             \tag{2}
\end{split}
\]
In particular the score factor is \(G/D\), not \(D/G\). To see the signs, reversing the source and target chords gives \(\theta(d,c)=-(G_c/G_d)\theta(c,d)\); reversing the endpoints of both chords gives \(\theta(\bar c,\bar d)=-(V_f/U_f)\theta(c,d)\) with the corresponding physical cross scores. Applied to the actual second ordered edge these two negatives multiply. For the additive side, source/target exchange changes graph voltage by a sign, and reversing both chord orientations adds the active edge level. The two forward active levels are opposite; this yields the first equation of (2). Equivalently, writing \(\alpha=A-x,\beta=V-y,\gamma=W-u,\delta=B-v\), its bracket is \((\beta\delta-\alpha\gamma)/[(j-q_1)(k-q_2)]\).

Exchange the **two whole old records** rather than their four raw roots separately. This negates \(H\) and multiplies \(Q\) precisely by \(GD'/(DG')\), where \(G',D'\) are the scores of their original reverse second chords. By (1) these equal \(G,D\) mod \(p\), respectively, so the literal reversed label is \((-H,Q)\). Thus an outgoing target fibre bound also bounds the incoming source fibre at fixed source plane.

## 2. Pole analysis of a common fibre

Fix a complete source, \(C\), and \(H_*,Q_*\in\mathbb F_p\) with \(Q_*\ne0\). Work in the algebraic closure. If a live common fibre curve exists, choose a pole of a varying coordinate of its completion. When \(A\) tends to infinity, \(W=\rho A+O(A^{-1})\), \(\rho^3=-1\) follows from (1); similarly \(B=\sigma V+O(V^{-1})\) when \(V\) tends to infinity. A pole of \(W\) or \(B\) corresponds to one of \(A,V\) by the score equations. If one of \(A,V\) dominates the other in pole order (including if the other is bounded), the bracket defining \(H\) tends to \(-1\) when \(A\) dominates and to \(1\) when \(V\) dominates; meanwhile \(G-D\) has a cubic pole. Thus
\[
 V/A\longrightarrow\lambda\ne0,\qquad
 \lambda'=\sigma\lambda/\rho=\lim B/W.
\]
The ratio \(V_f/U_f\) in (2) then tends to the unit \((\lambda')^3\).

* If neither slope is parallel (\(\lambda,\lambda'\ne1\)) and \(\lambda^3\ne1\), then each phase has a pole of order two in its target's root scale. This uses the leading nonzero \(R(A,V)/A^2=1+\lambda+\lambda^2\), with the leading quotient denominator proportional to \(\lambda^2-\lambda\); component \(\lambda'\) is the same. Meanwhile \(D\) has order three. Hence \(Q\) has a pole, not a fixed finite value.
* If just one of \(\lambda,\lambda'\) equals \(1\), its gap is sublinear and its \(r/(j-q)\) term in \(H\)'s bracket has a pole; the other term is bounded. A finite \(H\) then implies \(D\to G\ne0\). The parallel gap goes to zero to order \(A^{-2}\); the other slope is a nontrivial cube root, with offset \(O(A^{-1})\). The parallel phase has order at least three (numerator degree five, the order-three denominator term cancels) and the other has order one. Thus \(Q\) again has a pole.
* If both slopes are \(1\), then \(q_2=\rho q_1+O(A^{-1})\). If \(q_1\) diverges sublinearly, the bracket in \(H\) is asymptotic to \(-2A/q_1\), \(D\sim3A^2q_1\), and \(H\) has a pole. If \(q_1\) is bounded, both parallel phases have pole order at least three, while \(D=O(A^2)\); \(Q\) has a pole whatever the bounded candidate gap.
* The remaining slopes are both nontrivial cube roots. Put \(\beta=V-\lambda A=o(A)\); the other offset \(B-\lambda'W=\sigma\beta+O(A^{-1})\). If \(\beta\to0\), both phases have exactly a simple pole since \(R(A,V)=o(A)\) in the primitive branch and the term \(-Gq_1\) has a nonzero order-one leading coefficient. Then \(D=o(A^2)\), so \(Q\) has a pole. For \(\beta\) unbounded or tending to a nonzero constant, \(D\sim-3\lambda^2 A^2\beta\), so finite \(H\) first forces
\[
  1-\frac1{1-\lambda}-\frac1{1-\lambda'}=0
   \quad\Longrightarrow\quad \lambda'=\lambda^2,\quad \sigma=\lambda\rho.
\]
Writing \(X=1-\lambda\), the additive bracket's next term is
\[
 \frac1{A X^2}\left[y-\lambda x+
                  \frac{\lambda^2}{\rho}(v-\lambda^2u)-2\beta\right]
  +O\bigl((1+\beta^2)/A^2\bigr).
\]
An unbounded \(\beta=o(A)\) again makes \(H\) diverge. Thus the only possible branch has the finite nonzero offset
\[
      \beta\longrightarrow \beta_0=
      \tfrac12\left[y-\lambda x+(\lambda^2/\rho)(v-\lambda^2u)\right].
\]
The two leading forward phases here are
\[
 \frac{A}{j\lambda}\left(1-\frac{\lambda j^2\beta_0}G\right),
 \qquad
 \frac{\rho A}{k\lambda^2}\left(1+\frac{\rho k^2\beta_0}G\right).
\]
If either leading coefficient vanishes, then \(Q\to0\), not \(Q_*\). Otherwise (2) forces
\[
 \boxed{Q_*=
 -\frac{\rho G}{3\lambda^2jk\beta_0}
 \left(1-\frac{\lambda j^2\beta_0}G\right)
 \left(1+\frac{\rho k^2\beta_0}G\right).}                       \tag{3}
\]

All pole estimates use only \(p>3\), the live source/target chart and (1), not a presumed smoothness of either individual target plane curve.

## 3. Three honest source cuts rule out (3) over the original residue field

Since \(p\equiv2\bmod3\), the two primitive roots are conjugate over \(\mathbb F_p\). Write \(\rho=-\lambda^r,\ r=0,1,2\), \(T=2\beta_0\), and
\[
\begin{split}
 N_r&=-\rho(2G-\lambda j^2 T)(2G+\rho k^2T),\\
 D_r&=6\lambda^2 j k G T.
\end{split}
\]
Thus the candidate (3) is \(N_r/D_r\). It can be in \(\mathbb F_p\) only if \(N_r\bar D_r-\bar N_r D_r=0\), where the bar sends \(\lambda\) to \(\lambda^2\). This anti-invariant has the form \(P_r(x,y,u,v)(1+2\lambda)\), a polynomial expression with integral fixed-degree coefficients (after the standard affine normalization of the original cubic). We exclude the three source masks \(P_r=0\).

These exclusions are **genuinely proper** on the residue level hypersurface (1), uniformly for all \(\kappa\) and all but finitely many primes. The top homogeneous parts at \(\kappa=0\) can be evaluated on the true taxicab point
\[
 (x,y,u,v)=(12,9,1,10),\quad 12^3+1^3=9^3+10^3 .
\]
In the order \(r=0,1,2\), the values of the three top coefficients \(P_r\) are
\[
 -2550843461142,\qquad17638467268608,\qquad-11595654668070 .
\]
They are nonzero; their computations are provided in the regression. The same top parts occur for any \(\kappa\). The original level polynomial is absolutely irreducible: its top homogeneous cubic \(x^3+u^3-y^3-v^3\) is a smooth projective hypersurface in characteristic \(>3\), hence irreducible, and any factorization of the inhomogeneous polynomial would factor its top homogeneous part. If \(P_r\) vanished identically on that hypersurface, its top homogeneous part would be divisible by the top homogeneous cubic, contradicted by this evaluation outside finitely many primes. Hence each intersection has dimension at most two and bounded degree, and contains \(O(p^2)\) residue records (e.g. by bounded-degree projection). This applies also when the bad source cut has \(D_r=0\): the polynomial is an **over-removal**, not an illicit recovery of a division by zero.

After these cuts, (3) cannot occur for any \(H_*\), including \(H_*=0\). The other branches were excluded already. The two honest target plane equations have degree 3 each, the cleared graph voltage equation in (2) has degree at most 5, and the cleared literal directed \(\theta_1\theta(\bar d_2,\bar c_2)\) equation has degree at most 11 (degrees \((5,3)\) and \((6,7)\) for the two unreduced numerator/denominator pairs). Thus the isolated-intersection bound gives
\[
 \boxed{3\cdot3\cdot5\cdot11=495}
\]
physical residue targets per fixed full source and fixed alternate score plane, in both directions. This bound has no parameter depending on the source, target plane, score level or height.

## 4. What the original clean bank and its weights actually buy

Use the [frozen globally injective supports](https://github.com/Su-long-ai/math/commit/2fd3d0c8), first at \(p\). There is at most one true physical root for each residue, and at most one for each cubic residue on this support. The two signed injectivity conditions also give nonzero cross-root and cross-score differences between distinct physical roots. At \(p\asymp n\), each cut in §3 removes at most \(O(n^2)\) original records in total over their exact nonzero \(t_0\), because all lie on the same mod-\(p\) score level and are contained in the one global \(A_p\). For each removed record there are at most \(D_0 n^2\) genuine partner records at its literal \(t_0\), where \(D_0=M^{o(1)}\) is the exact binary pair-sum or difference bound. This costs \(n^{5+o(1)}\) across all \(p\). Keeping a second prime mark does not inflate this count: a physical octuple with \(h\ne0\) can attach only \(M^{o(1)}\) primes \(q\asymp n\) dividing that integer.

The ordinary chart failures for each of the two ports also cost \(n^{5+o(1)}\), without hypothetical chart density. Fix an entire source record. Choose the first end \(A\) of an unknown target chord. For fixed \(A\) any failing gap \(j-q_1\), failing active level \(G-D\), failing \(\theta\) numerator bracket \(j^2R(A,V)-Gq_1\) or failing quotient denominator has boundedly many possible \(V\)'s mod \(p\): the first is linear, the second cubic, the bracket quadratic with leading coefficient \(j^2\), and the remaining denominator quadratic with leading coefficient \(A-x\ne0\). The other factors are nonzero already by actual eight-root/score privacy mod \(p\). The same argument in the other directed port works by the explicit nonzero reversal gauge. A chosen target chord and the exact \(t_0\) leave only a binary cubic-difference fibre \(D_0\) for the remaining chord. Thus each source has \(O(D_0 n)\) chart-bad neighbors, and each \(p\) has at most \(O(n^3)\) actual original records (\(p\mid t_0\) fixes the fourth residue cubic score after choosing three roots). The stated global loss follows. These removals are legitimate on the actual positive supplier before making any signed lower claim.

For a fixed \((p,t_0,C,D)\) plane product on this source, graphs of a single literal label have both degrees at most 495. In particular on the \(p\)-only private fans, the [CP50 matching-cover inequality](https://github.com/Su-long-ai/math/commit/aed0ef9b) now applies with its requested hypotheses: re-splitting by chart-failure density costs only the removable fifth-scale exception, and the originally padded weights \(1/H_g=n^{-1+o(1)}\) were already assigned at the beginning. This does **not** prove that imposing a specific shared \(q\)-score column on all private alternatives preserves polynomial fan sizes; the two-prime support theorem specifically distinguishes that further requirement.

One can even merge the at most \(p\) alternate score planes without freezing a new Fourier label. For a fixed \(p,t_0\), let \(N_{p,t_0}\) be the actual record count. The fixed-label bipartite graph on all retained records has degree \(O(p)\). Therefore its \((H,Q)\)-collision norm with the exact old padded product weights, denoted \(R_{p,t_0}\), obeys
\[
  \sum_{H,Q}|R_{p,t_0}(H,Q)|^2
      \ll n^{-4+o(1)}p\,N_{p,t_0}^{3}.                          \tag{4}
\]
Indeed a label is a cover of \(O(p)\) matchings, each charged at most \(n^{-2+o(1)}N_{p,t_0}\), and total weight is at most \(n^{-2+o(1)}N_{p,t_0}^2\). Arbitrary signed entries bounded by the original positive weights obey the same upper. Since \(\sum_{p,t_0}N_{p,t_0}\ll n^{4+o(1)}\), the layers with \(N_{p,t_0}\ll n^{1+\delta/2}\) cannot supply a super-fifth lower \(S=\sum_{p,t_0}N_{p,t_0}^2\gg n^{5+\delta-o(1)}\). Thus (4) saves a polynomial factor relative to the squared full weighted mass on the genuine heavy \(t_0\) carrier. In global form,
\[
 \sum_{p,t_0,H,Q}|R_{p,t_0}(H,Q)|^2
 \ll n^{-3+o(1)}\sum_{p,t_0}N_{p,t_0}^3
 \ll n^{-1+o(1)} S ,
\]
using \(N_{p,t_0}\le D_0 n^2\). If a proof inserts outer \(n^{-4}\) into the record-atom coefficient, this last squared norm carries its square \(n^{-8}\). The associated ordinary and joint labelled Parseval identities take the same real variable \(\alpha\) with \(e(\alpha t_0)\) prior to matching exact \(t_0\), and do not pay an invented target-plane character.

This is an actual native all-\(t_0\) **labelled norm bound**, not an upper of \(S\) by itself. The present argument does not identify the exact signed lower against this norm, the relevant nonprincipal axes, or any cost of crossing to a different spectral form.

## 5. A genuine obstruction to putting this modulation in the one-cell CRT entry

The physically switched \(p,q\) quotient can be combined into an exact CRT **edge** label, but cannot in general be represented as the additive/multiplicative curl of a single score-cell phase in [the one integer-Fourier Schatten-fourth matrix](https://github.com/Su-long-ai/math/commit/aef74d3019e4582d40a6455ed0a7339c99fe4ea7). On two fixed actual score rows and three shared columns with the same literal \(h\), every entry-wise modulation has \(H_{12}+H_{23}=H_{13}\) and \(Q_{12}Q_{23}=Q_{13}\); these conditions are invariant under vertex gauges.

Use the genuine dual-prime three-vertex example in the [shared-translate note](support-native-shared-translate-signed-fibres.md), \(p=47,q=83,h=-75530\), exact descending scores \(17792,4914,637\), and three live directed \(t_{ij}>0\). The three labels modulo \(p\) in order \(12,13,23\) are
\[
 (4,4),\quad(30,12),\quad(3,23).
\]
Thus \(4+3\ne30\) and \(4\cdot23\equiv45\ne12\bmod47\). In particular an exact simultaneous CRT cell modulation is impossible on these physical cells, since even its \(p\)-component fails. A vertex gauge or switching one whole orientation does not repair the triangle. This does not preclude an actual two-port or cross-column edge operator with the phase; it specifically rules out obtaining it as a free one-cell twist of the original integer lift.

[Regression](../experiments/check_support_native_fixed_carry_two_port_fibre.js): exact symbolic taxicab anti-conjugate coefficients, 418675 live pure/nonpure residue comparisons (5135 at actual graph voltage zero, observed maximum full fixed-plane fibre 7), the correct literal reversal and gauge, and the three exact dual-prime cells above. The finite sweep checks identities and scope, not the theoretical constant or the global scalar conclusion.


[Independent finite Laurent stress](../experiments/check_support_native_fixed_carry_primitive_limit.js): form the two target score-plane points by recursive coefficient solution over \(\mathbb F_{p^2}((1/A))\), compute the direct three-degree cubic chord quotients of the two true directed ports, and compare their leading phase and bounded graph voltage against (3) at the computed finite nonzero \(\beta_0\). This is independent of the finite-target sweep and does not assume that a finite rational limiting phase is itself a common fibre. In 54462 formal branches (three phases/infinity slopes for each primitive root, five small fields, and both pure and nonpure cubics), 54328 have nonzero leading phase, including 51076 with the limiting value genuinely outside \(\mathbb F_p\) and 3252 with a permitted field-valued limit. The remaining 134 cases have the expected actual zero limiting phase. The field-valued examples explain why the algebraic cut cannot simply be replaced by generic optimism.
