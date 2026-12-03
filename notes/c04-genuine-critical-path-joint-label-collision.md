# C04 checkpoint 46 — genuine retained critical-path joint-label collision is already p^{-1} scale

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED direct weighted collision theorem on the actual retained two-port path graph. No Cartesian rectangle completion. Scalar eighth remains OPEN only at insertion of this local critical-center estimate into the global scalar lower / noncritical branches.

C03 checkpoint 77 gives the crucial scope correction:

> the critical root-private two-edge B04 path carrier contains only the two
> actual selected edges; one may not synthesize the two missing cross edges
> and invoke a source-target rectangle \(S_4\) theorem.

The correct target is therefore a collision estimate for the **genuine path
label itself**.

This checkpoint proves such an estimate directly on the actual retained
two-port walk graph at a fixed critical center.

Let \(q\) be one physical center record.  The deterministic C02 port split
gives two leaf sets
\[
L_q,\qquad R_q,
\]
and the actually retained cross-code two-port walks form a bipartite graph
\[
E_q\subset L_q\times R_q.
\]

For a left leaf \(s\), use the genuine physical label relative to the fixed
left source port of \(q\):
\[
g_L(s)=
\bigl(\zeta_L(s),\nu_L(s)\bigr)
\in
G:=\mathbf F_p\times\mathbf F_p^\times .
\]
For a right leaf \(u\), use the analogous label relative to the fixed right
source port:
\[
g_R(u)=
\bigl(\zeta_R(u),\nu_R(u)\bigr)\in G.
\]

For one actual retained walk
\[
W=(s,q,u)\in E_q
\]
define its genuine relative path label
\[
\boxed{
\Lambda(W)
=
g_R(u)g_L(s)^{-1}
=
\bigl(
\zeta_R(u)-\zeta_L(s),
\,
\nu_R(u)\nu_L(s)^{-1}
\bigr).
}
\tag{1}
\]

The additive coordinate is exactly the oriented multi-level B04 voltage of
the two selected path edges, and the multiplicative coordinate is the actual
B09 quotient-phase holonomy.  No new frequency is introduced.

Write the original outer-record weights
\[
m_v=\frac1{N_{g(v)}}.
\]
The actual walk mass and edge-square load at \(q\) are
\[
\boxed{
p_q
=
\sum_{(s,u)\in E_q}m_sm_u,
}
\tag{2}
\]
\[
\boxed{
j_q
=
\sum_{v\in L_q\cup R_q}m_v^2
}
\tag{3}
\]
(up to the repository's harmless convention when a neighbor appears in both
port copies; using separate left/right copies only improves the bound).

For \(h\in G\), let
\[
\rho_q(h)
=
\sum_{\substack{(s,u)\in E_q\\
\Lambda(s,q,u)=h}}
m_sm_u .
\tag{4}
\]

Then

\[
\boxed{
\sum_{h\in G}\rho_q(h)^2
\le
M^{o(1)}\,j_q\,p_q .
}
\tag{5}
\]

In particular, at the critical center selected by C08,
\[
\frac{p_q}{j_q}
\ge
n^{2-\varepsilon-o(1)},
\tag{6}
\]
so

\[
\boxed{
\sum_h\rho_q(h)^2
\le
n^{-2+\varepsilon+o(1)}p_q^2
=
p^{-1+O(\varepsilon)+o(1)}p_q^2.
}
\tag{7}
\]

This is a direct first-prime-scale collision saving on the **actual scalar
path support**.  It does not use the forbidden rectangle completion from
C03 checkpoint 77.

---

## 1. All-row rooted joint-label cells are subpower

C01's exact all-cross-row theorem proves:

\[
\boxed{
\text{fixed physical source chord}
+
\text{fixed nonzero }\zeta
+
\text{fixed }\nu
\Longrightarrow
O(1)
\text{ geometric target chords},
}
\tag{8}
\]
with explicit geometric constant \(32\).

Restoring the original fixed-\(t\) decorated leaf-record provenance costs
only \(M^{o(1)}\).

Therefore, for either port separately,
\[
\boxed{
\max_{g\in G}
\#\{v:g_{\rm port}(v)=g\}
\le
D,
\qquad
D=M^{o(1)}.
}
\tag{9}
\]

The two ports may use different fixed source chords of the center record.
That does not matter: (9) holds separately for each source.

---

## 2. One prescribed relative path label has subpower graph degree

Fix
\[
h\in G.
\]
Let
\[
E_q(h)
=
\{(s,u)\in E_q:
g_R(u)g_L(s)^{-1}=h\}.
\tag{10}
\]

Fix a left vertex \(s\).  Equation (10) forces
\[
g_R(u)=h\,g_L(s).
\tag{11}
\]
By the right-port cell cap (9), there are at most \(D\) such \(u\).

Thus
\[
\deg_{E_q(h)}(s)\le D.
\tag{12}
\]

Likewise, fixing \(u\) forces
\[
g_L(s)=h^{-1}g_R(u),
\]
so
\[
\deg_{E_q(h)}(u)\le D.
\tag{13}
\]

