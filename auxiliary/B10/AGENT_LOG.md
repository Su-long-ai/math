# B10 — same-record compatibility audit

Date: 2026-12-02 (UTC+8)  
Owner branch: research/aux-b10-compatibility-audit  
Scope: Issue #20 only. This is an independent compatibility audit, not a proof of the unrestricted scalar eighth.

**Status:** the A02/A05 affine-center dictionary is checked on the same records. A08 constant-character, B08 depth-one, and a new high-height subgroup identity-cycle construction are now permanent negative controls. The subgroup construction shows the pure-cube group-like component can support root-disjoint rainbow modular cycles on a sparse positive set; its edgewise exact (t_i,T_i) vary, so it does not satisfy A05's common exact selectors. The fixed-companion Vieta lemma is explicitly separated from B04's fixed-shape correspondence. No scalar-eighth closure is claimed.

## 0. Live-state and source reconciliation

Read the current main synthesis at main commit e37b74885d4fc5d47c09ec40bcd9a8ce9c8b044d, the current A01/A05/A08 branch notes, the B01 log, and the B01–B09 task packets pinned at 792af678b1bfa5c2c870be0521b5771879d0af8f.

At this audit snapshot:
- A01–A09 remain separate, diverged research branches; main explicitly says not to merge them wholesale.
- B01 has one durable file, auxiliary/B01/AGENT_LOG.md, at branch head a3b473db1a8e4717a9422894b8ef43b336cfe3dc.
- B02 has now added checkpoint-01-second-digit-lift.md and second_digit_lift_checks.py at branch head 582b3ee62360595fe00b7fa19bb0b31554610e73.
- B05 has now added AGENT_LOG.md, README.md, checkpoint-2026-12-02-charged-cover.md, and prime_cube_cover_regression.py at branch head 6c18721e55892ef7ce11ee85e72ea3f0b16e3bc4.
- B04 now has CHECKPOINT-01.md plus its finite-field regression; B08 now has three checkpoints, an agent log, and two search scripts. B03, B06, B07, and B09 still have no files under their auxiliary/Bxx/ output directories at this recheck.
- B10 is writing only under auxiliary/B10/. No other owner's log or global handoff was edited.

Primary source pins:
- Main integrator synthesis: checkpoints/integrator-main-agent-synthesis-2026-12-02.md, blob 0161eab201cb8911f7365708e095e6f4141bb5d4.
- Main cofactor/Jacobi bridge: notes/integrator-cofactor-row-color-jacobi-bridge.md, blob ce755e7b738a9f963859c08255d0130eecf398c6.
- A01 light-cone factorization: notes/a01-light-cone-factorization.md, A01 branch blob 964267868c6ac061cd194b9c9ab0c47b010b2d85.
- A02 fixed pair-sum fibres: notes/a02-pair-sum-plane-fibres.md, A02 branch blob 10b7bd904f0f0e4deae2a496feeb34f073e788a6.
- A05 maximal-band primitive determinant/cycle packing: A05 branch blob a0b208bfe93ac4681a997f1fd9e46d58b9b0e548.
- A05 fully rainbow active-row cycle: A05 branch blob e2c5e6c073b13706410398e66483e02f7d44949c.
- A08 critical-height affine family: A08 branch blob e1af866c34f62a61d1d8f0ab2079d6847c467f06.
- A08 six-way taxicab amplifier: A08 branch blob 863278db28c244e763b00cd749200fa36fdc533e.
- Shared two-switch conic packet: pinned blob 9ff18d6cc5e3b40ef6aa1f3b21135f8ff383b776.
- B01 current log: B01 branch blob de072f72b2260af0416159cdb5bab72bfb29403c.
- B02 exact second-digit checkpoint: B02 branch blob 7d2b5ed2d5a7e0229e1b99525eca8ffdc4594763.
- B05 charged-cover checkpoint: B05 branch blob 0933d788389167f55313033c99356d94c8657c74.
- B04 fixed-shape cycle correspondence: B04 branch blob 651bc45936d226411beb208d0277dacda08d36a0.
- B08 actual high-height cycle fixture: B08 checkpoint-01 blob bf65bae4b6a2759664e1cb0daad80aaadfb8996c.
- B08 scale / non-interval search: checkpoint-02 blob cd3b9f5ba0833ea216a95fa50ab175e7572f4517.
- B08 same-anchor line-pencil obstruction: checkpoint-03 blob 41d8247cc315e85ab938ccc329c6e447377c9898.
- B10 high-height subgroup identity-cycle control: checkpoint-05 blob 4ae978936783bc013c63f820865bcf2e6d9a86cb.

## 1. Dependency ledger: what is and is not the same witness

| Stage | Actual witness / hypothesis | What survives | Remaining interface |
|---|---|---|---|
| Public frozen predicate | One actual four-root record \((x,y,z,w)\), exact nonzero level \(t\), first-prime equality of the two chord scores, four distinct roots, and the stated unit/separation cuts | The public predicate is record-local; A08 has explicit genuine integer families satisfying it | Local genericity alone does not create cross-row reuse |
| Maximal band | A hypothetical scalar-eighth excess band, followed by A01's global row self-bootstrap and A05's tiny-row extraction | One actual \((p,t)\), many active rows, and after further paid trims a superlinear record family | This is conditional on the counterexample band; no explicit asymptotic bad set is known |
| Common primitive determinant | A05 uses \(s=x+w,\ r=y+z,\ a=x^2-xw+w^2,\ b=y^2-yz+z^2\), so \(t=sa-rb\) | Common \(g_0=\gcd(s,r)\), \(h_0=\gcd(a,b)\) give \(T=t/(g_0h_0)\), \(p\mid T\), and \(p\)-unit primitive entries | The sign convention in the main Jacobi bridge's A08 paragraph is wrong; see §2 |
| Common lifted-root shift | Write \(P(u)=\rho_u+pL_u\), with \(0\le\rho_u<p\); then \(\rho_x+\rho_w-\rho_y-\rho_z=p\eta\), \(\eta\in\{-1,0,1\}\) | Pigeonholing one \(\eta\) preserves a common shift \((p\eta,t/p-\eta)\) | This is only a three-way selector; it does not itself force root reuse |
| Physical cycle | A05 uses graph edge \((x_g,y_g)\) and companion label \((z_g,w_g)\), one edge per distinct row | A05 packs \(\gg n^{1+\gamma-o(1)}\) pairwise edge-disjoint fully rainbow \(C_{2k}\)'s; each cycle has all \(6k\) roots distinct and the family can be made globally injective in integer \(\Omega\) | Cycles need not be vertex-disjoint across the packing; this is the extra structure absent from the A08 linear family |
| New selectors | B01–B04 act on actual slope/conic/lift/cycle data; B05–B09 test other carriers or external incidence inputs | B02 now proves a supplied-coordinate lift theorem; B05 now proves a charged-cover theorem on a separate Fourier carrier | B02 aggregate support and B04 same-cycle composition remain open; no B05-to-A05 record transfer is established |

