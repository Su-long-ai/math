# C04 checkpoint 86 — the absolute shift value is not an extra source coordinate; only its large translate-overlap is arithmetic

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED typing/dimension correction for the absolute-shift frontier. Scalar eighth remains OPEN at translate-overlap rigidity.

The current handoff correctly identifies the partner-dependent group shift
\[
a_f\in G_q=\mathbf F_q\times\mathbf F_q^\times
\]
as the datum lost by all finite **relative** templates.

However, one must distinguish two very different statements:

1. **the value of \(a_f\);**
2. **the fact that this same value supports \(K^{1-o(1)}\) physical correspondences on both ports.**

Only the second can constrain the moving partner center.

The scalar value \(a_f\) is an auxiliary translation parameter chosen from a large cross-correlation. It is not, by itself, a new rational function of the partner center variables.

In particular, after the CP83 fixed-target reduction, fixing
\[
T(f),\qquad
\ell_f(s_*),\qquad
\rho_f(u_*),\qquad
a_f
\]
does **not** generically cut the remaining source curve.

The equations containing \(a_f\) merely recover anchor-side leaves in the already fixed anchor center-pair \(e_0\).

Thus the correct P0 is not a Jacobian for
\[
f\mapsto a_f.
\]

It is a **translated-image overlap theorem**:

> classify when the one-port physical label images of \(e_0\) and \(f\) have \(K^{1-o(1)}\) incidences after one common translation \(a_f\), simultaneously on both ports.

This is the first place where the popularity of \(a_f\), rather than its value, enters.

---

## 1. The CP73 correspondence equations

