# C03 checkpoint 05 — anchor direct-sum is lossless bookkeeping, not a new energy saving

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED normalization audit of the current C04 checkpoint 03 against the latest C01/B03 inputs.

This checkpoint independently checks the new C04 claim that the physical B03 root can be retained inside C01's alternate-anchor Hilbert direct sum without paying a free factor \(n\). The claim is correct. The important scope distinction is that this is a **zero-loss refinement**, not an independent reduction of the global positive endpoint energy.

The latest C01 reverse-load theorem supplies the actual new closure region:
\[
D_{G,H}(V)\ll M^{o(1)}\frac{n}{GH},
\]
hence all dyadic row blocks with \(GH\ge n^{1+o(1)}\) are Schur-paid. The unresolved normalization problem may therefore be restricted to \(GH<n^{1+o(1)}\).

## 1. Current inputs

We use the current branch-level statements, not older snapshots.

### B03 rooted theorem

At fixed \((p,t)\), fixed primitive direction \((k,m)\), exact lifts \((U,V)\), a fixed physical root \(r_0\), and one prescribed slot \(x,y,z,w\), B03 proves
\[
\boxed{
\#\{\text{records with that label and prescribed slot }r_0\}\le4.
}
\tag{1}
\]

The same unanchored label may repeat across moving roots/slots, so the slot/root must be retained.

### C01 support restriction

On every fixed B09 colored block the switching kernel is a partial monomial unitary. Deleting any subset of its physical matching edges leaves a contraction. Therefore refinement by deterministic physical labels before the norm is taken has no operator-norm cost.

### C01 global endpoint-energy identity

For unnormalised counting coefficients, after symmetric row splitting,
\[
\sum_r\frac{|c_r|^2}{N_{g(r)}N_{h(r)}}
=
\mathfrak F
\tag{2}
\]
on the global endpoint-disjoint atom set, where
\[
\mathfrak F
=
\sum_{g\ne h}\sum_{t\ne0}
\frac{C_g(t)C_h(t)}{N_gN_h}.
\tag{3}
\]
Thus the raw global B09 endpoint \(\ell^2\) mass is the positive covariance itself.

### Latest C01 one-anchor reverse degree

On a dyadic row block
\[
N_g\asymp G,\qquad N_h\asymp H,
\]
C01 now proves for a fixed compressed alternate inner endpoint \(V\)
\[
\boxed{
D_{G,H}(V)
\ll
M^{o(1)}\frac n{GH}.
}
\tag{4}
\]
Hence
\[
\boxed{GH\ge n^{1+o(1)}}
\tag{5}
\]
is already Schur-paid.

## 2. Why the C04 anchor direct sum costs exactly zero extra powers

Fix one orientation/slot convention and let
\[
r_0=r_0(\widehat U_0)
\]
be one prescribed physical endpoint of C01's already-retained alternate outer pair.

Choose exactly one B03 direction/lift label for each physical atom. On the generic p-unit chart C03 checkpoint 04 gives an explicit canonical choice; any genuinely deterministic single-valued tie-break also suffices for the bookkeeping statement.

Define
\[
\sigma=(r_0,k,m,U,V,\mathrm{slot}).
\tag{6}
\]

Because \(r_0\) is a deterministic function of the existing outer index \(\widehat U_0\), adding \(\sigma\) does not duplicate an atom. It merely partitions the already-indexed physical records:
\[
\mathcal A
=
\bigsqcup_\sigma \mathcal A_\sigma.
\tag{7}
\]

Consequently, for any physical coefficient \(c_r\),
\[
\boxed{
\sum_\sigma\sum_{r\in\mathcal A_\sigma}
\frac{|c_r|^2}{N_{g(r)}N_{h(r)}}
=
\sum_{r\in\mathcal A}
\frac{|c_r|^2}{N_{g(r)}N_{h(r)}}.
}
\tag{8}
\]

Equation (8), not a triangle inequality, is the correct reason there is no factor
\[
\#\{r_0\}\asymp n.
\]

Within each state, (1) gives support degree
\[
\Delta\le4.
\tag{9}
\]

Thus the current C04 use of the weighted codegree inequality with anchor-refined states is normalization-safe.

## 3. The same statement in the normalised-root convention

If
\[
w_x=u_x/\sqrt n,
\]
the eight root factors absorb the external \(n^{-4}\). The partition identity becomes
\[
\sum_\sigma E_\sigma
=
n^{-4}\mathfrak F
\tag{10}
\]
for the corresponding endpoint-energy convention.

Again no factor \(n\) appears from the B03 root. One must not multiply (10) by another external \(n^{-4}\).

Thus anchor absorption is lossless in either convention.

## 4. What anchor absorption does not prove