The shared two-switch note itself warns that its fixed-\(\alpha\) and moving-list bounds do not prove that the unsupplied slopes in the A05 graph lie on the affordable charts, nor do they prove a signed cofactor trace estimate. B02 has since proved the exact next-digit identity and a fixed-coordinate injectivity bound, but explicitly leaves the aggregate support of \((J,Q)\) in one \((p,t,\alpha)\)-cell open. B05 has proved charged-cover accounting for Fourier high-value sets, but its many-conductor construction is not an A05 physical-record family. The selector outputs must be tested on the same actual records, not on independently chosen modular points.

## 2. Corrected A08 affine compatibility: common \(T\) and lift do survive linearly

Let
\[
F(x,y,z,w)=x^3-y^3-z^3+w^3,
\]
\[
v=(289,78,2809,2808),\qquad
A_0=(5661696,10893168,54336,2808),
\]
and
\[
C_0=F(A_0)=-1111111014653925143040.
\]
The exact polar identities in the A08 note give
\[
F(X_r)=p^3C_0,\qquad X_r=pA_0+rv
\]
for every integer \(r\). For the A05 pair-sum factorization the correct variables are
\[
s=x+w,\quad r_0=y+z,\quad
a_-=x^2-xw+w^2,\quad b_-=y^2-yz+z^2,
\]
and the identity is exactly
\[
F(x,y,z,w)=s\,a_- - r_0\,b_-.
\]
Thus both \(g_0=\gcd(s,r_0)\) and \(h_0=\gcd(a_-,b_-)\) divide \(t=p^3C_0\). For all nonzero parameters outside a finite prime set,
\[
(s,r_0,a_-,b_-)\equiv
(3097r,\ 2887r,\ 7156873r^2,\ 7677463r^2)\pmod p,
\]
so \(p\nmid g_0h_0\). For primes \(p\nmid C_0\), the divisor count is actually constant:
\[
\tau(|t|)=\tau(p^3)\tau(|C_0|)=4\tau(|C_0|).
\]
Thus there are only \(O_{C_0}(1)\) possible gcd pairs, not merely \(p^{o(1)}\). Pigeonholing one pair and then one of the three values of \(\eta\) retains
\[
\gg_{C_0}K\gg_{C_0}\sqrt p\asymp n
\]
records with one exact \(T=t/(g_0h_0)\), \(p\mid T\), and one lifted-root shift. The A08 integer \(\Omega\) and row colors remain distinct on this subfamily.

This family also passes A02's nonzero pair-sum norm cut for sufficiently large \(p\). In the pure-cube case,
\[
N_t(s,r_0)=4t-s^3+r_0^3
          =3s(x-w)^2-3r_0(y-z)^2.
\]
Its leading \(p^3\)-coefficient along \(X_r\) is
\[
4C_0-(x_0+w_0)^3+(y_0+z_0)^3
=-3314164014470344988160\ne0,
\]
while \(1\le r\le\sqrt p\) makes the lower-order terms \(O(p^{5/2})\). Hence \(N_t(s,r_0)\ne0\) for all sufficiently large \(p\) throughout this affine window.

### Finite exact regression at \(p=10007\)

The reproducible check in compatibility_checks.py finds the following 15 parameters:
\[
r\in\{5,13,17,19,23,29,37,43,47,55,59,65,85,89,97\}.
\]
They all have
\[
(g_0,h_0,\eta)=(1,37,0),
\]
and therefore
\[
t=-1113445981499001005136640592862720,
\]
\[
T=t/37=-30093134635108135273963259266560,
\qquad 10007\mid T.
\]
The common lifted shift is
\[
(0,K),\qquad K=t/p=-111266711451883781866357608960.
\]
All 60 physical roots and their cube residues are distinct; all 15 row colors and all 15 integer \(\Omega\)'s are distinct; every primitive matrix entry is a \(p\)-unit; and all 15 A02 norms are nonzero. Here \(n=60\), \(p/n^2\approx2.78\), and the largest root is \(109007939742\).

Crucially, the 15 graph edges \((x,y)\) are pairwise vertex-disjoint. This is a genuine common-\((p,t,T)\), common-lift, row/\(\Omega\)-rainbow **matching**, not a cycle. It proves that the common determinant and common lift alone cannot replace A05's superlinear edge hypothesis.

### A real sign error in the current main bridge

The A08 paragraph in notes/integrator-cofactor-row-color-jacobi-bridge.md currently writes
\[
a_+=x^2+xw+w^2,\qquad b_+=y^2+yz+z^2
\]
while claiming \((x+w)a_+-(y+z)b_+=t\). This is false. The sum factorization requires the minus signs \(a_-,b_-\) above. The plus-sign quantities are chord cofactors of a different type and cannot be substituted into A05's primitive determinant.

