# Main integrator — weighted cycle-pair incidence into the original covariance state space

**Status: PROVED exact state-space bridge.**  The root-injective all-\(\delta\) physical Schur operator acts on covariance states built from **pairs of same-level records**, not on the one-chain adjacent-edge transfer.  The correct lift is therefore from a pair of closed cycles to the covariance state at one common cycle position.  With the original scalar weights this lift is contractive and preserves the full two-cycle product weight exactly.  The unrestricted scalar eighth remains OPEN at the lower/coherence comparison on the clean pair-cycle sector.

Use the complete retained weighted \(2k\)-cycle family
\[
\mathscr C_{2k}
\]
at one exact nonzero level \(t\).

For every physical record-edge \(e\), put
\[
b_e=\frac1{n^2N_{g(e)}}.
\]
For a cycle
\[
C=(e_0(C),\ldots,e_{2k-1}(C)),
\]
put
\[
B_C=\prod_{j=0}^{2k-1}b_{e_j(C)}.
\]

---

## 1. Original covariance state space

A physical covariance state at level \(t\) is an ordered pair
\[
s=(e,f)
\]
of retained same-\(t\) record-edges in distinct original rows, on the endpoint-disjoint generic sector.

Its native positive atom is exactly
\[
\boxed{
\omega_s=b_eb_f
=
\frac1{n^4N_{g(e)}N_{g(f)}}.
}
\tag{1}
\]

Let
\[
\mathsf H_{\rm cov}
=
\ell^2(\mathcal S_t,\omega)
\]
be the weighted covariance-state Hilbert space.

The bank-first root-injective all-\(\delta\) theorem gives a physical operator
\[
\mathsf K_{\rm all-\delta}
\]
on this state space, or on any deterministic physical subspace of it, with
\[
\boxed{
\|\mathsf K_{\rm all-\delta}\|
\ll_P M^{o(1)}n^{-1}.
}
\tag{2}
\]

Arbitrary unit-modulus B09/carry/role decorations may remain as Hilbert block contractions.

---

## 2. Weighted pair-cycle space

