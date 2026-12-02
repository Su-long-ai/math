# Integrator — exact two-transition code on a physical rainbow cycle

**Status: PROVED exact identities, row-lift interpretation, and local fibre bounds. Main scalar eighth remains OPEN.**

This note joins A03's exact transition-sum coordinate, A04's quotient-lift covariance, A05's physical cycle, and B02's exact second digit. It does not assert the missing weighted estimate.

## 1. Native edge orientation versus cycle traversal

A05's stored graph is bipartite: every native record is oriented from its fixed left role to its fixed right role and has the same exact native level \(t\ne0\), with \(p\mid t\). A simple cycle in this graph is undirected. Its traversal therefore alternates between using a native edge forwards and backwards.

For the traversal-labelled edge
\[
r_i=(X_i,X_{i+1},c_i,d_i),
\]
a backwards traversal means that the stored native record \((x,y,c,d)\) is replaced by
\[
(y,x,d,c).
\]
Consequently
\[
t_i:=P(X_i)-P(X_{i+1})-P(c_i)+P(d_i)
=(-1)^{i-1}\sigma t,\qquad \sigma\in\{1,-1\}.
\]
The midpoint
\[
\Sigma_i=P(X_i)+P(X_{i+1})-P(c_i)-P(d_i)
\]
is unchanged by reversal, while the two cross-transition scores are interchanged.

Put
\[
u_i=P(X_{i+1})-P(d_i),\qquad
v_i=P(X_i)-P(c_i).
\]
Then, with the actual traversal sign,
\[
v_i-u_i=t_i,\qquad u_i+v_i=\Sigma_i,
\]
and hence
\[
\boxed{u_i=(\Sigma_i-t_i)/2,\qquad
v_i=(\Sigma_i+t_i)/2.}\tag{1}
\]
Since \(p\mid t_i\), the two transitions have one common cross-transition row
\[
\rho_i:=u_i\bmod p=v_i\bmod p.
\]
This row is invariant under reversing the edge. It is not the original first-prime row \(g_i=P(d_i)-P(c_i)\bmod p\); the two row systems must not be conflated.