The old finite count of 17 parameters with \((g_0,h_0,\eta)=(1,1,0)\) is reproduced exactly by the plus-sign gcds, but it is not a fixed-\(T\) witness: for \(r=10\), \(\gcd(a_+,b_+)=268\) while \(t\equiv96\pmod{268}\), so this alleged \(h_0\) does not even divide \(t\); moreover \((x+w)a_+-(y+z)b_+\ne t\). With the correct A05 signs, the valid root-disjoint finite group is 15 records with \((1,37,0)\), as above.

This correction does **not** destroy the asymptotic linear-survival argument: the divisor-pigeonhole proof works with \(a_-,b_-\). It does invalidate the stated 17-record finite certificate and the displayed plus-sign determinant identity. Per the ownership contract, this correction is recorded here only; no primary owner's file was edited.

## 3. Complementary A08 taxicab amplifier: raw cycles do not meet the A05 selector

A08's six-way identity gives six pairs \(S_i=(u_i,v_i)\) with \(u_i^3+v_i^3=T_{\rm tax}\). For \(A=p+31\), \(B=31\), its 30 records
\[
C_{ij}=(Au_i,Bu_j,Bv_j,Av_i),\qquad i\ne j,
\]
all have the same exact nonzero level \(t=(A^3-B^3)T_{\rm tax}\). At \(p=1000000007\), the exact check confirms 30 distinct first-prime row colors, nonzero A02 norms, and \(p\)-unit pair-sum coordinates. The underlying graph on \(Au_i\) and \(Bu_j\) is \(K_{6,6}\) with its diagonal removed, so it contains raw four-cycles.

But a raw four-cycle such as
\[
(0,1),(2,1),(2,3),(0,3)
\]
has companion labels
\[
(Bv_1,Av_0),\ (Bv_1,Av_2),\
(Bv_3,Av_2),\ (Bv_3,Av_0).
\]
Every companion component repeats. Thus this is not an A05 fully rainbow physical cycle.

The exact \((T,\eta)\)-fibres in this 30-record test have maximum size two. The only repeated cell is
\[
(T,\eta)=(931000106134004033092023350411,0)
\]
with records \((1,2)\) and \((2,1)\); those two records are themselves root-disjoint and form a matching. So the raw cycles require mixing different primitive determinants/lifts and repeat companion roots. The 315 public eight-root collisions proved in the A08 source are a finite local obstruction, not a critical-height superlinear A05 witness.

The two A08 constructions therefore fail in complementary ways:
- the critical affine family has common \(T\) and lift at linear scale but is a matching;
- the taxicab amplifier has raw graph cycles and many public collisions, but its cycles are not companion-rainbow and no large common-\((T,\eta)\) cell exists.

They cannot be fused by simply taking their union: the union would not retain one exact \(t\), one \(T\), and one common lift on the same actual records.

## 4. Highest-value interface: the superlinear threshold is essential

The candidate implication
\[
\text{common }(p,t,T)+\text{common lift}+
\text{distinct row colors}\Longrightarrow\text{physical cycle}
\]
is false at linear scale, by §2. A05 does not make this implication. Its maximal-band hypothesis supplies
\[
e(G)\ge n^{1+\gamma-o(1)},\qquad \gamma=\delta_*/4>0,
\]
on at most \(n\) physical vertices, with subpower local conflict multiplicity. Only then does the conflict version of Janzer's rainbow-cycle theorem force a bounded \(C_{2k}\). A05's fully rainbow extraction retains:
- one actual common \((p,t,T)\);
- \(2k\) distinct graph-edge row colors;
- pairwise distinct companion roots, avoiding graph roots;
- the full arithmetic label rainbow;
- all \(6k\) physical roots distinct.

This is the correct cycle input for B04. A05 actually repeats the rainbow-cycle extraction after deleting only the \(2k\) graph edges of each cycle, producing \(\gg n^{1+\gamma-o(1)}\) pairwise edge-disjoint cycles; the cycles may share vertices or companion roots across different cycles, but every individual cycle has its own fully distinct \(6k\)-root witness. A01's fixed-\((t,\Omega)\) subpower fibre also lets A05 retain global injectivity in the integer \(\Omega\), not necessarily in \(\Omega\bmod p\). This is a conditional consequence of the hypothetical maximal-band excess, not a cycle already observed in an explicit asymptotic example. The A08 linear matching is exactly the boundary showing why the power saving in edge count cannot be dropped.

## 5. Exact cycle identities to preserve for B04

