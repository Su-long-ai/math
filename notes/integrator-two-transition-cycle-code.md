# Integrator — exact two-transition code on a physical rainbow cycle

**Status: PROVED exact identities, row-lift interpretation, and local fibre bounds. Main scalar eighth remains OPEN.**

This note joins A03's exact transition-sum coordinate, A04's quotient-lift covariance, A05's physical cycle, and B02's exact second digit. It does not assert the missing weighted estimate.

## 1. Put each A05 edge in the A03 orientation

Write one directed edge of an A05 physical cycle as
\[
r_i=(X_i,X_{i+1},c_i,d_i),\qquad X_{\ell+1}=X_1,
\]
with
\[
t=P(X_i)-P(X_{i+1})-P(c_i)+P(d_i),
\qquad p\mid t\ne0.
\]
B04 reorders the same four roots as \((x,y,z,w)=(d_i,c_i,X_{i+1},X_i)\). Define
\[
u_i=P(X_{i+1})-P(d_i),\qquad
v_i=P(X_i)-P(c_i),
\]
and
\[
\Sigma_i=P(X_i)+P(X_{i+1})-P(c_i)-P(d_i).
\]
These are exactly A03's two transition scores and their sum. Directly,
\[
\boxed{v_i-u_i=t,\qquad u_i+v_i=\Sigma_i,}
\]
hence
\[
\boxed{u_i=(\Sigma_i-t)/2,\qquad v_i=(\Sigma_i+t)/2.} \tag{1}
\]
The exact integer \(\Sigma_i\), not merely its residue, records the midpoint of the two cross-transition scores.

## 2. The same-row quotient-lift pair seen by A04

Because \(p\mid t\), the two transitions have the same residue
\[
\rho_i:=u_i\bmod p=v_i\bmod p.
\]
This is the **cross-transition row**. It is not the original first-prime row
\(g_i=P(d_i)-P(c_i)\bmod p\); the two row systems must not be conflated.

The cross-transition row \(\rho_i\) can be zero; this branch is not silently discarded. It has only linear-scale mass. Put \(B=1+M/p\). For each \(D\in A\), the congruence \(P(Z)\equiv P(D)\pmod p\) has at most three residue roots, hence at most \(3B\) physical lifts. Thus there are \(O(nB)\) pairs \((Z,D)\) with zero cross-transition residue. For each such pair the exact record equation fixes
\[
P(X)-P(C)=t+P(Z)-P(D).
\]
If this integer is nonzero, the binary cubic-difference divisor bound gives \(M^{o(1)}\) completions. If it is zero, then \(P(Z)-P(D)=-t\ne0\), so there are only \(M^{o(1)}\) such \((Z,D)\), while \(P(X)=P(C)\) has \(O(n)\) ordered solutions because a cubic has at most three preimages of each value. Therefore the entire \(\rho_i=0\) sector costs
\[
O(M^{o(1)}nB)=n^{1+o(1)}
\]
at the critical scale. It can be deleted from a superlinear maximal-band cell.

