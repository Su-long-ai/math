# C04 checkpoint 95 — broad companion derivative is arithmetic information, not a free two-port operator saving

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED operator-typing correction for checkpoint 94 Branch B. Scalar eighth remains OPEN.

Checkpoint 94 splits one heavy fixed-\((e,d,b)\) one-port derivative fibre into:

- a companion-complete concentrated branch; or
- a broad companion derivative branch with
  \[
  \sum_c n(c)^2
  \le
  K^{-\delta}|A|^2.
  \tag{1}
  \]

The second statement is a genuine physical collision saving for the alternate port label evaluated on the **same physical record pairs**.

However, it is not automatically an \(L^2\) saving in the actual C02 two-port scalar operator.

The reason is exact Hilbert typing.

C02's physical two-port construction uses a deterministic port polarization of the outer-neighbor records:
\[
\mathcal N_e
=
L_e\sqcup R_e.
\tag{2}
\]
An actual two-port walk through the center has the form
\[
(s,e,u),
\qquad
s\in L_e,\quad u\in R_e.
\tag{3}
\]

The left atom carries the left physical port label of \(s\); the right atom carries the right physical port label of \(u\).

A record assigned to \(L_e\) is not simultaneously a right-shore atom in the same carrier.

Therefore, on a left heavy pair
\[
(s,s+d),
\]
the quantity
\[
\partial_d\rho_e(s)
\tag{4}
\]
is a perfectly legitimate deterministic physical observable, but it is a **counterfactual alternate-port evaluation** relative to the already-selected two-port Hilbert state.

Equation (1) cannot simply be inserted as though the actual left atom were already indexed by both
\[
\partial_d\ell_e(s)
\quad\text{and}\quad
\partial_d\rho_e(s).
\]

Doing so would duplicate one physical neighbor across both shores and would require a new norm calculation.

Thus:
\[
\boxed{
\text{CP94-B gives arithmetic delocalization, not a free scalar operator factor.}
}
\tag{5}
\]

---

## 1. Physical labels exist before polarization

For every full center record \(e\) and every outer record \(s\), C02's finite role dictionary defines the two physical source-port evaluations
\[
\ell_e(s),
\qquad
\rho_e(s)
\tag{6}
\]
after one bounded role refinement.

So checkpoint 94 is mathematically well-defined.

The companion label does not invent a root, character, voltage, or code.

But existence of the label is weaker than membership of that label in the chosen Hilbert atom.

---

## 2. Actual carrier uses one shore per outer neighbor

The two-port lower is obtained by polarizing the neighbor family into two disjoint sets.

For the resulting carrier, one monomial has two different outer slots:
\[
(s,u).
\]

Its physical word label is schematically
\[
\ell_e(s)\rho_e(u).
\tag{7}
\]

There is no monomial of the form
\[
\ell_e(s)\rho_e(s)
\]
created merely because both functions can be evaluated at \(s\).

Likewise, for a pair of strip states
\[
(s,s+d)
\]
which realizes the heavy left derivative
\[
\ell_e(s+d)\ell_e(s)^{-1}=b,
\tag{8}
\]
the actual polarized carrier does not simultaneously contain the right derivative
\[
\rho_e(s+d)\rho_e(s)^{-1}
\tag{9}
\]
on those same two outer slots.

Equation (9) is auxiliary arithmetic data unless a separate placement theorem is proved.

---

## 3. Why duplicating the record is not harmless

One could formally replace every outer record by two copies
\[
(s,L),\qquad(s,R)
\]
and attach both labels.

But then one physical coefficient appears in two Hilbert coordinates.

Any claimed gain from the extra coordinate must pay the norm of this copy map and must re-prove compatibility with:

- the original reciprocal row weight;
- the cross-code sign;
- endpoint disjointness;
- common-boundary synthesis;
- the one actual physical character.

Without such a theorem, the formal doubled carrier is not the scalar object.

This is exactly the kind of hidden replication which earlier C04/C08 audits removed.

---

## 4. Branch A remains useful without operator placement

If checkpoint 94 falls in companion-complete concentration, then
\[
(d,b,c_*)
\]
is fixed on many **physical same pairs**.

This is an arithmetic restriction on actual roots.

It may be fed to the two-record algebraic/terminal-curve ledger regardless of whether both labels are simultaneously operator coordinates.

A local arithmetic upper which proves that such physical pairs are sparse is legitimate before operator synthesis.

So the typing correction affects Branch B's interpretation, not Branch A's geometric usefulness.

---

## 5. Branch B's correct interpretations

The broad companion label branch can still be used in three ways.

### A. Re-polarization theorem

Prove that the scalar lower admits another deterministic/random port polarization which preserves a fixed fraction of the heavy left fibre while exposing the companion labels as genuine right-shore coordinates.

The norm/weight cost must be explicit.

### B. Four-record two-port carrier

Pair the heavy left relation with independent right-shore records carrying the desired companion values.

This returns to the genuine CP92-style four-record object, where both labels occur in actual monomials.

Its higher algebraic dimension must be respected.

### C. Arithmetic expansion

Use broadness of (4) solely to contradict a physical cubic/CRT structure theorem, without claiming any spectral orthogonality.

This avoids operator placement entirely.

---

## 6. No automatic use of existing two-port walk-label delocalization

Main already has a genuine collision theorem for actual walk cells
\[
(r,a,b,Z,Q)
\]
in the C02 two-port carrier.

That theorem concerns labels of an actual walk
\[
s-r-u
\]
with
\[
s\in L_r,\quad u\in R_r.
\]

Checkpoint 94-B instead concerns two evaluations of different physical port maps on the same strip edge
\[
s\to s+d.
\]

These are not the same multilinear object.

Therefore the existing two-port \(p^{-1}\)-scale collision theorem cannot be cited as if it automatically absorbed (1).

A new intertwining statement would be required.

---

## 7. Exact first-forgetting point

Before the port polarization, the full physical record and finite role data are retained, so both (6) can be computed.

At the polarization step
\[
\mathcal N_e\to L_e\sqcup R_e,
\]
the scalar carrier chooses one shore for each outer occurrence.

Thus this is the first exact map at which the unused companion-port label ceases to be an explicit atom coordinate.

Any future use of CP94-B must act **before or through** this map.

Afterward it is not recoverable as free orthogonality.

---

## 8. Updated routing

The heavy fixed-derivative frontier is now:

### Concentrated companion branch

Same physical pair carries
\[
(d,b,c_*).
\]

Use local two-port algebraic classification / terminal exact curve.

### Broad companion branch

Same physical pair carries fixed first derivative \(b\), while the alternate-port derivative is delocalized.

Treat this as an arithmetic inverse until a port-polarization/intertwining theorem explicitly places it in the scalar operator.

Do not claim a \(K^{-\delta}\) scalar saving from (1) alone.

---

## 9. Successor

Search first for an existing no-loss polarization that retains both physical port evaluations as Hilbert decoration.

If none exists, do **not** build one merely to exploit Branch B.

Instead prioritize the companion-concentrated branch and the already-integrated CP90 two-port rank-drop ledger, where all labels used are genuinely physical constraints and no copy factor is hidden.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