For one actual A05 cycle, write its graph vertices \(x_1,\ldots,x_\ell\), \(x_{\ell+1}=x_1\), and the actual companion chord on edge \(i\) as \((c_i,d_i)\). Then
\[
P(x_i)-P(x_{i+1})-P(c_i)+P(d_i)=t.
\]
Put
\[
j_i=x_i-x_{i+1},\quad j_i'=c_i-d_i,\quad
q_i=q(x_i,x_{i+1}),\quad q_i'=q(c_i,d_i).
\]
For a chosen integer representative \(\alpha_i\) of the actual gap ratio modulo \(p\), retain the exact lifts
\[
j_i-\alpha_i j_i'=pu_i,\qquad
q_i'-\alpha_i q_i=pv_i.
\]
Then every edge has the exact equation
\[
u_iq_i-j_i'v_i=t/p.
\]
Because the graph roots form a physical cycle,
\[
\sum_i j_i=0
\quad\Longrightarrow\quad
\sum_i\alpha_i j_i'=-p\sum_i u_i,
\]
and summing the exact carry equation gives
\[
\sum_i(u_iq_i-j_i'v_i)=\ell\,t/p.
\]

These are necessary same-record holonomy identities. The first is the automatic telescoping of graph gaps; it is not a new saving. B02's checkpoint independently proves the per-edge identity \(\kappa=uq-Jv\), and proves that the crossed expression \(\kappa=US-\ell V\) is the same scalar, with their difference identically zero on the same four roots. Therefore summing the per-edge identities around a cycle does not create a second independent digit. B04 must extract a further fixed-point/trace constraint from the actual quadratic correspondences and actual companion roots. It must not count an independent second congruence if it is already forced by \(t/p\), and it must not compose independently sampled conic points.

### B02's pivot theorem can be paid on the A05 superlinear family

B02's fixed-radius Hensel-singular branch is \(A=B=0\). For each actual anchor \(w\), its classification gives at most two residue choices of the radius/chart; each residue has \(B_0=1+M/p=M^{o(1)}\) physical lifts at the critical scale. Hence the singular records cost at most \(O(B_0^3)=M^{o(1)}\) per anchor, and at most
\[
O(nM^{o(1)})
\]
over the \(n\) possible physical anchors. A05's candidate family has \(n^{1+\gamma-o(1)}\) edges for fixed \(\gamma>0\), so deleting all these true zero-pivot records still leaves a superlinear family. Every remaining edge has at least one of the two fixed-radius lift pivots.

This is a genuine same-record compatibility result: B02's Hensel-singular branch is affordable inside the A05 maximal-band cycle input. Do not confuse it with the geometric conic discriminant \(D_\alpha(w)=0\), which B02 explicitly says is not automatically Hensel-singular and must not be discarded wholesale. Also, A05's integer root-distinctness does not by itself imply distinct residues modulo \(p\); the cross-endpoint residue collision in B02's full singularity classification must be paid by the stated count, not waved away. The remaining B02 obstruction is aggregate support of the supplied coordinates \((J,Q)\), not the local pivot.

A05's own cycle calculation also gives \(\sum_i k_i=-p^{-1}\sum_i g_i\) when \(P(x_i)-P(x_{i+1})=g_i+pk_i\), so a phase depending only on the total carry is already determined by the row residues. The carry sum around a closed cycle is a coboundary. The cofactor determinant \(\Omega\), whose mixed finite difference is nonzero for a genuine cubic, remains the available non-cocyclic phase candidate; no cancellation estimate is proved here.

## 6. Vieta involution: the naive quadratic-branch holonomy is trivial

There is a useful exact check on any proposed B04 transfer matrix. Work in the depressed coordinate \(u=X+b/(3a)\), where the cubic is a constant plus a scalar multiple of
\[
f(u)=u^3+\kappa u.
\]
For one edge, write \(r=z-w\ne0\) and \(x=y+\alpha r\). The modular score equality is
\[
f(y+\alpha r)-f(y)=f(w+r)-f(w).
\]
After division by \(r\), its conic is the quadratic
\[
3\alpha y^2+3\alpha^2 r y
+(\alpha^3-1)r^2+\kappa(\alpha-1)-3w^2-3wr=0.
\]
The two roots in \(y\) have sum \(-\alpha r\). If \(y\) is one root, the other is
\[
y^*=-\alpha r-y=-x,\qquad x^*=y^*+\alpha r=-y.
\]
Thus the second branch is always the same Vieta involution
\[
\iota(x,y)=(-y,-x)
\]
in depressed coordinates. It is independent of the anchor, radius, and value of \(\alpha\). Since \(f\) is odd,
\[
f(x^*)-f(y^*)=f(x)-f(y),\qquad x^*-y^*=x-y,
\]
and the depressed cubic cofactor \(x^2+xy+y^2+\kappa\) is unchanged. The companion chord is untouched. Hence the first-prime score, the gap, and the cofactor data are unchanged by this alternate branch.

For a general cubic, this is the same reflection after centering; in the original variable it is
\[
(x,y)\longmapsto
\left(-y-\frac{2b}{3a},\,-x-\frac{2b}{3a}\right)
\pmod p.
\]
Applying this branch to every edge of a closed graph cycle merely gives the reflected/reversed cycle in the reflected residue set. Applying the involution twice returns the original cycle. Therefore a holonomy argument that only composes the two Vieta branches is tautological: it creates no new saving and no contradiction.

The exact physical lift is where this symmetry can break. For a pure cubic and \(A\subset[1,M]\), the integer reflected endpoints \((-y,-x)\) are negative and are not in \(A\). Their positive residues \(p-y,p-x\) are different integer lifts; replacing \(-y,-x\) by those representatives changes the exact cubic carries and must be checked against the same \(t,T\), not only the conic modulo \(p\). This puts the burden precisely on B02's next-digit/lift audit and B04's same-cycle root-membership argument. The committed regression checks the exact pure-cubic identity and confirms that the reflected endpoints leave the positive root set.

## 7. A02's mixed-resultant code and A05's affine center are the same coordinates

Pin the latest same-record inputs:
- A02 natural coordinates: blob \`ec91e0fb6ff0df5940d742a0fddc55e7a9f132cf\`.
- A02 fixed-outer eight-fibre theorem: blob \`0e5e1df08a149c0219fa6aea6a7f4ead46e4dc8e\`.
- A02 hybrid exact-shift energy: blob \`3a5ea24dc2240856891cdcf8435026679477eb75\`.
- A05 fixed-\((\Delta C,\Delta\Tau)\) Jacobi operator: blob \`e0e64532f985d90335db83f9cfe66fcbe09ec276\`.
- A05 affine-center fibre: blob \`062b146e9bc5f8bc8258e64a638d7c52c65a4fa5\`.
- A05 discriminant sparsity / reducible classification: blobs \`00c5a835525e818bf0c916ba3f2b979dfb34477a\` and \`b705ea5d9b4f8bfb32d78e96a228ed6b2c166d41\`.
- A05 square-neutral exceptional-mode payment: blob \`7d180c9bba93ec715d452f664282cb7e420c7936\`.

For two same-level records, use A02's natural differences
\[
u=\Delta\Sigma,\quad v=\Delta h,\quad z=\Delta\Tau,\quad
y=\Delta q,\quad \omega=\Delta\Omega.
\]
Its row/column increments are
\[
a_0=(u+v)/2,\quad b_0=(v-u)/2,\quad
c_0=(z+y)/2,\quad d_0=(y-z)/2.
\]
The A05 Jacobi coordinates are exactly
\[
\Delta\mathcal A=3c_0,\qquad
\Delta\mathcal B=-3d_0.
\]
Consequently,
\[
\Delta\mathcal A+\Delta\mathcal B=3z,\qquad
-\Delta\mathcal A\Delta\mathcal B=9c_0d_0
=\frac94(y^2-z^2)=W_\square.
\]
Thus A05's fixed Jacobi line \(s=3z\) and A02's secondary code \(W_\square\) are the sum and product of the **same two actual modular increments**. Fixing \((z,W_\square)\) leaves at most two ordered pairs \((\Delta\mathcal A,\Delta\mathcal B)\), the two roots of
\[
X^2-3zX-W_\square=0.
\]
On each such fibre, the character product is already constant:
\[
\chi(\Delta\mathcal A)\chi(\Delta\mathcal B)
=\chi(-W_\square).
\]
The Weil/Jacobi cancellation in A05 therefore occurs across the different \(W_\square\)-fibres on one line \(a+b=3z\); it is not cancellation inside a fixed \(W_\square\)-bucket.

A05's affine center is also exactly an A02 mixed-resultant coordinate:
\[
\Theta_{\mathbf Q}
=\frac{\omega}{2}+\frac{3(y^2-z^2)}{8u}
=\frac{\omega}{2}+\frac{W_\square}{6u}.
\]
A02's exact mixed-resultant identity becomes
\[
96\Delta_\square R
=(v^2-u^2)(24h^2+24hv+u^2+7v^2)
+32u\Theta_{\mathbf Q}.
\]
So the affine center is not a fresh independent phase once the source, \(u,v\), and achieved mixed resultant are fixed.

This agrees with A02's fixed-outer theorem: on its live generic branch \(a_0b_0c_0\ne0\), fixing the two actual outer pairs, then prescribing \(b_0,\Delta_\square R,W_\square\), leaves at most eight inner transitions. The fixed outer pairs determine \(a_0,c_0\); \(b_0\) determines \(u,v\); \(W_\square\) determines \(d_0\), hence \(z,y\); and \(\Delta_\square R\) leaves at most two base \(h\)-values, each with at most four ordered root lifts. For each completion, \(\Theta_{\mathbf Q}\) is then fixed by the displayed identity. This is a same-record refinement of the A05 24-fibre statement, not an independent second source of saving.

**What this does not do:** neither the eight-fibre theorem nor the 24-fibre theorem bounds how many different \((b_0,\Delta_\square R,W_\square)\) / \((u,z,\Theta_{\mathbf Q})\) cells can occur. A02's fourth-scale bound \(N(u,z)\ll M^\eta n^4\) is per exact \((u,z)\); A05's discriminant result says at most two reducible \((u,\Theta)\) buckets per source, and every fixed bucket has \(n^{1+o(1)}\) targets. None gives an \(O(n)\)-size menu of all centers or a signed sum over them. The remaining aggregation is still the physical \(\beta=0\) problem.

## 8. A08's real critical-height family has a constant quadratic \(W_\square\)-phase

This is a stronger same-record stress test than the finite 15-record count. For
\[
X_r=pA_0+rv,\qquad
v=(289,78,2809,2808),
\]
write
\[
S_v=\sum_i v_i^2=15864950,\qquad
Q_v=v_1^2-v_2^2-v_3^2+v_4^2=71820.
\]
For two parameters \(r_0\ne r_1\), put \(d=r_1-r_0\), \(R=r_1+r_0\). Direct polarization gives
\[
\Delta\Tau
=d\bigl(2p\,S_{A_0,v}+S_vR\bigr),
\]
\[
\Delta q
=d\bigl(2p\,Q_{A_0,v}+Q_vR\bigr).
\]
Since \(W_\square=\frac94((\Delta q)^2-(\Delta\Tau)^2)\), reduction modulo \(p\) yields the exact factorization
\[
\boxed{
W_\square\equiv C_*\,d^2R^2\pmod p,\qquad
C_*=\frac94(Q_v^2-S_v^2)
=-566305830877725.
}
\]
Also
\[
\Delta\Tau\equiv S_vdR\pmod p.
\]
For good primes \(p\) and \(1\le r_0<r_1\le\sqrt p\), both are nonzero, and therefore
\[
\boxed{\chi_2(W_\square)=\chi_2(C_*)}
\]
for **every** pair of parameters. The character value may depend on \(p\) (\(-1\) at \(p=10007\), \(+1\) at \(p=100019\)), but it is constant across all switches at that prime.

The committed regression checks all \(4{,}950\) pairs among \(r=1,\ldots,100\) at \(p=10007\), including the exact \(W_\square\) and \(\Delta\Tau\) factorizations. It also independently checks the main Jacobi ratio \(\Omega_{\rm cofactor}/g\equiv3436\pmod{10007}\) on the same 15-record subfamily: both obvious multiplicative-character candidates are constant on this affine line. On the 15-record root-score-injective subfamily with common \((p,t,T)\) and common lift, the 105 unordered record-pairs additionally have:
- 105 distinct exact outer-score shifts and 105 distinct residues modulo \(p\);
- nonzero \(\Delta\Tau\bmod p\);
- the same quadratic character \(\chi_2(W_\square)=-1\);
- 105 distinct exact mixed-resultant values \(\Delta_\square R\) (104 residues modulo \(p\));
- distinct physical roots across the 15 records.

Thus this is a genuine positive-root, critical-height, common-\(T\), common-lift example in which the two multiplicative-character phases \(\chi_2(W_\square)\) and \(\chi_2(\Omega_{\rm cofactor}/g)\) are both perfectly aligned across all available pair switches, while the exact mixed resultant still varies injectively over the 105 transitions. It remains only a **linear** family of records (\(K\asymp\sqrt p\), \(n=4K\)); it is not a superlinear maximal-band cell and has no A05 rainbow cycle. It does not refute the main theorem. It does refute any attempt to get the missing global cancellation merely by saying that either of these two quadratic-character phases must vary across exact shifts. The mixed-resultant / affine-center coordinate is now the strongest uncollapsed candidate in this finite stress test.

## 9. The \(\beta=0\) gap survives all current local numerical bounds

For clarity, there is also a code-level stress test (not a physical cubic-root counterexample). Take \(n=100\), \(m=n^2=10000\), \(p=10007\), and \(2m\) records of weight \(1/(2m)\), split into source and target copies indexed by \(i\). For each exact shift \(1\le\tau<m\), connect \(i\) to \(i+\tau\) whenever \(i+\tau<m\). Use scalar potentials
\[
C_i=\Sigma_i=i,\qquad \mathcal A_i=i,\qquad
\mathcal B_i=2i,\qquad \Omega_i=0.
\]
Then each edge has
\[
\Delta C=\Delta\Sigma=\Delta\Tau=\tau,\quad
W_\square=-2\tau^2,\quad
\Theta_{\mathbf Q}=-\tau/3.
\]
Every source has degree one at each fixed exact shift; every fixed \((\text{source},u,z,\Theta_{\mathbf Q})\) fibre has size one; the code \((C,\mathcal A,\mathcal B)\) is injective; and \(\chi_2(W_\square)=\chi_2(-2)=-1\) on every edge.

The hybrid coefficients are
\[
\nu(\tau,W_\square)=\frac{m-\tau}{4m^2}.
\]
They satisfy
\[
\sum_{\tau,W_\square}|\nu|^2
=\frac{66656667}{32000000000000}
< n^{-2},
\]
while the zero auxiliary frequency remains
\[
\sum_{\tau,W_\square}\nu
=\frac{m-1}{8m}
=\frac{9999}{80000}>\frac19.
\]
Every fixed-shift contribution is below A05's \(\sqrt p/n^2\) allowance. This proves that the local degree, atom, hybrid \(L^2\), center-fibre, and fixed-shift estimates do not *formally* imply a small \(\beta=0\) value. The missing input must use the exact polynomial relation among physical roots / natural moments, or the superlinear cycle structure. The model is not asserted to lift to actual positive integer cubic records.

## 10. Fixed-companion Vieta branch gluing (not B04's fixed-shape monodromy)

There is a valid cycle-gluing lemma for a **different slice** of the two-switch relation. It must not be confused with B04's fixed-shape correspondence.

Let
\[
P(X)=aX^3+bX^2+cX+d,\qquad p\nmid 3a,
\]
and depress by \(u=X+b/(3a)\). Up to a nonzero scalar and an irrelevant constant, write
\[
f(u)=u^3+\kappa u,
\]
which is odd. The global Vieta reflection is
\[
\sigma(X)=-X-\frac{2b}{3a}\pmod p,\qquad
\xi=-\frac b{3a}\pmod p.
\]

**Fixed-companion slice.** Hold the companion chord \(w\to w+r\) and the ratio \(\alpha\ne0\) fixed, and solve for the other chord \(y\to x=y+\alpha r\):
\[
f(y+\alpha r)-f(y)=f(w+r)-f(w).
\]
The equation in \(y\) is
\[
3\alpha y^2+3\alpha^2ry
+(\alpha^3-1)r^2+\kappa(\alpha-1)-3w^2-3wr=0.
\]
Its two roots sum to \(-\alpha r\). Hence the alternate graph chord is
\[
(x,y)\mapsto(-y,-x)
\]
in depressed coordinates, or
\[
(x,y)\mapsto(\sigma(y),\sigma(x))
\]
in the original coordinate. This keeps the same companion chord and the same \(\alpha\).

For a cycle whose graph vertices are \(x_1,\ldots,x_\ell\), and whose every edge is considered in this fixed-companion slice, a branch change at a shared vertex is possible only when that vertex is fixed by \(\sigma\):
\[
x_i=\sigma(x_i)\iff x_i\equiv\xi\pmod p.
\]
If \(Z\) cycle vertices lie in that residue class, the number of stitchable cyclic branch words is exactly
\[
2\quad(Z=0),\qquad 2^Z\quad(Z\ge1).
\]
Indeed, the transition set must be an even subset of the \(Z\) fixed vertices, and every such subset determines two branch words. For \(A\subset[1,M]\),
\[
Z\le\min\!\left(\ell,\left\lfloor\frac{M-1}{p}\right\rfloor+1\right).
\]
This is a correct bounded-pattern statement for the fixed-companion slice.

**Scope correction relative to B04.** B04 instead fixes both
\[
\alpha,\qquad L=(y-w)/r
\]
and lets \(W=3aw+b\) and \(W'=W+3ar\) vary along
\[
A_2\Delta^2+3A_1W\Delta+3(\alpha-1)(W^2+D)=0.
\]
When a root \(\Delta\) changes, \(r\) changes and so does the companion chord \(w\to w+r\); the fixed \(L\)-shape is retained. The two roots in \(\Delta\) are therefore **not** the two roots in \(y\) from the fixed-companion quadratic above. The fixed-point gluing lemma does not classify B04's \(2^m\) fixed-\((\alpha,L)\) branch choices, does not remove its pure-cube multiplier identity \(\prod_i\mu_i=1\), and does not close the exact-lift problem. The earlier wording that presented it as a B04 monodromy criterion is withdrawn. B04's actual successor remains the exact positive-lift / non-cocyclic cycle trace in its checkpoint.

The regression tests 1,000 random fixed-companion conics and all branch words for lengths \(3,\ldots,8\); it tests only the slice stated above.

## 11. B08 supplies a genuine depth-one cycle control, but not an A05 superlinear cell

B08 checkpoint 01 gives an exact \(P(X)=X^3\) fixture
\[
n=300,\quad A=\{300,600,\ldots,90000\},\quad
p=51343,\quad t_0=4672213=91p.
\]
The actual scaled scalar level is
\[
t=300^3t_0=126149751000000,\qquad
\kappa=t/p=2457000000\equiv32078\pmod p.
\]
Thus \(p\parallel t\), not merely \(p\mid t\). The eight records in the B08 length-eight witness have four distinct roots each, eight distinct four-root supports, a simple graph cycle, and 24 distinct physical roots after shared graph vertices are counted once. Both projective heights are at least \(58>\sqrt{51343}/4\), and the records share the exact level \(t\).

This gives a useful depth-one negative control: \(p\parallel t\) alone does not force the high-height physical record graph to be a forest or matching. It remains a finite, linear-sized witness (76 unique supports in the full fixture), not a superlinear maximal-band cell; it does not establish the common primitive-matrix \(T\) and rainbow labels required by the A05 residual.

For each of the eight records, set
\[
j=x-y,\quad J=z-w,\quad q=x^2+xy+y^2,\quad q'=z^2+zw+w^2,
\]
\[
\alpha\equiv jJ^{-1}\pmod p,\quad
u=(j-\alpha J)/p,\quad v=(q'-\alpha q)/p.
\]
The exact B02 digit identity \(t/p=uq-Jv\) holds record by record. The eight \((\alpha,J,q)\) values are pairwise distinct. The finite calibration is:

| record \((x,y,z,w)\) in base units | \(\alpha\) | \(J\) (scaled) | \(q\) (scaled) |
|---|---:|---:|---:|
| (8,1,69,171) | 12584 | -30600 | 6570000 |
| (8,100,251,278) | 1905 | -8100 | 977760000 |
| (158,100,155,176) | 31781 | -6300 | 4568760000 |
| (158,123,34,138) | 10367 | -31200 | 5357430000 |
| (123,181,9,206) | 18244 | -59100 | 6313770000 |
| (181,7,292,287) | 20572 | 1500 | 3066930000 |
| (21,7,121,186) | 49763 | -19500 | 57330000 |
| (21,1,63,170) | 11516 | -32100 | 41670000 |

The fixed-companion Vieta alternative for \(X^3\) is \((x,y)\mapsto(-y,-x)\). It has no positive lift back into this same \(A\): if \(300i,300j\in A\) were related by reflection, then
\[
p\mid 300(i+j).
\]
Since \(p\nmid300\) and \(2\le i+j\le600<p\), this is impossible. This eliminates that alternate fixed-companion branch for this fixture, not the B04 fixed-\((\alpha,L)\) branches.

A stronger, directly B04-aligned test orients the undirected B08 cycle as
\[
1\to8\to100\to158\to123\to181\to7\to21\to1.
\]
When an edge is reversed, both chord pairs are reversed, so its exact level changes from \(t\) to \(-t\) but remains zero modulo \(p\). For each oriented edge, compute B04's fixed shape
\[
\alpha=(w-z)/(y-x),\qquad L=(z-x)/(y-x),
\]
then the second root \(\Delta_*=-3A_1WA_2^{-1}-\Delta\). The same exhaustive scan of the **original** branch, using multipliers \((y/x,z/x,w/x)\), finds exactly one anchor in \(A\) for each shape: its actual oriented cycle vertex. So these eight fixed shapes are individually injective on the physical root set, while the alternate branch has no pairwise physical lift.
All eight \(A_2\)'s are nonzero. In the pure-cube split case the three alternative roots are fixed scalar multiples of the anchor. Exhausting all 300 possible anchors \(x=300i\in A\) shows that, for every anchor and every one of the eight shapes, at most one of the three alternative residues lies in \(A\bmod p\): even a pair of new roots cannot simultaneously lift. The multipliers are tabulated in checkpoint 04. This is a finite modular root-set incidence result, not a common exact-\(t\), common-\(T\) A05 cycle and not an asymptotic identity-component exclusion.

The regression now checks the eight exact digit identities, \(p\parallel t\), the 8-cycle edge set, all 24 physical roots, the absence of any fixed-companion reflected pair in \(A\), and the exhaustive 300-anchor no-lift check for each of eight B04 fixed-shape alternatives.

## 12. High-height subgroup model shows why common exact \(t,T\) cannot be dropped

There is now a second, sharper modular negative control beyond B08's arithmetic progression. In
\[
p=1009,\quad H=\langle670\rangle,\quad |H|=28,\quad A=H\subset[1,1008],
\]
the fixed B04 shape \((\alpha,L)=(836,395)\) has the pure-cube branch multiplier \(\mu=431\) of order \(7\), with companion multipliers \(339,615\). Both switch-ratio heights are high: \(29\) and \(19\), above \(\sqrt p/4\). The 28 anchors split into four root-disjoint \(C_7\)'s; each cycle has 21 distinct roots and is rainbow in both row colors and integer-cofactor residue \(\Omega\). This is a genuine sparse positive root-set realization of the group-like identity component, not an abstract potential code.

The exact edge scalars \(t_i\) are all nonzero with \(p\parallel t_i\), but are pairwise different; the primitive determinants \(T_i=t_i/(g_ih_i)\) are also pairwise different. The complete edge table is in checkpoint 05. To test whether this is merely a least-residue artifact, all \(2^{21}=2,097,152\) choices of lifting the 21 used roots from \(r\) to either \(r\) or \(r+p\) were exhaustively checked. No choice makes the seven second digits \(\kappa_i=(t_i/p)\bmod p\) equal, so no choice can yield a common exact \(t\). Thus even with one extra \(p\)-lift per root and \(M<2p=O(n^2)\), this identity cycle does not pass the common-\(t\) selector. The modular geometry, high-height conditions, root-disjointness, row-color rainbow, \(\Omega\)-rainbow, and edgewise depth one still do not eliminate the identity component; the exact common \(t,T\) selectors are essential. This does not refute A05, because it fails those common exact selectors.

## 13. Cross-workstream compatibility snapshot

### A01–A09
- **A01:** fixed-translation and endpoint-transition chirp frames are proved; the exact ΔC,ΔΤ Jacobi operator has √ p norm off the quadratic ΔΤ≡0 line, and the square-neutral exceptional line is physically paid. Phase-aligned rich-fan transfer is also proved. The remaining issue is the global β=0 / cross-shift aggregation, not a fixed-shift kernel.
- **A02:** natural-coordinate and fixed-outer eight-fibre codes are proved; the exact-shift / assigned-prime hybrid energy is \(n^{-2+o(1)}\). It still does not control the physical \(\beta=0\) evaluation.
- **A03:** the pinned-resultant tracker is dominant and a supplied degree-\(d\) tracker contains at most \(d\) complete score-row cubics; no extraction theorem produces such a tracker from the whole fan.
- **A04:** the full cubic-modulus projector still loses \(K^{1/2+o(1)}\); the same-large-prime shifted-intersection estimate is missing.
- **A05:** the common-\(T\) rainbow-cycle packing remains available. Newer work proves the \(\Delta C,\Delta\Tau\) Jacobi square-root norm, pays its quadratic exceptional line, and gives a 24-fibre affine-center theorem with at most two reducible center buckets per source. The unresolved step is aggregation across exact outer shifts / centers at \(\beta=0\).
- **A06:** anisotropic rank-three arithmetic closures concern a separate carrier; no same-record map into the A05 cycle has been established.
- **A07:** the primitive conductor relation supports the \(T\)-normalization, but same-modulus coupling remains open.
- **A08:** the two constructions above are sharp local/linear obstructions, not a superlinear cycle-rich counterexample.
- **A09:** weighted surface-energy upgrade is available on the rich fan; the signed cross-code theorem must still couple the prime-triple and weighted-transition codes before absolute values.

### B01–B09
- **B01:** current log proves the low-height union estimate and correctly says the raw high-height split fails; the true-root-window fallback is live. The A08 ratio \(\alpha=211\) is fixed and low, so it does not settle the high-height sector.
- **B02:** checkpoint 01 proves the single exact next digit \(\kappa=t/p=uq-Jv\), the fixed-radius pivot/singularity classification, and a supplied-coordinate fibre bound for fixed \((\alpha,J,Q,\kappa)\). It also proves the crossed-pairing expression for \(\kappa\) is dependent, not a second condition. The true zero-pivot records cost \(O(nM^{o(1)})\) across all anchors, so they can be removed from A05's \(n^{1+\gamma-o(1)}\) family without losing superlinearity. The unresolved object is the aggregate support/multiplicity of \((J,Q)\) over a whole \((p,t,\alpha)\)-cell; the fixed-coordinate bound cannot be summed without controlling that support.
- **B03:** fixed-\(\alpha\) conic bounds do not count the moving exceptional locus with \(\alpha\) varying with the actual anchor; no B03 checkpoint exists yet.
- **B04:** checkpoint 01 proves the fixed-\((\alpha,L)\) quadratic correspondence, generic non-identity holonomy criterion, and pure-cube identity degeneration. The fixed-companion Vieta lemma in B10 is a different slice and does not resolve B04's branch choices. The live task remains exact-lift / non-cocyclic trace on one actual A05 cycle.
- **B05:** now also proves a conductor-forest parent rule and the mixed local eighth / true-chord \(L^2\) interface with its repeat acceptance exponent. The arbitrary-input forest and uncovered intermediate spectrum remain open; this is still a separate Fourier-frequency carrier with no same-record transfer to A05.
- **B06:** large-step normalized chord progressions are a different carrier; a bridge must retain the actual endpoints, quotient, and carries.
- **B07:** its two-modulus open-repeat problem is explicitly not A01's near-\(n^2\) first-prime cell.
- **B08:** has a genuine (p\parallel t) high-height physical 8-cycle at linear support, plus a cycle-free control and failed non-interval scans. It must now search different integral basepoints on one level; the depth-one witness is a negative control, not a superlinear family.
- **B09:** has audited MPW and Rudnev--Wheeler and constructed a sharp \(n^3\) uncolored modular obstruction. It explicitly lacks the first-prime label and one common exact-\(t\) row, so only a colored/weighted same-record theorem can advance the main route.

## 14. Next discriminating work

1. Keep the corrected A08 sign, common-\(T\), B02 \((J,Q)\), A02/A05 center, and constant-\(\chi_2(W_\square)\) regressions as permanent negative controls.
2. B04 must compose its fixed-\((\alpha,L)\) correspondences on one A05 rainbow cycle, with every endpoint and companion root retained. Do not substitute the fixed-companion Vieta slice from §10. The subgroup model in §12 is a mandatory modular negative control: it has high heights, root-disjoint cycles, and rainbow Ω but fails common exact (t,T). The next test must use those exact selectors before a non-cocyclic trace.
3. Search for a theorem that distinguishes the A08 affine phase-coherent **matching** from the A05 superlinear **cycle-rich** family. A useful result must use the cycle's multiple actual records or the exact cubic moment variety; merely proving more fixed-\((\Delta C,\Delta\Tau)\) Weil bounds is insufficient.
4. Continue B02 on aggregate \((J,Q)\)-support for those same A05 cycle edges. Its fixed-coordinate bound and pivot deletion are already affordable; do not count the crossed expression for \(t/p\) as a second digit.
5. Transfer A02's hybrid \((\Delta C,W_\square)\) energy to \(\beta=0\) before absolute values, using the exact affine-center relation above. Any proposed argument must survive the A08 constant-character regression.
6. Keep B05's conductor forest separate unless an explicit map to the same physical records and exact \((p,t,T)\) is proved.
7. Revisit A09's signed cross-code only after the same-record cycle / center aggregation has been established.

No proof of the unrestricted scalar eighth, no signed cancellation theorem, and no closure claim is made.