For the nonzero row choose \(0\le\widetilde\rho_i<p\) and write
\[
u_i=\widetilde\rho_i+pk_i,\qquad
v_i=\widetilde\rho_i+pk_i'.
\]
If \(\kappa=t/p\), then the exact quotient-lift relations are
\[
\boxed{k_i'-k_i=t_i/p=(-1)^{i-1}\sigma\kappa,\qquad
\Sigma_i=2\widetilde\rho_i+p\theta_i,\quad
\theta_i=k_i+k_i'.}\tag{2}
\]
Thus the quotient-lift difference alternates along the traversal; the exact midpoint lift \(\theta_i\) does not. Any use of \(B_{\rho,\rho}(\kappa)\), B02's exact lift formula, or a signed determinant must keep this orientation sign. Storing every edge in native orientation and inverting the correspondence on backwards steps is equivalent, but mixing the two conventions is not.

The \(\rho_i=0\) sector is still only linear-scale. Put \(B=1+M/p=n^{o(1)}\). For each \(D\in A\), the congruence \(P(Z)\equiv P(D)\pmod p\) has at most three residue roots and hence at most \(3B\) physical lifts, so there are \(O(nB)\) possible pairs \((Z,D)\). For either traversal sign \(t_i=\pm t\), the exact record equation fixes
\[
P(X)-P(C)=t_i+P(Z)-P(D).
\]
If this is nonzero, the binary cubic-difference divisor bound gives \(M^{o(1)}\) completions. If it is zero, then \(P(Z)-P(D)=-t_i\ne0\), so there are only \(M^{o(1)}\) such \((Z,D)\), while \(P(X)=P(C)\) has at most \(O(n)\) ordered choices. The entire zero-row sector is therefore \(O(M^{o(1)}nB)=n^{1+o(1)}\) and can be deleted from a superlinear maximal-band cell.

After removing the \(O_P(1)\) roots below a fixed threshold, \(P\) is strictly monotone on the retained positive support, hence injective there as an integer-valued function. This does not assert injectivity modulo \(p\). The A05 rooted-degree bound pays the records using the finitely many removed roots.

## 2. The exact adjacent-turn identity

Two consecutive traversal edges share \(X_{i+1}\). Directly,
\[
\begin{aligned}
v_{i+1}-u_i
&=(P(X_{i+1})-P(c_{i+1}))
 -(P(X_{i+1})-P(d_i))\\
&=P(d_i)-P(c_{i+1}).
\end{aligned}
\]
Using (1), for arbitrary signed carries,
\[
\boxed{
2(P(d_i)-P(c_{i+1}))
=\Sigma_{i+1}-\Sigma_i+t_i+t_{i+1}.
}\tag{3}
\]
On an actual bipartite cycle \(t_{i+1}=-t_i\). Therefore the exact identity is
\[
\boxed{
D_i:=\frac{\Sigma_{i+1}-\Sigma_i}{2}
=P(d_i)-P(c_{i+1}).
}\tag{4}
\]
There is **no \(+t\) offset**. This is the sign correction required by the alternating traversal. In particular, \(D_i\) is an integer.

Modulo \(p\),
\[
D_i\equiv \rho_{i+1}-\rho_i\pmod p.
\]
Thus the already-proved global \(\rho\)-rainbow condition on each packed cycle makes every \(D_i\) a \(p\)-unit. If the prescribed-turn-modulus construction is also used, \(m\mid D_i\); the turn is then a genuine nonzero \(m\)-chord and a \(p\)-unit simultaneously.

The exact collision criterion remains
\[
\rho_i=\rho_{i+1}
\iff P(d_i)\equiv P(c_{i+1})\pmod p.
\]
The one-edge deletion \(\rho_i=0\) does not pay this two-edge collision; the global \(\rho\)-conflict thinning in §7 does.

## 3. Correct two-edge fibre bound

Fix the native \(t\), the traversal parity (so \(t_i,t_{i+1}\) are known), and the two exact midpoint labels \(\Sigma_i,\Sigma_{i+1}\). Equation (4) fixes
\[
D_i=P(d_i)-P(c_{i+1})
=(\Sigma_{i+1}-\Sigma_i)/2.
\]
The companion roots \(d_i,c_{i+1}\) are distinct within the physical cycle. Integer injectivity of \(P\) on the retained support gives \(D_i\ne0\). For a fixed nonzero integer \(D\),
\[
\#\{(a,b)\in A^2:P(a)-P(b)=D\}
\le 2\tau(|D|)=M^{o(1)},
\]
because \(a-b\mid D\), and fixing the signed gap leaves a quadratic equation in one endpoint.

Once \((d_i,c_{i+1})\) is chosen, \(P(X_{i+1})=P(d_i)+u_i\) has at most three integer roots. The remaining two endpoint pairs satisfy the fixed nonzero differences
\[
P(X_i)-P(c_i)=v_i,\qquad
P(X_{i+2})-P(d_{i+1})=u_{i+1},
\]
and each has \(M^{o(1)}\) completions on the cleaned nonzero-row support. Therefore
\[
\boxed{
\#\{\text{two-edge paths with fixed }(t,\Sigma_i,\Sigma_{i+1})
\}\le M^{o(1)}.
}\tag{5}
\]
If only \(\Sigma_{i+1}-\Sigma_i\) is fixed, the shared root \(X_{i+1}\) remains free and this argument gives only \(O(nM^{o(1)})\). Pinning the actual shared root removes that factor. This is the precise true-root-window loss; it must not be replaced by a count of ambient intervals.

## 4. Exact \(\Sigma\) is a usable cycle colour

For a fixed signed \(t_i\) and exact \(\Sigma_i\), the two nonzero transition differences \(u_i,v_i\) are fixed. Each is a nonzero cubic-difference value and has \(M^{o(1)}\) ordered endpoint lifts. Hence the full four-root fibre at fixed \((t_i,\Sigma_i)\) is \(M^{o(1)}\). If one physical root is prescribed, the other endpoint on its transition chord has at most three integer choices, and the remaining chord has \(M^{o(1)}\) completions. The rooted fibre is therefore also \(M^{o(1)}\).