C01's Hilbert-valued one-anchor class estimate has the schematic form
\[
\sum_{p,\widehat{\mathbf U}}
\left\|
\sum_V b_{p,\widehat{\mathbf U},V}
\right\|^2
\ll
n^{1+o(1)}
\sum_r
\frac{|c_r|^2}{N_{g(r)}N_{h(r)}}.
\tag{11}
\]

After inserting the anchor-refined direct sum, the right side of (11) is unchanged by (8).

For atomwise counting coefficients, (2) therefore gives
\[
\mathrm{RHS}(11)
=
n^{1+o(1)}\mathfrak F.
\tag{12}
\]

This is not a bound for \(\mathfrak F\); globally it is weaker than the quantity one is trying to control. C01's endpoint-energy obstruction remains fully compatible with C04 checkpoint 03.

Therefore the correct interpretation of C04 checkpoint 03 is:

> the B03 physical root causes **no additional \(n\)-loss** in the legitimate Hilbert refinement.

It must **not** be interpreted as:

> the low-codegree global residual is now bounded merely by applying the C01 one-anchor inequality to the atomwise endpoint norm.

The latter would be circular.

## 5. Where the actual new power saving now comes from

C01 checkpoint 05 uses additional one-anchor row injectivity, not just the direct-sum identity. Fixing the compressed inner pair \(V_0=(y,x')\) and original row \(g\) determines the first alternate outer pair \(U_0=(x,y')\) up to \(M^{o(1)}\), because \(P\) is injective modulo the retained first prime.

Hence one fixed compressed inner endpoint sees at most \(n^{1+o(1)}\) exact levels, and after inserting the original dyadic row weight \(1/(GH)\),
\[
D_{G,H}(V)
\ll
M^{o(1)}\frac n{GH}.
\]

So the normalization-safe partition from §2 combines with a genuinely nontrivial support theorem to close every block satisfying (5).

This improves C03 checkpoint 03's earlier purely row-theoretic bound
\[
D_{G,H}(V)
\ll
M^{o(1)}
\frac{r_G^-(y)r_H^+(u)}{GH}
\le
M^{o(1)}\frac{n^2}{GH}.
\]
The extra factor \(n\) is removed by the modular row-injectivity geometry.

## 6. Updated residual box

C03 can now restrict all further normalization audits to
\[
\boxed{
2\le G,H<n^{1-o(1)},
\qquad
GH<n^{1+o(1)}.
}
\tag{13}
\]

Balanced rows therefore satisfy
\[
G\asymp H=R<n^{1/2+o(1)}.
\tag{14}
\]

Inside this box, pointwise Schur control from (4) may still be polynomially too large.

The current C04 second-moment/codegree route is exactly appropriate here: after the anchor is retained at zero bookkeeping cost, any excess beyond the local \(\Delta=4\) low-codegree term must be converted into genuine two-state rectangle mass \(Q\).

## 7. Interaction with the newest C01 direction-height split

C01 checkpoint 06 further proves that in the small-row box the nonexceptional low-projective-height sector is paid:
\[
D^{\rm low}_{G,H}(V;L)
\ll
M^{o(1)}\frac{L^2}{GH}.
\tag{15}
\]
Taking
\[
L^2=GH
\]
gives a subpower load.

Hence an unpaid generic atom can be restricted to
\[
\boxed{
H(\alpha_0),H(\alpha_1)
>
(GH)^{1/2-o(1)}
}
\tag{16}
\]
apart from the finite split-slope menu \(\alpha^3=1\).

Moreover the map from slope to B01 cofactor phase
\[
\lambda=\alpha-\alpha^{-1}
\]
has fibres at most two, so a polynomially heavy reverse-load family in the residual box is necessarily phase-rich.

This is now a much sharper successor than another anchor count.

## 8. Audit verdict

**PROVED / VALID**
- retaining a prescribed physical B03 root as a deterministic function of C01's existing outer anchor;
- direct-summing the root/direction/lift state with no extra \(n\)-factor;
- using B03 rooted degree \(\Delta\le4\) inside each fixed-\(t\) refined graph;
- retaining the exact original \(1/(N_gN_h)\) normalization.

**NOT A CLOSURE BY ITSELF**
- the global atomwise endpoint norm remains \(\mathfrak F\);
- the \(n^{1+o(1)}\) one-anchor class factor applied to that raw norm is circular as a global bound.

**NEW CLOSED REGION**
\[
GH\ge n^{1+o(1)}.
\]

**LIVE REGION**
\[
GH<n^{1+o(1)},
\]
further reduced generically to high canonical direction / phase-rich mass plus the finite split-slope exceptions.

**NEXT**
Audit the phase-rich successor at the exact norm level: determine whether retaining the cofactor phase as an orthogonal/Fourier coordinate before the C04 rectangle square gives a genuine square-function saving, or whether a rank-one chirp obstruction survives after the canonical B03 state and row weights are fixed.