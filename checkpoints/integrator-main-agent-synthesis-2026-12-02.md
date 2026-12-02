# Integrator synthesis — 2026-12-02

**Main theorem status: OPEN.** The target remains
\[
E_8(P,A)\ll_{P,\varepsilon} M^\varepsilon |A|^5.
\]
The results below are structural reductions and proved local tools, not a proof of the unrestricted scalar eighth.

## 1. Maximal-excess geometry now available

Assume a counterexample band with
\[
E_8(P,A)=n^{5+\delta+o(1)},\qquad M\asymp n^2.
\]

A01's global-eighth row self-bootstrap and bad-cell argument give one genuine first-prime/exact-carry cell \((p,t)\), with \(p\asymp n^{2-o(1)}\), \(t\ne0\), \(p\mid t\), such that
\[
N_g\le n^{\delta/4+o(1)},\qquad
R_p(t)\ge n^{1+\delta/2-o(1)}.
\]
The same cell has endpoint-disjoint normalized cross-row energy at least
\[
E^{\rm disj}_{p,t}\ge n^{-2+\delta-o(1)},
\]
and its active-row graph has \(\gg n^{2+\delta-o(1)}\) row-pair edges. The union of all active derivative-potential rows is nevertheless at near-Sidon energy scale:
\[
E_+(Z_G)\ll \left(\sum_{g\in G}N_g\right)^2.
\]
Thus pairwise or aggregate additive concentration of the derivative-potential cloud is not the missing input.

A05 then performs additional **subpower** selections: nonresonant pair-sum points, common gcd factors \((g_0,h_0)\), one exact primitive determinant
\[
T=t/(g_0h_0),\qquad p\mid T,qquad
s_0a_0-r_0b_0=T,qquad p\nmid s_0r_0a_0b_0,
\]
and one of the three residue-borrow values. After these extra selections at least
\[
n^{1+\delta/4-o(1)}
\]
distinct score rows remain, all realizing one lifted-root shift
\[
V_p(x)+V_p(w)-V_p(y)-V_p(z)=(p\eta,K-\eta).
\]

There are two distinct graphs; do not conflate them:

- the active-row graph has \(\gg n^{2+\delta-o(1)}\) row-pair witnesses;
- the physical-root graph has at most \(n\) vertices and \(\gg n^{1+\delta/4-o(1)}\) colored edges.

After an explicit global \(n^{-o(1)}\) conflict-graph thinning to make the arithmetic edge colors proper, the fixed-conflict Janzer theorem gives
\[
\gg n^{1+\delta/4-o(1)}
\]
pairwise edge-disjoint fully rainbow bounded even cycles. Each cycle has distinct row colors and the established rainbow labels \((h,A,B,C,R,\Omega,N)\), with all physical roots distinct **within** that cycle. Cross-cycle vertex disjointness is not claimed. A further subpower thinning using the fixed-\((t,\Omega)\) fibre makes the packed family injective in integer \(\Omega\).

## 2. The carry phase is closed; the cofactor phase is live

For a physical root cycle,
\[
\sum_i(P(x_i)-P(x_{i+1}))=0
\]
forces
\[
\sum_i k_i=-p^{-1}\sum_i g_i.
\]
So a phase depending only on the carry sum is a cocycle and gives no independent cancellation.

A05's cofactor determinant
\[
\Omega=(x-y)q(z,w)-(z-w)q(x,y)
\]
is not a one-root coboundary: its mixed finite difference is
\[
a(2z+w-2x-y),
\]
which is not identically zero for a genuine cubic.

