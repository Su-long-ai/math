# C04 checkpoint 67 — fixed score shift upgrades native-product × graph-voltage fibres to a global bi-degree theorem

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED global fixed-\((\tau,w,H_{\rm gr})\) Schur input. Scalar eighth remains OPEN at projection order / relative-voltage synthesis.

Checkpoint 53 proves a local theorem:

> fixed physical source record \(q\), fixed target alternate score plane \(D\), fixed nonzero native product
> \[
> w=(A_d-A_q)(B_d-B_q),
> \]
> and fixed literal signed graph voltage \(H_{\rm gr}(q,d)\)
> leave only \(O_P(1)\) clean target residues, hence \(M^{o(1)}\) physical targets.

The current native A03/C01 operator already retains the genuine score shift
\[
\tau=C(d)-C(q).
\]

This removes the apparent target-plane copy completely.  For a fixed source \(q\), \(\tau\) determines
\[
D=C(q)+\tau.
\]
Conversely, for a fixed target \(d\), \(\tau\) determines the source plane
\[
C(q)=C(d)-\tau.
\]

Therefore the graph of physical record pairs with fixed
\[
(\tau,w,H_{\rm gr})
\]
has subpower degree on **both** sides, globally across all alternate score planes.

This is a genuine global Schur theorem.  It does not introduce a new projector and does not claim that an absolute-\(H\) upper supplies the missing relative-\(H\) lower.

---

## 1. The fixed-label record graph

On the clean finite-voltage branch define
\[
\mathcal G_{\tau,w,H}
=
\left\{
(q,d):
\begin{array}{l}
C(d)-C(q)=\tau,\\[1mm]
(A_d-A_q)(B_d-B_q)=w\ne0,\\[1mm]
H_{\rm gr}(q,d)=H
\end{array}
\right\}.
\tag{1}
\]

All original exact-level, row, endpoint-disjoint, A02/B03, lift and orientation restrictions may be imposed as further deletions.

Fix \(q\).  Its target alternate score plane is forced:
\[
D=C(q)+\tau.
\tag{2}
\]
Checkpoint 53 then gives
\[
\boxed{
\deg_{\rm out}(q;\tau,w,H)
\le M^{o(1)}.
}
\tag{3}
\]

No sum over target planes appears.

---

## 2. Reverse degree is the same theorem

Swap the two physical records.

The native product is symmetric:
\[
(A_q-A_d)(B_q-B_d)
=
(A_d-A_q)(B_d-B_q)
=
w.
\tag{4}
\]

The score shift changes sign:
\[
C(q)-C(d)=-\tau.
\tag{5}
\]

For the literal graph voltage, checkpoint 47 gives edge reversal
\[
W_{\rm gr}(d,c)=-W_{\rm gr}(c,d).
\]
Therefore on the two-leg record block
\[
\boxed{
H_{\rm gr}(d,q)=-H_{\rm gr}(q,d).
}
\tag{6}
\]

Now fix \(d\).  The target plane for the reversed application of checkpoint 53 is
\[
C(q)=C(d)-\tau,
\tag{7}
\]
which is fixed.

Apply checkpoint 53 to the reversed pair with labels
\[
(-\tau,w,-H).
\]
This gives
\[
\boxed{
\deg_{\rm in}(d;\tau,w,H)
\le M^{o(1)}.
}
\tag{8}
\]

Hence
\[
\boxed{
\Delta(\mathcal G_{\tau,w,H})
\le M^{o(1)}
}
\tag{9}
\]
on both bipartite sides.

The equal-gap graph-voltage pole lane is excluded from (1) and is already paid by checkpoint 51.

---

## 3. Weighted Schur inequality

Let \(u_q,v_d\) be arbitrary complex coefficients on source and target record spaces.

Let \(T_{\tau,w,H}\) be any matrix supported on \(\mathcal G_{\tau,w,H}\) with unit-modulus physical phases and pointwise amplitudes bounded by
\[
|T_{\tau,w,H}(d,q)|\le\alpha_{d,q}.
\]

In the uniform-cap form
\[
\alpha_{d,q}\le\alpha,
\]
Schur's test and (9) give
\[
\boxed{
\|T_{\tau,w,H}\|_{2\to2}
\le
M^{o(1)}\alpha.
}
\tag{10}
\]

Equivalently, for arbitrary nonnegative vertex weights \(a_q,b_d\),
\[
\boxed{
\sum_{(q,d)\in\mathcal G_{\tau,w,H}}a_qb_d
\le
M^{o(1)}
\left(\sum_q a_q^2\right)^{1/2}
\left(\sum_d b_d^2\right)^{1/2}.
}
\tag{11}
\]