Also, after removing the \(O_P(1)\) roots below a fixed threshold, the fixed cubic \(P\) is strictly monotone on the remaining positive integers. The A05 rooted-degree bound \(M^{o(1)}n\) pays records using those finitely many roots. Hence \(P\) is injective as an **integer-valued function on the retained support**. This does not assert injectivity modulo \(p\). Choose the nonzero row's canonical representative \(0\le\widetilde\rho_i<p\), and write
\[
u_i=\widetilde\rho_i+pk_i,\qquad
v_i=\widetilde\rho_i+pk_i'.
\]
If \(\kappa=t/p\), then
\[
\boxed{k_i'-k_i=\kappa,\qquad
\Sigma_i=2\widetilde\rho_i+p\theta_i,\quad
\theta_i:=k_i+k_i'.} \tag{2}
\]
Thus every physical cycle edge contributes a pair of actual chords in one cross-transition row \(\rho_i\), with fixed quotient-lift difference \(\kappa\) and exact midpoint lift \(\theta_i\). This is a concrete atom of A04's same-row transition correlation \(B_{\rho_i,\rho_i}(\kappa)\). The exact \((\rho_i,\theta_i)\) pair is equivalent to \(\Sigma_i\).

A03's subpower \((t,\Sigma)\)-fibre allows \(\Sigma_i\) to be made globally distinct across the packed edges at subpower cost. That does **not** imply that the cross-transition rows \(\rho_i\) are globally distinct: repeated \(\rho_i\) with different midpoint lifts remain possible. Also, A05's tiny-row bound is for the original rows \(g_i\), not automatically for the cross-transition rows \(\rho_i\). Any transfer to A04 must pay this row-size mismatch and preserve the original \(1/N_{g_i}\) normalization.

## 3. A new exact adjacent-edge identity

Two consecutive cycle edges share \(X_{i+1}\). Their transition scores give
\[
v_{i+1}-u_i
=
(P(X_{i+1})-P(c_{i+1}))
-(P(X_{i+1})-P(d_i))
=
P(d_i)-P(c_{i+1}).
\]
Using (1) for both edges, even if their carries are initially denoted \(t_i,t_{i+1}\),
\[
\boxed{
2\bigl(P(d_i)-P(c_{i+1})\bigr)
=
\Sigma_{i+1}-\Sigma_i+t_i+t_{i+1}.
} \tag{3}
\]
On the common-\(t\) A05 cell this becomes
\[
\boxed{
2\bigl(P(d_i)-P(c_{i+1})\bigr)
=
\Sigma_{i+1}-\Sigma_i+2t.
} \tag{4}
\]
The companion roots \(d_i,c_{i+1}\) are distinct. Integer injectivity of \(P\) on the retained support therefore makes
\[
P(d_i)-P(c_{i+1})\ne0
\]
as an integer. Thus the fixed-\((\Sigma_i,\Sigma_{i+1})\) divisor argument below is valid. However, this difference may still be divisible by \(p\). In that case adjacent \(\Sigma\)-residues and adjacent cross-transition rows may coincide. The exact identity identifies this collision precisely:
\[
\rho_i=\rho_{i+1}
\iff
P(d_i)\equiv P(c_{i+1})\pmod p.
\]
This is a two-edge zero-residue condition on companion roots. The one-edge \(\rho=0\) deletion above does not pay it, and no adjacent-row rainbow claim is made.

## 4. Local fibre and the remaining \(n\)-loss

Fix \(t,\Sigma_i,\Sigma_{i+1}\). Equation (4) fixes the nonzero integer
\[
\Delta=P(d_i)-P(c_{i+1})
=t+(\Sigma_{i+1}-\Sigma_i)/2.
\]
Integer injectivity on the retained support and \(d_i\ne c_{i+1}\) make \(\Delta\ne0\). The standard nonzero cubic-difference divisor bound gives \(M^{o(1)}\) choices for \((d_i,c_{i+1})\). For each pair, \(P(X_{i+1})=P(d_i)+u_i\) has at most three roots. The remaining endpoint pairs satisfy the fixed nonzero differences
\[
P(X_i)-P(c_i)=v_i,\qquad
P(X_{i+2})-P(d_{i+1})=u_{i+1},
\]
and each has \(M^{o(1)}\) completions. Therefore
\[
\boxed{
\#\{\text{two-edge paths with fixed }(t,\Sigma_i,\Sigma_{i+1})\}
\le M^{o(1)}.
} \tag{6}
\]
If only the difference \(\Sigma_{i+1}-\Sigma_i\) is fixed, the shared root \(X_{i+1}\) remains free; this divisor argument gives only \(O(M^{o(1)}n)\). Pinning the actual shared root removes that factor. This is the precise true-root-window loss that the B01 fallback must overcome, rather than counting ambient intervals.

## 5. Interface with the existing exact-lift and holonomy work

For the original first-prime chord ratio, B02 proves
\[
\kappa=UQ-JV,\qquad
j-\alpha J=pU,\quad q'-\alpha q=pV,
\]
and a fixed \((\alpha,J,Q,\kappa)\)-fibre has at most
\[
4\left(1+\frac{2(M-1)\gcd(Q,J)}{p|J|}\right)=O(1+M/p)
\]
records at the critical scale. B01's latest branch checkpoint proves a necessary phase-or-lift spread: a superlinear sector must spread jointly over primitive line labels, and either its cofactor phases or its exact first lifts have polynomial support. These are necessary spread statements, not savings.

B04's quadratic-switch correspondence supplies generic finite holonomy after its first three Laurent obstructions, but the split/group-like pure-cube branch still requires exact-lift treatment. B10's \(\beta=0\) stress test confirms that hybrid \(L^2\), local centre fibres, and fixed-shift square-root bounds alone do not control the physical zero frequency.

The new common coordinate package on one actual A05 cycle is therefore
\[
(t,T,\eta;\ \alpha_i,L_i,U_i,V_i;\ \rho_i,\theta_i,\Sigma_i),
\]
with
\[
\kappa=U_iQ_i-J_iV_i,\qquad
\Sigma_i=2\widetilde\rho_i+p\theta_i,
\]
and the adjacent companion identity (4). All variables come from the same physical roots; none may be independently lifted.

## 6. Next discriminating estimate

Prove a weighted bound for the fixed-lag same-row transition atoms \(B_{\rho,\rho}(\kappa)\) **on the actual cycle-selected records**, retaining:
- the midpoint lift \(\theta\) (equivalently exact \(\Sigma\));
- the original first-prime row normalization \(1/N_g\);
- the physical rank-one endpoint coefficients;
- the common exact \((p,t,T,\eta)\) provenance.

The row \(\rho\) must not be silently treated as a tiny A05 row. A08's common-\((p,t,T,\eta)\) linear matching remains a mandatory negative control; B10's abstract zero-mode model remains a warning that local fibres and \(L^2\) are insufficient. No high-height theorem, signed cancellation theorem, or scalar-eighth closure is claimed.

## Source pins

- Main integration base before this cycle-code update: main SHA ff0c53 (the later §7–8 updates are on main).
- A03 transition-sum code: branch research/a03-resultant-energy, head afe6d4f7d0.
- A04 row covariance: branch research/a04-defect-graph, head d2b2b67954.
- A05 physical cycle / common determinant: branch research/a05-deterministic-core, head 1bd2c3dd46.
- B01 line-label phase/lift dichotomy: branch research/aux-b01-height-lattice, head 8f6f122e0e.
- B03 moving exceptional locus: branch research/aux-b03-moving-exceptions, head d53b7cb04401c26cef8fa5a1a6afa431df18ab18.
- B06 large-step chord AP: branch research/aux-b06-chord-progressions, head f4064158d519d9c8c82a625c88d69fd9a8d502a7.
- B07 near-N two-prime repeat cut: branch research/aux-b07-transverse-open-records, head fca68848c7f4d40639fe155d6df797081269eced.
- B08 rational line-direction square/cube-class criterion: branch research/aux-b08-switch-extremizers, head f8880a70e094ca7fe807e1d73e6e78a06a99b05d.
- B09 colored-conic external theorem audit: branch research/aux-b09-anchored-conic-incidence, head 432addd9fd7b6e0120d8c5d3005122e939c22e4f.
- B02 exact second digit: branch research/aux-b02-conic-lift, head 64e6eb6239bb2b1845fd4bd48e7775b2e57ae7f4.
- B04 same-cycle holonomy: branch research/aux-b04-cycle-monodromy, head e6a2d6cdde9e731edc3c41abf85726adfe81a051.
- B10 zero-mode and Vieta audits: branch research/aux-b10-compatibility-audit, head c0cb7d9c42f6fd9197240d3d253d68c91044d158.


## 7. Adjacent cross-transition row collisions are removable at subpower cost

This closes the two-edge zero-residue branch left open after (4), without claiming that the cross-transition rows are globally rainbow.

For an A05 edge \(r_i=(X_i,X_{i+1},c_i,d_i)\), retain the ordering
\[
(x,y,z,w)=(d_i,c_i,X_{i+1},X_i)
\]
and define
\[
u=P(z)-P(x),\qquad v=P(w)-P(y),\qquad
v-u=t.
\]
Since \(p\mid t\), the cross-transition row is
\[
\rho=u\bmod p=v\bmod p.
\]
The already-paid \(\rho=0\) sector is deleted. Thus \(u,v\ne0\).

### Rooted row fibre

Assume \(A\subset[1,M]\), \(p\nmid a_3\) for the leading coefficient of the fixed cubic \(P\), and \(B=\lceil M/p\rceil=O(1)\). For every physical root \(r_0\in A\) and every \(\rho\in\mathbf F_p^\times\),
\[
\boxed{
\#\{(x,y,z,w)\in A^4:
r_0\in\{x,y,z,w\},\
P(z)-P(x)\equiv\rho\pmod p,\
P(w)-P(y)\equiv\rho\pmod p,\
P(x)-P(y)-P(z)+P(w)=t
\}
\ll_P B\,M^{o(1)}.
}
\tag{7}
\]