Use the product cycle space
\[
\boxed{
\mathsf H_{\rm pair}
=
\ell^2(\mathscr C_{2k}\times\mathscr C_{2k},\,B_C B_{C'}).
}
\tag{3}
\]

The constant vector has norm
\[
\boxed{
\|\mathbf1\|_{\mathsf H_{\rm pair}}^2
=
\left(\sum_C B_C\right)^2.
}
\tag{4}
\]

Thus the natural two-cycle positive mass is represented in its exact scalar moment order.

Any deterministic clean-pair restriction may be imposed by an orthogonal projection on \(\mathsf H_{\rm pair}\); it can only decrease operator norms.

---

## 3. Position incidence into a covariance state

Fix one cycle position \(j\).

Define the position-pair map
\[
\boxed{
(\mathsf P_j^{(2)}F)(C,C')
=
U_{C,C',j}\,
F(e_j(C),e_j(C')),
}
\tag{5}
\]
where \(U_{C,C',j}\) is any contraction carrying the nondistinguished physical labels.

The map is set to zero when
\[
(e_j(C),e_j(C'))
\]
is outside the retained endpoint-disjoint/different-row covariance sector.

For one covariance state
\[
s=(e,f),
\]
the weighted rooted pair-cycle load is
\[
\frac1{b_eb_f}
\sum_{\substack{C:e_j(C)=e\\C':e_j(C')=f}}
B_C B_{C'}.
\tag{6}
\]

This factorizes:
\[
\boxed{
\frac1{b_eb_f}
\sum_{C:e_j=e}B_C
\sum_{C':e_j=f}B_{C'}
=
L_j(e)L_j(f),
}
\tag{7}
\]
where
\[
L_j(e)
=
\frac1{b_e}\sum_{C:e_j=e}B_C.
\]

The one-cycle weighted-incidence theorem gives
\[
L_j(e)\ll_k n^{-2k}.
\tag{8}
\]

Hence
\[
\boxed{
\|\mathsf P_j^{(2)}\|^2
\le
\sup_{e,f}L_j(e)L_j(f)
\ll_k n^{-4k},
}
\tag{9}
\]
so
\[
\boxed{
\|\mathsf P_j^{(2)}\|
\ll_k n^{-2k}.
}
\tag{10}
\]

Again this small power is the actual scalar mass of the nondistinguished edges, not an independent analytic saving.

---

## 4. Counting-space coefficient

After conjugating the weighted spaces to ordinary counting \(\ell^2\), the incidence coefficient from a pair of cycles \((C,C')\) to the covariance state
\[
s=(e_j(C),e_j(C'))
\]
is
\[
\boxed{
\left(
\frac{B_C B_{C'}}
{b_{e_j(C)}b_{e_j(C')}}
\right)^{1/2}.
}
\tag{11}
\]

This is exactly the square root of the product of all cycle atoms except the two distinguished covariance edges.

---

## 5. Compose with the physical covariance block

Let
\[
\mathsf K
\]
be any physical covariance-state block whose counting-space matrix entries have the native symmetric atom factor
\[
\sqrt{\omega_s\omega_{s'}}
=
\sqrt{
b_e b_f b_{\tilde e}b_{\tilde f}
}.
\tag{12}
\]

Define the induced pair-cycle operator
\[
\boxed{
\mathsf K_{ij}^{\rm pair}
=
\mathsf P_i^{(2)}
\mathsf K
(\mathsf P_j^{(2)})^*.
}
\tag{13}
\]

For a contributing pair of cycle pairs
\[
(C,C')\quad\text{and}\quad(D,D'),
\]
equations (11)--(12) give the scalar coefficient
\[
\boxed{
\sqrt{
B_C B_{C'} B_D B_{D'}
}.
}
\tag{14}
\]

Every distinguished covariance atom cancels exactly once.

In particular, on the same cycle pair,
\[
(C,C')=(D,D'),
\]
the coefficient is
\[
\boxed{
B_C B_{C'}.
}
\tag{15}
\]

So the original two-cycle product measure is reproduced exactly once.

---

## 6. All-delta Schur lifts with no covariance-copy loss

Take
\[
\mathsf K=\mathsf K_{\rm all-\delta}.
\]

From (2), (10) and (13),
\[
\boxed{
\|\mathsf K_{ij}^{\rm pair}\|
\ll_{P,k}
M^{o(1)}n^{-4k-1}.
}
\tag{16}
\]

As in the one-cycle incidence theorem, the \(n^{-4k}\) part is only the scalar normalization of all nondistinguished edges.

The invariant conclusion is:

> the complete two-cycle family can be lifted to and from the original covariance-state operator with no positive-power replication loss.

Thus the root-scale all-\(\delta\) \(n^{-1}\) physical contraction is available on a genuine two-chain/covariance Hilbert space once the desired scalar signed quantity is expressed as a quadratic/trace form there.

---

## 7. Compatibility with the two-transition B09 atom

At one common position, the covariance state
\[
s=(e,f)
\]
is exactly the object whose eight physical roots generate the two opposite crossed B09 transitions in the two-transition placement theorem.

Therefore the literal forward/opposite B09 phases, graph-gap phase, exact carry and physical row labels may be placed inside the covariance block \(\mathsf K\) as the already-proved diagonal Hilbert unitaries/contractions.

This is the correct state space for combining

- the one-character two-transition B09 transform;
- the root-injective all-\(\delta\) Schur theorem;
- and the two-chain closed-ladder source.

It is **not** necessary, and generally not correct, to identify the one-chain adjacent-edge transfer
\[
R_\chi L_\chi
\]
with the covariance-state all-\(\delta\) kernel.

---

## 8. Clean-pair projection

The original scalar covariance problem is already reduced to endpoint-disjoint record pairs; shared-root covariance is target-scale by row normalization.

Hence one may insert the orthogonal projection
\[
\Pi_{\rm clean}
\]
onto covariance states with

- distinct original rows;
- eight distinct physical endpoints;
- live B09 denominators/phases;
- bank-first root-injective provenance.

The operator
\[
\Pi_{\rm clean}
\mathsf K_{\rm all-\delta}
\Pi_{\rm clean}
\]
still satisfies (2).

The present theorem is therefore an **upper/placement** theorem on the exact clean state space required by the signed analysis.

It does not by itself prove that the positive two-cycle lower is concentrated on cycle pairs which are clean at every cycle position.  Any lower-bound use requiring a global clean ladder must either use the existing parallel-chain root-disjoint extraction or separately pay the bad pair-cycle mass.

---

## 9. Exact remaining interface

The state-space mismatch is now removed.

The remaining signed task may be stated precisely:

> express the centered scalar/B09 quantity forced by the positive hard-level source as a bounded sum of quadratic or trace forms
> \[
> \langle F,\,
> \mathsf P_i^{(2)}
> \mathsf K_{\rm all-\delta}^{(\chi,\xi,\omega)}
> (\mathsf P_j^{(2)})^*F
> \rangle
> \]
> on the weighted pair-cycle space, with the same physical character/projector appearing only once.

If this representation holds, all row/cycle/copy normalizations are already target-safe.

If it fails, the failure is now a **coherence/lower-bound** obstruction, not a state-space or normalization obstruction.

**Main scalar eighth remains OPEN.**