This is often the more useful form because the true reciprocal-row factors may be inserted directly into \(a_q,b_d\).

There is no score-plane population factor in (10) or (11).

---

## 4. Hilbert-valued version

The same proof is stable under arbitrary retained Hilbert decorations.

Let \(\mathcal H_q,\mathcal K_d\) be auxiliary Hilbert spaces carrying:

- original row/cofactor vertex data;
- exact lifts and code values;
- exact nonzero levels;
- endpoint/private-root masks;
- all already-present B09/A03 phases.

For edge operators \(U_{dq}:\mathcal H_q\to\mathcal K_d\) with
\[
\|U_{dq}\|\le\alpha,
\]
supported on \(\mathcal G_{\tau,w,H}\), the operator-valued Schur test gives
\[
\boxed{
\|U_{\tau,w,H}\|
\le
M^{o(1)}\alpha.
}
\tag{12}
\]

Thus checkpoint 53's constant target fibre survives global score-plane synthesis once \(\tau\) is retained.

---

## 5. Exact compatibility with the genuine A03 character

The label
\[
w=(A_d-A_q)(B_d-B_q)
\]
is exactly the genuine A03 centered split-product coordinate up to the fixed sign
\[
W_\square=-w.
\]

So
\[
\chi(W_\square)=\chi(-1)\chi(w).
\tag{13}
\]

At one fixed native product value \(w\), the nonprincipal character is a harmless common unit.

Therefore (10)--(12) are correctly typed inside the genuine fixed-\((\chi,\tau)\) decomposition: resolving the native character sum further by its actual \(w\)-values and the deterministic physical graph label \(H\) introduces no geometric copy factor.

What remains is **only** the norm of forgetting / coherently recombining those labels in the actual proof order.

---

## 6. Why this does not contradict the relative-H projection-order no-go

The current shared-\(\xi\) TT* quantity observes a **difference of graph voltages** between two leaves.

Checkpoint 67 controls one absolute edge label
\[
H_{\rm gr}(q,d).
\]

Even a perfect degree-one theorem for every absolute \(H\)-cell does not imply that the untwisted angular row-book lower survives an \(H\)-Fourier projection.  C01's relative-H no-go gives the sharp abstract example: \(K\) coherent leaves may have \(K\) distinct physical \(H\)-values and lose the full factor \(K\) under Parseval.

Therefore (9) is an **upper / Bessel / Schur input only**.

It may be inserted losslessly if the actual operator already retains the graph-voltage frequency before row synthesis.  It may not be used to manufacture that frequency after positivity.

---

## 7. Exact remaining synthesis norm

At fixed \((\tau,w)\), decompose
\[
T_{\tau,w}
=
\sum_H T_{\tau,w,H}.
\tag{14}
\]

Each summand has subpower norm by (10).

But without an already-present \(H\)-orthogonality, triangle inequality gives the potentially sharp copy factor
\[
\sum_H\|T_{\tau,w,H}\|.
\]

If the \(H\)-cells are instead retained as orthogonal Hilbert coordinates,
\[
\widetilde T_{\tau,w}:
f
\mapsto
\bigl(T_{\tau,w,H}f\bigr)_H,
\tag{15}
\]
then
\[
\boxed{
\|\widetilde T_{\tau,w}\|^2
\le
M^{o(1)}
\sup_q \#\{d:(q,d)\text{ is retained at fixed }(\tau,w)\}
}
\tag{16}
\]
by bounded multiplicity inside each \(H\)-cell.

The only possible power in (16) is therefore the **number of different physical graph-voltage values incident to one native product/shift source**, not score-plane replication or a thick fixed-\(H\) fibre.

This identifies the exact copy statistic to attack if no physical \(H\)-frequency is already present.

---

## 8. Successor

The next C04 task should not prove another absolute-\(H\) fibre theorem.

It should decide one of:

1. **existing-modulation branch:** show the true fixed-\((\chi_*,\tau_*)\) middle operator already contains the same additive graph-voltage modulation before row synthesis; then (12) gives a lossless Schur/Bessel factor immediately;
2. **relative branch:** work directly with the genuinely observed difference \(H_i-H_{i_0}\) and the native character, using the new relative-frame \(O(1)\) target theorem;
3. **copy-statistic branch:** if neither modulation is present, quantify the incident \(H\)-menu in (16) and prove a stability/inverse theorem for near-maximal copy norm.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