Indeed, for a fixed physical root in either of the slots \(x,z\), the other member of that chord satisfies one cubic congruence modulo \(p\), hence has at most \(3B\) physical lifts. Once that partner is chosen, the exact nonzero difference \(u\) is fixed, and the other chord has the fixed nonzero difference \(v=u+t\). For a fixed root in either of the slots \(y,w\), the same argument starts with the congruence for \(v\), then fixes \(u=v-t\).

For every nonzero integer \(D\), factor
\[
P(a)-P(b)=(a-b)Q_P(a,b).
\]
The signed gap \(a-b\) divides \(D\); after it is fixed, \(Q_P(a,b)=D/(a-b)\) is quadratic in one endpoint with nonzero leading coefficient \(3a_3\). Therefore
\[
\#\{(a,b)\in A^2:P(a)-P(b)=D\}\le 2\tau(|D|)=M^{o(1)}
\]
for \(|D|\ll_P M^3\). Summing the four possible slots for \(r_0\) gives the explicit bound \(24B\max_{1\le |D|\ll_P M^3}\tau(|D|)\).

### Proper cross-transition coloring

Let \(\mathcal R\) be the current fixed-\((p,t)\), nonzero-\(\rho\) record family, and join two records in a conflict graph if they share any physical root and have the same \(\rho\). By (7), its maximum degree is \(M^{o(1)}\). A greedy independent set therefore retains
\[
\boxed{|\mathcal R'|=|\mathcal R|\,M^{-o(1)}.}
\]
If \(|\mathcal R|\ge n^{1+\gamma-o(1)}\) and \(M\asymp p\asymp n^2\), the retained family still has \(n^{1+\gamma-o(1)}\) records.

For any two retained records that share a physical root, their cross-transition rows are different. More strongly, use equality of \(\rho\) as a **global forbidden edge relation**, even for disjoint records. For a fixed selected edge \(e\) and a graph vertex \(v\), at most one selected edge \(f\) incident to \(v\) can have \(\rho_f=\rho_e\): the independent-set thinning forbids two records of the same \(\rho\) from sharing any of their four roots. Thus the local edge-conflict parameter for this new relation is at most one.

The conflict version of Janzer's rainbow even-cycle theorem used by A05 can therefore be run with this extra relation, alongside the existing physical/arithmetic conflict palette. Every extracted cycle can be required to be **globally rainbow in \(\rho\)**, not merely proper at adjacent edges. The condition survives edge deletion, so the edge-disjoint cycle packing can be repeated with this additional rainbow coordinate. The relevant input is the exact forbidden-relation form in \(\texttt{notes/heavy-fiber-rainbow-cycles.md}\), together with A05's existing conflict palette in \(\texttt{notes/a05-fully-rainbow-active-row-cycle.md}\).

This pays the adjacent collision
\[
\rho_i=\rho_{i+1}
\iff
P(d_i)\equiv P(c_{i+1})\pmod p
\]
at subpower cost and upgrades it to full \(\rho\)-rainbow on each selected cycle. The packed family as a whole need not be globally injective in \(\rho\): equal-row records may occur in different cycles, but they are then disjoint in all four physical roots. Consequently the remaining \(B_{\rho,\rho}(t/p)\) operator is a **cross-cycle, root-disjoint** same-row problem; no same-row pair lies within one extracted cycle. No signed cancellation or scalar-eighth closure follows from this local separation alone.

### Exact regression

Run python experiments/integrator_adjacent_cross_transition_row_checks.py. The exhaustive \(P(X)=X^3\) checks use \(p=31,M=34,t=3906\) and \(p=37,M=40,t=30303\). They enumerate all ordered four-distinct-root records in the largest nonzero fixed-\(t\) cell with \(\rho\ne0\), verify the divisor fibre bound and the rooted \((r_0,\rho)\) counts, then greedily thin to a family with no same-row shared-root pair.

| \(p,M\) | records | maximum rooted row fibre | retained |
|---|---:|---:|---:|
| \(31,34\) | 72 | 5 | 34 |
| \(37,40\) | 90 | 4 | 43 |

These are exact finite checks of the displayed construction and selector, not evidence for the asymptotic theorem; the asymptotic bound is the divisor/congruence argument above.

## 8. Updated live interface

The A05 edge-disjoint cycle packing can now be taken **globally rainbow in the cross-transition row \(\rho\)** on each individual cycle, in addition to its existing rainbow labels. Thus every adjacent companion difference
\[
P(d_i)-P(c_{i+1})\equiv \rho_{i+1}-\rho_i\not\equiv0\pmod p
\]
is a \(p\)-unit. No same-row pair remains within one extracted cycle. The only remaining \(B_{\rho,\rho}(t/p)\) interactions are between different packed cycles; the conflict thinning makes such equal-row records disjoint in all four physical roots.

The B04 tangent-refined color \((\Omega/g,\ell)\) has its own subpower rooted fibre on both finite and infinite tangent charts. Since its conflict relation and the new \(\rho\)-equality relation each have subpower local parameter, they can be added simultaneously to A05's existing Janzer conflict palette. Thus each packed cycle can be required to be rainbow in both \(\rho\) and \((\Omega/g,\ell)\), as well as the existing A05 labels. B04 may use this joint non-cocyclic cycle code when comparing return maps. It must still retain the common exact \((p,t,T)\) and physical lifts. The weighted fixed-lag same-row operator is not yet bounded, and no signed cancellation or scalar-eighth closure is claimed.