This is A03's exact transition-sum theorem. It allows equality of the integer \(\Sigma\) to be added as a global forbidden edge relation in A05's Janzer palette at subpower cost. A packed edge family can be made globally injective in exact \(\Sigma\), not merely in \(\Sigma\bmod p\). The sign alternation does not affect the fibre bound because there are only the two signed levels \(t,-t\).

Unlike the graph-edge carry, \(\Sigma_i\) is not a one-root coboundary. Its cycle sum is not forced to vanish by \(\sum_i(P(X_i)-P(X_{i+1}))=0\). Thus it is a legitimate non-cocyclic integer label, although distinctness alone is not cancellation.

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

## 9. Prescribed turn moduli and the exact path code

The support-integration branch supplies a second, independent result on the **same native high-prime A05 graph**. For every prescribed integer
\[
2\le m\le n^{\gamma-\epsilon},\qquad \gamma=\delta_*/4,
\]
clone the left and right graph vertices to \((x,c\bmod m)\) and \((y,d\bmod m)\). The clone graph has at most \(nm\) vertices and the same \(E\ge n^{1+\gamma-o(1)}\) native edges. Distinct native edges cannot become parallel. Adding the conflict relation between clones with the same projected physical root, together with the existing bounded rooted conflicts, keeps Janzer's local conflict parameter fixed. Choose fixed \(k\) with
\[
1+\gamma>(1+\beta)(1+1/k),\qquad \beta=\log_n m.
\]
Janzer's theorem and edge deletion then give \(n^{1+\gamma-o(1)}\) edge-disjoint cycles, each simple on physical roots and with every actual turn gap divisible by this **prescribed** \(m\). No condition \(m\mid t\) is needed.

On each connected clone component the two cross-score banks are locked to \(a\) and \(a-t\bmod m\). They are distinct when \(m\nmid t\). These are turn chords between consecutive companion endpoints; this is not a claim that every native graph edge has an \(m\)-divisible physical gap. The exact regression includes \(m=2,3,5,7,11\), with \(11\mid t\) as the allowed coincident-bank boundary case.