The new integrator bridge [cofactor/row-color Jacobi identity](../notes/integrator-cofactor-row-color-jacobi-bridge.md) gives, with
\[
j=x-y,\quad j'=z-w,\quad
q=q(x,y),\quad q'=q(z,w),\quad
t=jq-j'q',\quad \Omega=jq'-j'q,
\]
the exact identities
\[
t+\Omega=(j-j')(q+q'),\qquad
t-\Omega=(j+j')(q-q'),
\]
and
\[
g(j^2-j'^2)\equiv jj'\Omega\pmod p.
\]
On the genuine first-prime cell this yields
\[
\frac{\Omega}{g}
\equiv \frac{j}{j'}-\frac{j'}{j}\pmod p.
\]
Thus a fixed \(\Omega/g\) permits at most two gap ratios. This is a direction reduction, **not** yet a high-fibre bound or cancellation theorem. The Jacobi-type phase
\[
\chi(\Omega)\overline{\chi(g)}
\]
is now a concrete candidate for A01's cofactor-chirp / cycle-trace estimate.

A08's critical-height affine taxicab family is a sharp boundary for this coordinate: for its direction \((289,78,2809,2808)\), one has
\[
j_r\equiv211r,\qquad j'_r\equiv r\pmod p,
\]
so \(\Omega_r/g_r\equiv211-211^{-1}\) is constant across \(\gg n\) records, even though the row colors and the integer cofactor determinants are distinct. Thus a sublinear fixed-\(\Omega/g\) fibre theorem is false. The meaningful target is to exclude **superlinear** reuse or control the signed aggregate across many phase-ratio classes; distinct \((g,\Omega)\) labels alone do not supply cancellation. For a fixed \(\lambda\), each record belongs to one of at most two degree-two correspondences
\[
x-y-\alpha(z-w)=0,\qquad q(z,w)-\alpha q(x,y)=0\pmod p,
\quad \alpha-\alpha^{-1}=\lambda.
\]
With integer lifts \(j-\alpha j'=pu\), \(q'-\alpha q=pv\), the exact carry becomes \(t/p=uq-j'v\). A08 realizes this as a one-parameter affine orbit (\(\alpha=211\), \(u=-16103880\), \(v=-48810860280(918120p+37r)\)); it survives fixed-\(T\)/borrow selection at linear scale but gives a root-disjoint matching. The fixed-ratio correspondence alone gives only an \(O(n^2)\) bound, so the exact lift and the superlinear cycle structure must both be exploited. A08 also survives the common-gcd and borrow selections up to a divisor-function loss: \(g_0=\gcd(s,r)\) and \(h_0=\gcd(a,b)\) both divide its fixed \(t_0\), so one pair and one borrow retain \(n^{1-o(1)}\) records with a common \(T=t_0/(g_0h_0)\), \(p\mid T\), and a common lifted shift. The finite \(p=10007\) regression retains 17/100 records with \((g_0,h_0,\eta)=(1,1,0)\), all \(p\)-unit entries, pairwise distinct roots, and distinct \(g,\Omega\). This physical graph is a matching and has no cycle. Therefore fixed-\(T\)/common-lift incidence is sharp at linear scale; the superlinear rainbow-cycle packing is the additional structure that a closing argument must exploit. The exact A08 family is included in the updated regression.

## 3. Cross-workstream results and exact remaining interfaces

### A01 — signed dispersion

Proved: row self-bootstrap; fixed-translation character operator norm \(\le6\sqrt p\); fixed-switch cancellation; positive switching-frequency dispersion; and conditional edge-matrix operator bounds. The remaining obstruction is coherent signed alignment across many individually light exact switching frequencies \(\tau\). The all-switch modular kernel has a genuine constant-frequency mode of size \(p(p-1)\); fixed-\(\tau\) bounds cannot simply be summed. Preserve the exact lift Fourier variable before the \(\beta=0\) evaluation.

### A02 — resultant incidence

Proved: for a fixed outer pair, the generic arbitrary-level transition code
\[
(\beta,b,\Delta_\square R,W_\square)
\]
has absolute fibre at most eight. The fixed-level pair-sum plane equation has divisor-sized nonzero-norm fibres; the full zero-norm sector costs only \(M^{o(1)}n\). A superlinear bad level therefore forces superlinear nonresonant \((s,r)\)-support. Current target: a congruence-restricted determinant/incidence theorem for the fixed-\(T\), \(p\)-unit physical matrices supplied by A05.

### A03 — resultant trackers

Proved: for two distinct anchor chords, the pinned-resultant map \(\Phi_{C,D}:\mathbb A^2\to\mathbb A^2\) is dominant. A nonzero degree-\(d\) tracker can contain at most \(d\) complete score-row cubics; every other row contributes at most \(9d\) points. The row image curves have degree at most nine, and any one such image curve is shared by at most nine row colors. This is an inverse test for a proposed common tracker; no theorem yet extracts one from the whole fan.

### A04 — defect graph

The full cubic-modulus residue projector has a \(K^{1/2+o(1)}\) large-sieve loss, leaving an explicit \(n^{1-\delta}\)-scale gap on the rich triangle family. The highest-yield arithmetic successor is a shifted-intersection estimate for three prime-cube sets using the **same large-prime variable**, rather than treating the lifted modulus as a full interval.

### A05 — deterministic core

The maximal-band primary route is now the one-carry/tiny-row/fixed-\(T\) family above, not the older fixed-row multi-carry branch. Main residual: either the fixed-\(T\) physical primitive-matrix incidence problem or a row-normalized cofactor-chirp/cycle-trace estimate retaining \(1/N_g\), exact integer lifts, and actual physical coefficients.

### A06 — anisotropic rank three

New partial arithmetic closures: the split one-place elliptic \(r=2\) branch has a forced square-pitch progression, and the split mixed \(r=3\) branch cannot lose its \(x^3\) coefficient. Small-numerator \(r=2\), the \(b\le2u\) mixed \(r=3\) range, ramified elliptic patterns, and global weight-15/18 coverage remain open.

### A07 — generic fixed level

For pure cubes, the common triangle conductor is the physical three-root gcd up to a factor two:
\[
G_\Delta\mid J_\Delta\mid2G_\Delta.
\]
There is no separate non-star conductor entropy. The remaining target is same-modulus coupling between three zero-class roots, the missing-root cubic-unit class modulo \(G^3\), and the fixed cubic completion. The A04 large-sieve estimate alone is too weak on the rich family.

### A08 — counterexample lab

The critical-height affine model reaches linear active-row support and classifies its synchronous nonzero levels; it does not reach the superlinear maximal-band threshold. Any genuine zero-mode obstruction must be asynchronous/multi-parameter or use a different physical root architecture.

### A09 — external tools

The hereditary weighted surface-energy upgrade is complete on the rich fan: actual conditional weights have \(n^{4-o(1)}\) effective exact transition differences, including A02's four-coordinate code. The remaining target is a signed **cross-code** theorem coupling the near-injective prime-triple code and the near-injective weighted transition code before taking absolute values. More positive-energy upgrades are not the next step.


## 4. Exact two-transition code on the physical rainbow cycle

A new integrator note [exact two-transition cycle code](../notes/integrator-two-transition-cycle-code.md) combines A03's transition sum, A04's quotient-lift covariance, A05's physical cycle, and B02's exact second digit.

For each A05 edge \(r_i=(X_i,X_{i+1},c_i,d_i)\), set
\[
u_i=P(X_{i+1})-P(d_i),\quad
v_i=P(X_i)-P(c_i),\quad
\Sigma_i=u_i+v_i.
\]
Then \(v_i-u_i=t\), so \(\Sigma_i\) is the exact midpoint code of two cross-transition scores in the same residue row \(\rho_i\). Writing
\[
u_i=\widetilde\rho_i+pk_i,\qquad
v_i=\widetilde\rho_i+pk_i',
\]
gives
\[
k_i'-k_i=t/p,\qquad
\Sigma_i=2\widetilde\rho_i+p(k_i+k_i').
\]
This is the precise same-row fixed-lag atom seen by A04. The cross-transition row \(\rho_i\) is distinct from the original first-prime row \(g_i\), and A05's tiny-row cap does not automatically transfer to it.

For consecutive edges, the shared physical root gives the exact identity
\[
2(P(d_i)-P(c_{i+1}))
=\Sigma_{i+1}-\Sigma_i+t_i+t_{i+1}.
\]
After trimming finitely many small roots, \(P\) is injective on the retained positive support, so the exact companion difference is nonzero and a fixed \((\Sigma_i,\Sigma_{i+1})\) has \(M^{o(1)}\) two-edge completions. Its residue may nevertheless vanish modulo \(p\): adjacent cross-transition rows can repeat, and paying this two-edge zero-residue branch is still open. A single-edge cross-transition row \(\rho_i=0\) costs only \(O(M^{o(1)}n(1+M/p))\) records and can be deleted.

The next main-agent target is now sharper: a weighted fixed-lag same-row transition estimate on the actual cycle-selected edges, preserving the midpoint lift, the original \(1/N_g\) weights, and the physical rank-one coefficients. This remains OPEN; no scalar-eighth closure is claimed.

## 5. Main-agent priority

1. **Two-transition cycle operator:** prove a weighted fixed-lag estimate for the same-row cross-transition pairs \(B_{\rho,\rho}(t/p)\), retaining the exact midpoint \(\theta\), original \(1/N_g\) normalization, and physical rank-one coefficients. Do not assume the cross-transition rows inherit A05's tiny-row cap.
2. **Exact-lift/holonomy coupling:** combine B01's phase-or-lift dichotomy, B02's \(t/p=UQ-JV\), and B04's same-cycle conic holonomy using the same physical roots and exact \(\Sigma_i\) labels.
3. **Fixed-\(T\) arithmetic:** continue the primitive-matrix incidence route in parallel, with A08's common-\((p,t,T,\eta)\) linear matching as the sharp boundary and superlinear cycle-rich families as the target.
4. **Cross-code zero mode:** combine A01's exact-\(\tau\) obstruction, A02's four-coordinate transition code, A03's bounded-degree tracker inverse, and A09's weighted surface dispersion before absolute values.
5. Use A08/B08 for asynchronous and multi-parameter countermodels; use A04/A07 only where their same-prime/same-modulus hypotheses match the same physical records.

Do not restart: carry-only cycle phases; arbitrary-\(A\) rank-one chirp bounds; abstract BSG/mutual-Sidon alone; support-only \(R_p(t)\) energy; more positive-energy upgrades; affine-lane coefficient searches; raw resultant gcd/quotient cuts; or a generic large sieve that loses the same-large-prime coupling.

## 6. Verification and integration state

- Latest branch CI: A01 run 78 PASS; A02 run 2 PASS; A03 run 10 PASS on its current head; A07 run 32 PASS on its current head.
- Independent checks in this integrator pass: A05 carry/cofactor phase identities PASS; A03 affine-tracker finite-field regression PASS; A07 large-sieve exponent audit PASS; new cofactor/row-color Jacobi regression PASS.
- A04/A05/A06/A08/A09 remain active and have durable branch logs; no workstream is closed.
- The nine research branches are not yet PR-integrated and have diverged independently from main. Do not merge them wholesale. Integrate proved statements selectively through this global checkpoint and review any code/experiment changes before merging.

## 7. Immediate next action

The integrator has added:
- [cofactor/row-color Jacobi bridge](../notes/integrator-cofactor-row-color-jacobi-bridge.md)
- [its exact regression](../experiments/integrator_cofactor_row_color_jacobi_checks.py)

Push this bridge into A01/A02/A03/A05/A09 through their issue threads, and make the next research pass test whether high reuse of \(\Omega/g\) forces a bounded-degree tracker or a rigid fixed-\(T\) matrix family. No cancellation is to be claimed until the signed estimate is proved.


## 8. Latest branch catch-up and new integrator result

Since the previous main synthesis, B04 advanced to commit e6a2d6cdde9e731edc3c41abf85726adfe81a051: the projective infinite-tangent chart is now included in its rooted Jacobi fibre bound. The tangent-refined color \((\Omega/g,\ell)\) has subpower rooted fibres on both finite and infinite tangent charts; cycle return-map jets remain open.

B10 advanced to commit c0cb7d9c42f6fd9197240d3d253d68c91044d158 and added checkpoint 05. Its \(p=1009\), order-28 multiplicative subgroup supports four high-height root-disjoint pure-cube \(C_7\)'s in a group-like identity component, with rainbow row colors and \(\Omega\). But the seven exact edge levels \(t_i\) and primitive determinants \(T_i\) are pairwise distinct, and an exhaustive \(2^{21}\) one-extra-lift search cannot make the cycle common-exact-\(t\). This is a mandatory modular negative control, not an A05 counterexample.

B02's current branch head is 64e6eb6239bb2b1845fd4bd48e7775b2e57ae7f4; its current script includes the infinite positive-root depth-one family, fixed-direction normal form, and Jacobi-phase/\(\Omega\) regression. The current branch script was independently executed in this turn and exited 0 (8.64 s).

### New proved integrator lemma — proper cross-transition row coloring

The two-transition cycle note now proves that, after deleting the already-paid \(\rho=0\) sector, a fixed physical root and a fixed nonzero cross-transition row \(\rho\) have only \(M^{o(1)}\) records in one exact \((p,t)\) cell when \(p\asymp M\). The proof combines the at-most-three roots of one cubic congruence with the divisor bound for a fixed nonzero cubic difference.

Greedy thinning therefore retains the full \(n^{1+\gamma-o(1)}\) edge exponent while ensuring that any two retained records sharing any physical root have different \(\rho\). Every retained simple A05 cycle is properly \(\rho\)-edge-coloured. It is not globally rainbow: disjoint same-row records remain possible.

Durable:
- notes/integrator-two-transition-cycle-code.md §7–8
- experiments/integrator_adjacent_cross_transition_row_checks.py

The remaining same-row operator \(B_{\rho,\rho}(t/p)\) is now a root-disjoint-pair problem; the original \(1/N_g\) normalization, exact midpoint \(\Sigma\), and common \((p,t,T,\eta)\) provenance must still be retained. No scalar-eighth closure is claimed.


### Janzer upgrade — each packed cycle is rainbow in the cross-transition row

The previous proper-color statement can be strengthened. After the same-\(\rho\)/shared-root independent-set thinning, equality of \(\rho\) is a global forbidden-edge relation whose local parameter at each graph vertex is at most one. The conflict version of Janzer's even-cycle theorem cited in A05 therefore permits adding \(\rho\) to the existing palette: each extracted cycle is globally rainbow in \(\rho\). Repeating after deleting its graph edges gives an edge-disjoint packing with this extra rainbow property. Same-\(\rho\) pairs can remain only across different cycles, and are root-disjoint.

This uses the forbidden-relation formulation in A05's heavy-fibre rainbow-cycle note, not merely the elementary fact that the retained graph is properly edge-coloured.


## 9. Catch-up of the latest auxiliary branches

The latest auxiliary commits after the prior synthesis were reviewed and their scope is now pinned:

- **B03 — moving exceptional locus (d53b7cb):** for \(K\ne0\), the moving discriminant-zero locus is a geometrically irreducible genus-two curve; every rational branch is an explicit affine line. Its reciprocal switch is injective except for at most four constant-\(\beta\) branches. The exact transition sum is a genuine cubic along every branch, giving at most three radii per prescribed residue and the slice bound \(21n\) for fixed \(\Sigma\bmod p\). With prescribed reciprocal lists, the root-supported count is \(2\sum_{W,\alpha}|\mathcal B_{W,\alpha}|+7n\). The simultaneous Fermat-cubic projective height \(H_{\mathcal E}(\mu,\nu)\gg p^{1/3}\) is proved, but the transfer to B01's actual primitive-gap/window height is still OPEN; do not conflate these two heights.
- **B06 — normalized chord AP (f406415):** a supplied length-\(n\) AP of normalized cubic chord scores, with stride \(q\asymp n\), root height \(O(n^2)\), and step \(s\le Cn^4\), contains \(O_{P,\varepsilon}(n^{1+\varepsilon})\) non-diagonal endpoint pairs uniformly in the offset. Prime-power steps give \(O_P(n)\). This is a one-AP theorem; the bank-of-\(J\)-AP extension with signed endpoint weights is still open.
- **B07 — near-\(N\) two-prime repeat cut (fca6884):** conditional on a near-\(N\) endpoint-disjoint \(p\)-matching and a sufficiently uniform \(q\)-bank, a good fixed \((p,q)\) pair has \(N^{3-\delta+o(1)}\) labelled open eight-distinct repeats, and the union over all labels is \(N^{5-\delta+o(1)}\) without an extra \(N^2\) prime-label loss. The missing transfer is proving that the actual high-fold core supplies the near-\(N\) matching and uniform q-bank; this is not yet an unconditional bound for all E8 mass.
- **B08 — rational line direction (f8880a7):** a rational affine line on a nonzero cubic level requires the direction product \(abcd\) to be a rational square and one tangent-generator level ratio \(T/F(W_\pm)\) to be a rational cube. The A08 direction passes one branch; the second finite square-product candidate fails the cube test. Searches through height 10,000 are finite only; the nonlinear multi-parameter architecture remains open.
- **B09 — external conic audit (432addd):** retaining the p-dependent constant in Chu's Theorem 1.3 makes the proposed incidence estimate even weaker; even the optimistic constant-free exponent is worse than the elementary \(n^3\) uncolored scale. MPW, Rudnev–Wheeler and Mansfield–Mudgal also do not attach directly to the one-record colored lift. The next useful theorem must retain exact \(t/p\), the first-prime row, and the physical third root simultaneously.
- **B04 (e6a2d6c)** now includes the infinite projective tangent chart in the rooted \((\Omega/g,\ell)\) fibre bound. **B10 (c0cb7d9)** supplies a four-cycle-family pure-cube subgroup identity countercontrol, but its exact \(t_i,T_i\) are all distinct and the exhaustive \(2^{21}\) lift audit does not create a common exact level. Common \((p,t,T)\) remains essential.
- **B02 (64e6eb6)** has the infinite positive-root depth-one family, fixed-direction affine-line rigidity, and fixed Jacobi phase/\(\Omega\) regression; its current script was executed in this turn with exit code 0.

### Cross-workstream integration

The integrator's new cross-transition row \(\rho\) is now a Janzer forbidden-edge color with local parameter \(s=1\) after conflict thinning. Combined with B04's rooted tangent color \((\Omega/g,\ell)\), both can be appended to A05's existing finite conflict palette. The edge-disjoint A05 cycle packing can therefore be required to be rainbow in both new coordinates. This gives B04 a stronger same-record input than its branch had before; it does not yet provide the return-map commutator jet or signed cancellation.


## 9. Latest branch catch-up and corrected cycle orientation

The late A03 transition-sum branch, B03 moving-exception branch, B04 shared-anchor branch, and support-integration branch were re-read. The support results now copied to main include:
- the exact traversal-signed midpoint path code;
- a prescribed independent turn modulus \(m\le n^{\gamma-\epsilon}\) on the original \(p\asymp n^2\) graph;
- a distinct smaller-prime common curved-score chart and its exact regression.

The A05 graph is bipartite, so an undirected cycle alternates native forward/backward edges. Its traversal carries are \(t_i=(-1)^{i-1}\sigma t\). The corrected exact identity is
\[
(\Sigma_{i+1}-\Sigma_i)/2=P(d_i)-P(c_{i+1}),
\]
not the same-\(+t\) formula. This correction is now applied to the main two-transition note. B04's modular switch equations remain valid; exact lift equations must alternate sign / invert the local correspondence on backwards edges.

## 10. Shared-anchor jet reduction

A05's edge-disjoint cycle packing has \(\gg n^{1+\gamma-o(1)}\) cycles of fixed length on at most \(n\) physical roots, so some anchor lies on \(\gg n^{\gamma-o(1)}\) cycles. The return germs at this anchor form a large actual family with common native \((p,t,T)\) provenance.

For \(F=\lambda_Fx+a_Fx^2+\cdots\), \(G=\lambda_Gx+a_Gx^2+\cdots\), the quadratic coefficient of \(F^{-1}G^{-1}FG\) is
\[
\kappa_2=\frac{a_G(1-\lambda_F)}{\lambda_G}
+\frac{a_F(\lambda_G-1)}{\lambda_F}.
\]
When both multipliers are nontrivial this factors through
\(\chi(F)=a_F/(\lambda_F(\lambda_F-1))\). If both multipliers equal one, the first possible term is order four:
\[
\kappa_4=ac(c-a)+bc-ad.
\]
For three common-endpoint paths with common multiplier, the coefficient is the determinant of the three jet points \((\nu_i,\mu\kappa_i-\nu_i^2)\), divided by \(-\mu^3\). The exact derivation and rational regression are durable.

**Next exact frontier:** show that the actual shared-anchor cycle germs cannot all occupy the commuting jet locus under common \((p,t,T)\), common lifted shift, and physical-root provenance. The two-increment path code may support a bounded-degree elimination, but that map has not yet been proved. The scalar eighth remains OPEN.


## 11. Latest B03/B04 and support-integration catch-up

### B03 — global exact-lift recurrence and the pure-cube fixed-carry cut

The latest B03 checkpoint proves an integer theorem, stronger than the earlier per-window moving-branch bound. For a fixed physical anchor (w), primitive direction ((k,m)), nonzero exact carry (t), and exact lift pair
\[
U=(kj-mj')/p,\qquad V=(kq'-mq)/p,
\]
there are at most four ordered records; if (U=0), at most two. The proof subtracts two records, obtains
\[
\Delta j=mr,\quad \Delta j'=kr,\quad
\Delta q=ks,\quad \Delta q'=ms,
\]
and then (Us=Vr). A quadratic in the remaining chord gap gives the four-fibre bound.

Consequences:
- ((w,k,m,U,V)) is a forbidden-edge label with local conflict parameter at most three.
- Summing over at most (n) anchors gives fibre at most (4n) for fixed ((k,m,U,V,t)). A superlinear (n^{1+\delta}) fixed-((p,t)) family therefore needs at least (n^\delta) distinct ((k,m,U,V)) labels.
- Within one fixed anchor/direction branch, (R) records force at least (R/4) distinct ((U,V)) pairs; if only (L) first lifts occur, at least (R/(4L)) second lifts occur.
- This is not an extra color gain inside an A05 simple cycle: its physical anchors are already distinct. Its value is global recurrence and variation among many cycles through a common anchor.

B03 also closes the (K=0) moving-exceptional component at one fixed nonzero exact carry:
\[
N_{K=0}(p,t)\ll_{P,\varepsilon} nB M^\varepsilon+nB^2,
\qquad B=1+O_P(M/p),
\]
hence (n^{1+o(1)}) at the critical scale. Do not sum this over all exact carries: an explicit pure-cube three-role family has (2(q-1)(q-2)\sim(2/9)n^2) records across many carries, while its largest fixed-carry fibre is only three. Exact (t) is essential.

### B04 — two distinct shared-anchor controls, now including common selectors

Two different finite controls must be kept separate.

1. The pure-cube subgroup control has two high-height, fully rainbow five-cycles sharing exactly one physical root. Both selected local branches are exact scalings and both return maps are the identity. Its edgewise exact (t_i,T_i) differ, and an exhaustive (2^{15}) one-extra-carry lift search finds no common second digit. This is not an A05 common-selector cell.
2. The generic-cubic common-selector witness now has (P(X)=X^3+X), (p=20231), (t=40462=2p), (T=p), ((g_0,h_0)=(1,2)), and exact lifted shift ((p\eta,K-\eta)=(0,2)). Two length-three cycles share graph anchor (29); both are rainbow and disjoint in five edge-label families, and their return-map commutator has quadratic coefficient (728\ne0\pmod p). This disproves the proposed local implication that common exact ((p,t,T,\eta)) selectors force commuting return germs.

The second witness is not yet an A05 cycle-packing witness: the cycles are length three rather than the even cycles from Janzer packing, their full physical root sets intersect in five roots (not only the graph anchor), and the union has (13) roots with (M=50\ll p=20231). It is an exact local noncommutativity witness, not a critical-scale family or an aggregate saving.

### B02 — fixed-direction rigidity and a positive depth-one boundary

B02 now classifies its fixed-direction affine-line family: varying the apparent basepoint parameter only reparametrizes the same physical line, and at fixed ((p,t,\alpha,u)) there are at most two such lines. Its positive-root depth-one family has fixed (alpha=4), fixed Jacobi phase (Omega/g=15/4), (p\parallel t), and distinct integer (Omega), but is only a root-disjoint matching. Thus a fixed phase and a nonzero second digit do not by themselves force cycles or yield a sublinear bound.

### Support integration — two increments and prescribed physical turns

The corrected native bipartite traversal has alternating exact signs. The oriented midpoint code now gives:
- (n^{1+3\gamma-o(1)}) root-private three-edge paths;
- a subpower-fibre ordered pair of exact midpoint half-increments, without pinning an absolute midpoint or root;
- avoidance of any pre-supplied menu of (n^{\gamma-\epsilon}) bounded-degree curves by the realized pair of turn cofactors modulo (p);
- for every prescribed (2\le m\le n^{\gamma-\epsilon}), edge-disjoint physical cycles whose actual consecutive companion turns are all (m)-divisible, with the same native (p)-rows and prior rainbow labels.

The prescribed-(m) witness and the smaller-prime common curved-score chart are different carriers; do not combine their moduli or root sets as if they were one construction.

### Updated cross-workstream target

At a common anchor, the B03 theorem forces the many A05 cycles to use many distinct exact lift-pair labels ((k,m,U,V)). B04 says a commuting family must concentrate on a scalar (chi), or on a projective jet direction, with a higher-order ladder available when the first jets vanish. The support path code can avoid a pre-supplied bounded-degree curve in two turn-cofactor coordinates.

The next discriminating bridge is therefore: **express the shared-anchor return-jet invariant (or the three-common-endpoint jet determinant) as a bounded-degree function of the same exact two-increment/turn-cofactor code on the common ((p,t,T,\eta)) support.** If a constant-jet locus pulls back to a bounded-degree curve, the support curve-avoidance theorem can force a noncollinear triple. This pullback has not been proved; no noncommutativity or scalar-eighth saving is claimed. Keep the B04 pure-cube identity witness, the B02 fixed-phase matching, and the B03 many-carry (n^2) construction as separate negative controls.


## 12. Mainline regression consolidation

The branch-local controls are now copied selectively into the mainline regression suite:
- `experiments/integrator_b03_fixed_anchor_lift_pair_checks.py` checks the fixed-((w,k,m,U,V,t)) fibre bound, the same-anchor distinct-((U,V)) witness, the cross-anchor repeated-label witness, the (K=0), (W=0) divisor cut, and the quadratic all-carry negative control.
- `experiments/integrator_b04_coprime_subgroup_identity_checks.js` preserves the high-height, fully rainbow, shared-single-anchor pure-cube identity pair and its failure of common exact (t,T) and one-extra-carry selectors.

These are regression controls, not asymptotic proofs. The workflow now runs both alongside the shared-anchor jet ladder and support-integration checks.


## 13. Common-selector noncommutativity is now a mainline regression

The B04 common-selector checkpoint is selectively integrated as `notes/integrator-common-selector-noncommuting-cycle-witness.md` and `experiments/integrator_b04_common_selector_commutator_checks.js`. It records the exact (P=X^3+X), (p=20231), (t=2p), (T=p), (eta=0) witness with (kappa_2=728). The CI regression deliberately retains the limitations: length-three cycles, five-root cross-cycle intersection, and (M=50\ll p). The separate pure-cube identity control remains in CI. The next B04 target is now narrower: obtain even A05 cycles, progressively reduce cross-cycle root reuse, and move the common-selector witness to the critical scale while retaining a nonzero commutator jet.

## 14. B08/B09/B10 integration and the corrected global endpoint target

### B08.20 matching-only control

The latest B08 A08.20 exhaustive join yields 392 exact-level supports and 1,568 orientations at \(p=T=478801\). Its high-high subfamily has 223 physical supports, both switch heights at least \(\sqrt p/4\), distinct colours in both channels, and exact lift \((U,V)=(0,-1)\), but the supports are pairwise root-disjoint. This is a matching-only family. Height, fixed exact lifts, and two-channel rainbow colours do not alone force the cycle-rich overlap needed by A05.

### B09.7–9: the no-loss Bessel estimate now covers A04's full eight-root pair

B09 checkpoint 7 extends the phase map to nonzero conic level \(\delta\):
\[
\lambda=\alpha(1-\delta/g)-\alpha^{-1},\qquad
\mu=\beta(1+\delta/\rho)-\beta^{-1}.
\]
The joint code \((g,\rho,\delta,\lambda,\mu)\) has at most 24 residue records on the generic cell. The original and switched defects are \(\delta+pK\) and \(-\delta-pK\), so the quotient lifts sum to zero.

The B09 tensor Bessel lemma applies to an A04 pair of four-root transitions \(R_+,R_-\) with these opposite defects. Its phase map is the product of two affine permutations and the lift permutation \(K\mapsto-K\). Bounded-fibre graph decomposition followed by Cauchy gives
\[
\left|\sum_{\mathcal P}\zeta_+\zeta_-\,
\Phi_+(\lambda_+)\overline{\Psi_+(\mu_+)}
\Phi_-(\lambda_-)\overline{\Psi_-(\mu_-)}
\right|
\le
\left(\sum_{\mathcal P}|\zeta_+|^2\right)^{1/2}
\left(\sum_{\mathcal P}|\zeta_-|^2\right)^{1/2},
\]
with no \(L\) or \(L^2\) loss. The original covariance normalization \(1/(N_gN_h)\) remains attached to the original rows; it is not replaced by crossed-row populations. Thus B09 now covers the full A04 opposite-residue, zero-sum-lift eight-root atom, not only the four-root special case.

B09 also gives the exact A02 dictionary. The same eight roots form an A02 rectangle with outer pairs \(U_0,U_1\) and inner pairs \(V_0,V_1\); A02's generic fixed-outer code \((\beta,b,\Delta_\square R,W_\square)\) has absolute fibre at most 8 for \((V_0,V_1)\). The two phase sums \(S_+,S_-\) are therefore bounded-multiplicity on a fixed code fibre (the sharper square formula gives at most two values per fixed-outer branch).

### The exact remaining global inequality

A01's medium/small-row endpoint is
\[
\boxed{
\frac1{n^4}
\sum_{g\ne h}\sum_{t\ne0}
\frac{C_g(t)C_h(t)}{N_gN_h}
\ll n^{-1+o(1)}.
}
\]
B09's tensor Bessel estimate reduces the signed A04 contribution to a positive sum of endpoint transition energies over the original row pairs \((g,h)\), exact lifts \(K\), opposite modular levels \((\delta,-\delta)\), A02 code values, and phase sums \((S_+,S_-)\). The next target is to prove that this endpoint-energy majorant, with the same outer \(n^{-4}\) and the original \(1/(N_gN_h)\), is at most \(n^{-1+o(1)}\). A04's quotient-LCM dispersion and A09's weighted surface energy are candidate inputs; no such global bound has yet been proved.

The zero-line \(p-1\) resonance is excluded on the generic physical cell by the \(h\)-unit cleanup. B09's local estimate handles incomplete physical supports and has no factor 24 or \(L^2\) loss.

**Regression note:** the B09 owner-branch test currently sends \(\delta=0\) records into a helper testing the nonzero-level case and fails at that assertion. The mainline copy filters \(\delta=0\) before the nonzero-level assertion; that corrected test and the B10 correction both pass locally and are in mainline CI. B09 should apply the same domain split in its owner branch.

### B10 fixed-shape audit correction

The B10 compatibility script's line-492 assertion that no two of three alternative roots can simultaneously be physical is false. At B08 anchor index 223, the alternative residues are \((49026,21557,17957)\bmod51343\), with physical membership \((0,1,1)\) and lifts 72900, 69300 for the latter two. Exhaustion still finds no anchor with all three alternatives, so only the weaker no-complete-alternate-edge conclusion survives. The main correction note and exact regression record this counterexample; B10 should remove the pairwise assertion and retain the no-full-edge test.

The unrestricted scalar eighth remains **OPEN**.


## 15. Mainline regression status

The main support-regression workflow now includes the B03 fixed-anchor lift-pair checks, B04 pure-cube and common-selector jet controls, B09 nonzero-level paired/tensor Bessel regression (with \(\delta=0\) filtered from that test), and the B10 fixed-shape alternative-root correction. The corrected B09 and B10 scripts were run locally and the latest mainline workflow passed.


## 14. B04 common-selector witness now includes an even cycle at critical core scale

A new exact search inside the (P=X^3+X), (p=20231), (t=2p), (T=p), (eta=0) cell found a directed 4-cycle and a directed 3-cycle sharing only graph anchor (41). Their return germs have quadratic commutator coefficient (15135\ne0\pmod p); both cycles are individually rainbow in five labels and their label sets are cross-disjoint. The full physical root intersection is still five roots, and the minimum switch projective height is only (3<\sqrt p/4).

The 16 selected roots can be extended by 126 fillers to an injective root core with (n=142), (M=20230=p-1), and (p/n^2=M/n^2=1.0033\ldots). Thus the witness is now critical-scale and (P(A)\bmod p) is injective, without changing (P=X^3+X) or the selected exact records. It remains a finite low-height, mixed-parity, cross-root-overlapping witness; it is not the required pair of high-height even root-private cycles and gives no asymptotic saving.

The next B04 target is now: find two even cycles in one common ((p,t,T,\eta)) cell with cross-cycle physical-root intersection reduced to the shared graph anchor, and raise every switch height to the critical \\(\sqrt p\\) scale. The current C4/triangle fixture is a permanent positive regression for nonzero holonomy, while the pure-cube identity pair remains the negative control.


## 17. Exact alternating six-cycle noncommutator control (mainline, 2026-12-02)

The B04/B08 cross-check found two genuine alternating length-six physical cycles in one exact cell for
\[
P(X)=X^3+X,\quad p=T=20231,\quad t=40462=2p,\quad \eta=0.
\]
Every native record has \((g_0,h_0)=(1,2)\), common lifted shift \((0,2)\), and all twelve records satisfy the exact same integer level. Each cycle is individually physically simple on 18 roots, and its six traversal levels alternate \(-t,+t\). The six exact turns are nonzero p-units with common gcd 2.

At the common anchor 79, the return germs are
\[
F=16723x+8158x^2+7837x^3+17237x^4+1803x^5+O(x^6),
\]
\[
G=9101x+12294x^2+8833x^3+5775x^4+13226x^5+O(x^6),
\]
and
\[
F^{-1}G^{-1}FG=x+10664x^2+15358x^3+14756x^4+3336x^5+O(x^6)\pmod{20231}.
\]
Thus common exact selectors plus alternating even-cycle closure do not force local commutativity.

This is only a negative control: the cycles share four edges, thirteen physical roots and five graph vertices; each repeats one A05 h-color; and their switch-height pairs include values as low as 5, below the high-high threshold 36. It supplies neither root-private packing nor a high-height family or aggregate saving. The exact note and regression are
- `notes/integrator-b04-alternating-even-commutator.md`;
- `experiments/integrator_b04_alternating_even_commutator_checks.js`.

The main Integrator support-regression workflow now runs this regression; run 46894542115 completed **successfully**, including the new step. The B04 live target remains two even cycles with cross-cycle physical-root intersection only at the common graph anchor, full A05/B04 colors, and all switch heights in the critical high range.


## 18. B09/A04/A01 prime transport via the alternate pair-sum matching (2026-12-02)

B09 checkpoint 11 closes the exact prime-transport obstruction on the generic eight-root A04 covariance atom. This is deliberately **not** the crossed B09 pairing that has nonzero levels modulo the old prime.

For
\[
c=(x,y),\ c'=(x',y'),\ d=(u,v),\ d'=(u',v'),\qquad
P(x)-P(y)-P(x')+P(y')=P(u)-P(v)-P(u')+P(v')=pK\ne0,
\]
the crossed B09 transitions are
\[
R_+=(x,y,u,v),\qquad R_-=(u',v',x',y'),
\]
with exact levels \(t_+\equiv\delta\), \(t_-\equiv-\delta\pmod p\), \(t_++t_-=0\), where \(\delta=g-h\ne0\). Hence \(p\) does not divide either crossed level; the earlier sign-invariant selector on those levels cannot recover the original A01 prime.

Use instead the alternate covariance pairing
\[
\widehat U_0=(x,y'),\quad \widehat V_0=(y,x'),\quad
\widehat U_1=(u',v),\quad \widehat V_1=(v',u).
\]
For \(T(a,b)=P(a)+P(b)\), the exact identities are
\[
T(\widehat U_0)-T(\widehat V_0)=pK,\quad
T(\widehat U_1)-T(\widehat V_1)=-pK,
\]
and
\[
T(\widehat U_0)+T(\widehat U_1)
=T(\widehat V_0)+T(\widehat V_1).
\]
Thus the original first prime is a genuine A01 color on both alternate-pairing edges, while the B09 nonzero-level conic and its phase coordinates remain functions of the same eight roots. The physical coefficient is exactly rank one in this matching:
\[
z_c\overline{z_{c'}}\overline{z_d}z_{d'}
=\mathsf B_\theta(\widehat U_0)\mathsf B_\theta(\widehat U_1)
\overline{\mathsf B_\theta(\widehat V_0)\mathsf B_\theta(\widehat V_1)}.
\]
The original \(1/(N_gN_h)\) stays inside the arbitrary inner coefficient.

The p-dependent one-anchor Cauchy bound now applies: each fixed outer pair has at most \(n^{1+o(1)}\) inner neighbors for a given first prime; each inner pair occurs in only \(O_P(1)\) first-prime divisor classes; and the positive cubic two-sum fibre has at most \(M^{o(1)}\) complementary inner pairs. Therefore the alternate-pairing prime-color operator has the \(n^{3+o(1)}\) endpoint scale, with the outer rank-one norm exactly
\[
\sum_{\widehat U_0,\widehat U_1}|a_{\widehat U_0,\widehat U_1}|^2
=\left(\sum_x|w_x|^2\right)^4.
\]
This closes the **prime-transport subclaim**, not the scalar eighth.

Durable B09 result: `auxiliary/B09/checkpoint-11-two-pairing-prime-transport.md`; exact regression mirror: `experiments/integrator_b09_a04_a01_two_pairing_transport.py`. Exhaustive small-cell regression: 952 atoms total, 708 on the fully generic paired-conic chart. Main CI run [46921831909](https://github.com/Su-long-ai/math/actions/runs/46921831909) passed, including the new step.

Next: compose the p-dependent one-anchor operator with the full B09 no-loss paired-Bessel decomposition over all nonzero-level phase slices; prove the phase-slice multiplicity and exact Fourier normalization without losing \(1/(N_gN_h)\). The unrestricted scalar eighth remains OPEN.