Hence
\[
\boxed{
\Delta(E_q(h))\le D=M^{o(1)}
}
\tag{14}
\]
on both bipartite sides.

This is a theorem about the actual retained path support \(E_q\); no missing
cross edge is added.

---

## 3. Matching cover of one path-label class

By König edge-colouring, the bipartite graph \(E_q(h)\) is the disjoint
union of at most \(D\) matchings:
\[
E_q(h)=
\bigsqcup_{\sigma\le D}\mathcal M_{h,\sigma}.
\tag{15}
\]

For one matching,
\[
\begin{aligned}
\sum_{(s,u)\in\mathcal M_{h,\sigma}}m_sm_u
&\le
\frac12
\sum_{(s,u)\in\mathcal M_{h,\sigma}}
(m_s^2+m_u^2)\\
&\le
\frac12
\left(
\sum_{s\in L_q}m_s^2
+
\sum_{u\in R_q}m_u^2
\right)\\
&\le
j_q.
\end{aligned}
\tag{16}
\]

Therefore
\[
\boxed{
\rho_q(h)
\le
D\,j_q.
}
\tag{17}
\]

This is the weighted analogue of a bounded path-label colour degree.

---

## 4. Sum the genuine path-label collision

The label classes partition the actual retained walks, so
\[
\sum_h\rho_q(h)=p_q.
\tag{18}
\]

Combining (17) and (18),
\[
\begin{aligned}
\sum_h\rho_q(h)^2
&\le
\left(\max_h\rho_q(h)\right)
\sum_h\rho_q(h)\\
&\le
D\,j_q\,p_q.
\end{aligned}
\]

Thus
\[
\boxed{
\sum_h\rho_q(h)^2
\le
M^{o(1)}j_qp_q.
}
\tag{19}
\]

No dyadic comparability of leaf weights is needed.

---

## 5. Critical center gives the missing strict gain automatically

C08's critical-saturation inverse writes
\[
P=\sum_qm_q^2p_q,
\qquad
K=\sum_qm_q^2j_q,
\]
and on the critical edge-uniform branch selects one actual center \(q_*\)
with
\[
\boxed{
\frac{p_{q_*}}{j_{q_*}}
\ge
\frac PK
\ge
n^{2-\varepsilon-o(1)}.
}
\tag{20}
\]

Hence
\[
j_{q_*}
\le
n^{-2+\varepsilon+o(1)}p_{q_*}.
\tag{21}
\]

Substitute into (19):
\[
\boxed{
\sum_h\rho_{q_*}(h)^2
\le
n^{-2+\varepsilon+o(1)}
p_{q_*}^2.
}
\tag{22}
\]

At the good first-prime scale
\[
p=n^{2+o(1)},
\]
this is one full first-prime power of collision dispersion.

Crucially, it is **not** the already-spent matching-cover normalization.
It is a second structural fact forced only after near-equality selects a
center with very large local ratio \(p_q/j_q\).

---

## 6. Relation to integrator checkpoint 969caa44

The integrator proves a joint-label Young bound on the complete rooted leaf
measure:
\[
\|\mu*\widetilde\mu\|_2^2
\le
M^{o(1)}\beta P_{\rm leaf}^3.
\]

Equation (19) is the support-exact version needed after C03 checkpoint 77:

- it uses only the actual retained two-port edge set \(E_q\);
- it does not complete \(E_q\) to all leaf pairs;
- it preserves the exact walk weights \(m_sm_u\);
- it naturally uses the same local statistic \(j_q\) that selected the
  critical center.

Thus (19) is directly typed for the critical scalar path carrier.

---

## 7. Refinements only improve the estimate

C03 checkpoint 77 proposes the fuller genuine path state
\[
\Lambda_{\rm full}
=
(t_1,t_2,\mathcal V_{\rm path},\nu_{\rm path},
\text{turn code},\ldots).
\tag{23}
\]

The label in (1) is a **coarsening** of that state: it retains the physical
voltage and quotient holonomy but forgets exact levels/turn decorations.

Splitting a nonnegative mass cell into finer labels can only decrease its
\(L^2\) collision:
\[
\sum_{\Lambda_{\rm full}}\rho(\Lambda_{\rm full})^2
\le
\sum_h\rho_q(h)^2.
\tag{24}
\]

Therefore (22) automatically applies to the full exact path label requested
by C03.

There is no need for a new pointwise global path decoder merely to obtain
the critical-center collision saving.

---

## 8. What remains

This checkpoint closes the **local critical-center path collision** target.

The remaining proof task is global normalization/placement:

1. identify the precise scalar lower quantity that near-saturates the
   matching-cover critical line;
2. retain the center index until after applying (19);
3. use the original repeated-center factor \(m_q^2\), not a flattened center
   count;
4. show that a scalar counterexample near the \(n^4\) line requires
   path-label collision larger than (22), or else loses a fixed power before
   the center sum.

If the scalar lower is a positive sum of the centerwise path-label
collisions, (22) gives an immediate strict \(p^{-1+o(1)}\) improvement on
the critical center.

If it coherently couples different centers before the collision is formed,
that cross-center synthesis is now the exact remaining operator.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