There is also a true three-edge path code. For a traversal-signed three-edge path, let
\[
D_1=P(d_1)-P(c_2),\qquad D_2=P(d_2)-P(c_3).
\]
Fixing the exact pair \((D_1,D_2)\), without fixing an absolute midpoint or anchor, first recovers \((d_1,c_2,d_2,c_3)\) at divisor cost. The middle edge then fixes the nonzero difference \(P(X_2)-P(X_3)\); the two outer edges fix two further nonzero differences. Thus the ten physical roots of the path have only \(M^{o(1)}\) lifts for a fixed exact pair \((D_1,D_2)\). With \(m\)-cloning, the clean path count is
\[
\gg E(E/(nm))^2=n^{1+3\gamma-o(1)}m^{-2}.
\]
The realized pair of turn cofactors modulo \(p\) can additionally avoid any pre-supplied list of \(n^{\gamma-\beta-\epsilon'}\) bounded-degree plane curves, by the rooted cofactor cap. This is a path-support statement, not an upper bound for the full signed weight.

The independent curved-score chart is a **different witness**: it lives on the smaller-prime energy-sealed clique with \(p\asymp n^{1+\delta/2}\), \(q\asymp n^{.02\delta}\), and \(Q=q^2\), rather than the A05 graph with \(p\asymp n^2\). It supplies common quadratic digit charts, vector-parallelogram rejection, a per-pair-of-\(p\)-cells Bézout fibre at most six, and an optional common minimum physical depth. It does not bound arbitrary scalar equal differences. Neither support may be substituted for the other or silently glued to the native \(m\)-turn graph.

## 10. Shared-anchor cycle family and formal jet invariants

A05's repeated edge-disjoint rainbow-cycle extraction gives
\[
\mathcal C\gg n^{1+\gamma-o(1)}
\]
cycles of one fixed length \(L=2k\), all from the same exact native \((p,t,T)\) cell and common lifted-shift packet. There are at most \(n\) physical graph vertices, so
\[
\sum_v\#\{C\in\mathcal C:v\in C\}=L\mathcal C
\]
forces one physical anchor \(v_*\) to lie on at least
\[
\boxed{\gg n^{\gamma-o(1)}}
\]
different packed cycles. The cycles are edge-disjoint and individually simple/rainbow; they may share additional vertices. No cross-cycle vertex-disjointness is asserted. On a smooth unramified B04 chart, each cycle defines a local return germ at the same anchor. For backwards edges the germ must use the inverse correspondence, in agreement with the signed convention in §§1–3.

For two invertible germs
\[
F(x)=\lambda_Fx+a_Fx^2+O(x^3),\qquad
G(x)=\lambda_Gx+a_Gx^2+O(x^3),
\]
the commutator \(F^{-1}\circ G^{-1}\circ F\circ G\) has quadratic coefficient
\[
\boxed{
\kappa_2(F,G)=
\frac{a_G(1-\lambda_F)}{\lambda_G}
+\frac{a_F(\lambda_G-1)}{\lambda_F}.
}\tag{6}
\]
If \(\lambda_F,\lambda_G\ne1\), put
\[
\chi(F)=\frac{a_F}{\lambda_F(\lambda_F-1)}.
\]
Then
\[
\boxed{
\kappa_2(F,G)
=(\lambda_G-1)(1-\lambda_F)\bigl(\chi(G)-\chi(F)\bigr).
}\tag{7}
\]
Thus among cycles with nontrivial multipliers, pairwise second-order commutation forces one common scalar \(\chi\). If \(\lambda_F=1\ne\lambda_G\), then \(\kappa_2=a_F(\lambda_G-1)\); if \(\lambda_G=1\ne\lambda_F\), then \(\kappa_2=a_G(1-\lambda_F)\).

When both multipliers equal one, the quadratic commutator term vanishes automatically. Write
\[
F=x+ax^2+bx^3+O(x^4),\qquad
G=x+cx^2+dx^3+O(x^4).
\]
The first possible term is
\[
\boxed{
F^{-1}G^{-1}FG
=x+\bigl(ac(c-a)+bc-ad\bigr)x^4+O(x^5).
}\tag{8}
\]
If \(a,c\ne0\), this coefficient is
\[
ac\bigl(\psi(F)-\psi(G)\bigr),\qquad
\psi(F)=b/a-a.
\]
If \(a=0,c\ne0\), it is \(bc\), so fourth-order commutation forces \(b=0\). If all \(a\)'s vanish, higher jets are required.

There is a useful path version. Suppose three actual paths \(H_i\) join the same two anchors and have expansions
\[
H_i(x)=\mu x+\nu_i x^2+\kappa_i x^3+O(x^4)
\]
with a common nonzero \(\mu\). The two cycles \(C_{12}=H_1^{-1}\circ H_2\) and \(C_{13}=H_1^{-1}\circ H_3\) are tangent to the identity. Put \(\zeta_i=\mu\kappa_i-\nu_i^2\). Direct composition gives
\[
\boxed{
\kappa_4(C_{12},C_{13})
=-\frac1{\mu^3}
\det\begin{pmatrix}
1&\nu_1&\zeta_1\\
1&\nu_2&\zeta_2\\
1&\nu_3&\zeta_3
\end{pmatrix}.
}\tag{9}
\]
Thus a nonzero fourth-order commutator is exactly a noncollinearity condition on three path-jet points.

These are formal algebraic reductions, not yet an arithmetic noncommutativity theorem. The live target is now precise: on the actual common-\((p,t,T)\) shared-anchor family, show that the cycle germs cannot all lie in the common-\(\chi\) locus, or in the tangent-to-identity common-\(\psi\)/collinearity locus, except on a physically negligible component. The two-increment path code and its bounded-degree curve avoidance are candidate inputs, but the current proof does **not** yet express the full-cycle jet invariants as bounded-degree functions of that two-coordinate code. That elimination is the next subclaim. B04's finite-field commutator witnesses are not integer common-\((p,t,T)\) witnesses and cannot substitute for it.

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

The rooted-fibre statement here is in native stored orientation with carry (t). A backwards traversal uses ((y,x,d,c)), carry (-t), and swaps (u,v); the row (ho), congruence count, and divisor bound are unchanged.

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