For one partner center-pair \(f\), CP73 gives one group element \(a_f\) and two large correspondence graphs
\[
\mathcal A_f
=
\{(s,s'):
\ell_{e_0}(s)\ell_f(s')^{-1}=a_f\},
\tag{1}
\]
\[
\mathcal B_f
=
\{(u,u'):
\rho_{e_0}(u)\rho_f(u')^{-1}=a_f^{-1}\},
\tag{2}
\]
with
\[
|\mathcal A_f|,
|\mathcal B_f|
=
K^{1-o(1)}.
\tag{3}
\]

The all-boundary point-fibre theorem gives subpower degree on both sides.

So \(a_f\) is a **popular translation between two physical label sets**.

Nothing in its definition says that \(a_f\) is uniquely or algebraically attached to \(f\) independently of the outer records.

---

## 2. CP83 fixes partner targets but leaves anchor inputs moving

Checkpoint 83 fixes physical partner-side outer records
\[
s_*,u_*
\]
for \(K^{1-o(1)}\) partners.

For every such \(f\), there exist anchor-side leaves
\[
\widetilde s_f,\widetilde u_f
\]
with
\[
\ell_{e_0}(\widetilde s_f)
=
a_f\,\ell_f(s_*),
\tag{4}
\]
\[
\rho_{e_0}(\widetilde u_f)
=
a_f^{-1}\rho_f(u_*).
\tag{5}
\]

Now suppose that, in addition, the three quantities
\[
T(f),\qquad
L_f:=\ell_f(s_*),\qquad
R_f:=\rho_f(u_*)
\tag{6}
\]
are prescribed.

C08's fixed-target dimension audit shows that the source fibre in \(f\) is still generically one-dimensional.

Fix also one numerical value
\[
a_f=a.
\tag{7}
\]

Equations (4)--(5) become
\[
\ell_{e_0}(\widetilde s_f)=aL_f,
\qquad
\rho_{e_0}(\widetilde u_f)=a^{-1}R_f.
\tag{8}
\]

But \(e_0\) is fixed.

The all-boundary one-port theorem says each prescribed label on the right side of (8) has only \(M^{o(1)}\) physical anchor leaves.

Therefore (8) determines
\[
(\widetilde s_f,\widetilde u_f)
\]
up to subpower multiplicity.

It supplies **no additional equation in the center variables of \(f\)** beyond the already-fixed \(L_f,R_f\).

So the residual one-dimensional partner source family survives.

---

## 3. Incidence-variety formulation

Let \(X\) be one live irreducible six-dimensional partner center-pair component.

Let
\[
F:X\dashrightarrow
\mathbf A^1\times G_q\times G_q
\]
be the fixed-target map
\[
F(f)=
\bigl(T(f),L_f,R_f\bigr).
\tag{9}
\]

On the generic locus,
\[
\dim F^{-1}(y)\ge1.
\tag{10}
\]

Fix
\[
y=(T_0,L_0,R_0)
\]
and one group shift \(a\).

Let \(S_a(L_0)\) be the finite/subpower set of anchor leaves satisfying
\[
\ell_{e_0}(s)=aL_0,
\]
and \(U_a(R_0)\) the analogous right set.

Consider the augmented incidence fibre
\[
\mathcal I_{y,a}
=
\{
(f,s,u):
F(f)=y,\ 
s\in S_a(L_0),\
u\in U_a(R_0)
\}.
\tag{11}
\]

The projection
\[
\mathcal I_{y,a}\to F^{-1}(y)
\]
has finite fibres and, whenever the anchor sets are nonempty, is a finite cover.

Hence
\[
\boxed{
\dim \mathcal I_{y,a}
=
\dim F^{-1}(y)
\ge1.
}
\tag{12}
\]

This proves formally that the shift value does not supply the missing source equation.

---

## 4. Why the popularity condition is different

The real CP73 information is not the existence of one pair (4)--(5).

It is
\[
|\mathcal A_f|,
|\mathcal B_f|
=
K^{1-o(1)}.
\tag{13}
\]

Thus a single shift \(a_f\) makes the translated label images overlap on a near-linear physical set:
\[
\ell_{e_0}(L_{\rm anchor})
\cap
a_f\,\ell_f(L_{\rm partner})
\]
and
\[
\rho_{e_0}(R_{\rm anchor})
\cap
a_f^{-1}\rho_f(R_{\rm partner})
\]
both have near-linear weighted incidence.

That is a **functional/image-level condition** on \(f\).

A large overlap can force:

- equality of algebraic image components;
- a low-degree correspondence between target parameter curves/surfaces;
- a group-action symmetry;
- or an exact arithmetic carrier.

None of those conclusions follows from the single scalar value \(a_f\).

So the correct object is
\[
\boxed{
\text{source pair }f
+\text{ popular translate }a_f
+\text{ large overlap graphs }\mathcal A_f,\mathcal B_f.
}
\tag{14}
\]

---

## 5. Consequence for the current handoff

The phrase

> exact carry / center score / lift \(\mapsto a_f\)

is safe only if interpreted as a theorem about **popular-shift sets**, not as an ordinary single-valued rational map.

A proof should establish one of:

### A. Translate-overlap rigidity

If both overlaps (13) are \(K^{1-o(1)}\), then the partner source lies on a proper bounded-degree characteristic-zero locus.

### B. Popular-shift sparsity

For one fixed exact carry/score/lift state, only \(M^{o(1)}\) shifts \(a\) can support overlap of size \(K^{1-o(1)}\).

This is a statement about high correlation, not point evaluation.

### C. Genuine symmetry classification

A positive-dimensional family of partners with large translated overlap is induced by an explicit group action (reflection/scaling/backtrack/isogeny), then routed to an existing paid carrier.

### D. Physical countermodel

Construct a synchronized exact-\(h\), fixed-p-row, root-private family in which a continuum/polynomial family of partner sources admits large translated overlaps.

That would kill the spectral source-recovery route cleanly.

---

## 6. Parallel-boundary branch fits this correction

In the parallel-boundary branch, root privacy fixes the two outer records and finite role refinement fixes the physical target chords.

This is useful because the label maps can then be compared on common fixed physical targets.

But even there, one equality at a fixed target only samples the translated overlap at one point.

The arithmetic leverage comes from the fact that the **same center edge** originally carries
\[
K^{1-o(1)}
\]
outer words in the fixed word cell, so the translated correspondence remains large.

Thus the parallel-boundary successor should retain the full matching/correspondence graph, not collapse immediately to the one boundary pair.

---

## 7. Highest-value next calculation

Use the fixed exact level / synchronized strip to parameterize the outer-record family on one port, and compare the two maps
\[
\ell_{e_0},
\qquad
a\,\ell_f
\]
as algebraic correspondences.

The next discriminating theorem is:

\[
\boxed{
|\mathcal A_f|\ge K^{1-o(1)}
\Longrightarrow
\text{either a bounded-degree source alignment holds or the exact-lift
parameter set is itself structured.}
}
\tag{15}
\]

Then impose the right-port overlap with the inverse same \(a\).

This is stronger and correctly typed than adding the scalar \(a\) as a sixth Jacobian coordinate.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
