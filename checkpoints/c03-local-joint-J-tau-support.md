# C03 checkpoint 69 — every locally line-rich center has polynomial rooted joint \((J,\tau)\) support

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED rooted two-frequency support theorem on the live small-row core. Scalar eighth remains OPEN at signed aggregation.

Fix a surviving center record \(q\) on the locally line-rich side of the C02
bad-edge core.

Let
\[
\mathcal N(q)
\]
be its actual endpoint-disjoint bad neighbors in the chosen dyadic
\((G,H)\)-block, and let
\[
L(q)
\]
be the number of distinct exact B01 line labels occurring among those
neighbors.

C02 proves
\[
\boxed{
L(q)
\gg
n^{\delta-o(1)}
(\rho_{G,H}GH)^{1/2}.
}
\tag{1}
\]

Choose one physical neighbor for every distinct exact line.  Because one
physical neighbor carries only one deterministic exact line, this gives a
subfamily
\[
\mathcal N_{\rm line}(q)
\]
of size exactly \(L(q)\).

Every transition \(q\to r\) carries the exact pair
\[
\boxed{
\bigl(J(q,r),\tau(q,r)\bigr),
}
\tag{2}
\]
where

- \(J=B_t(q)-B_t(r)\) is C02's quartic record-potential difference;
- \(\tau=T(U_r)-T(U_q)\) is the exact same-sign pair-score shift.

For a **fixed source record \(q\)** and one prescribed exact
\(\tau_0\), the A02/C01 exact-shift partial-permutation theorem gives only
\[
M^{o(1)}
\]
physical target records.

Therefore a fortiori one prescribed joint pair
\[
(J_0,\tau_0)
\]
contains only \(M^{o(1)}\) of the selected neighbors.

Consequently
\[
\boxed{
\#\{
(J(q,r),\tau(q,r)):
r\in\mathcal N_{\rm line}(q)
\}
\ge
M^{-o(1)}L(q).
}
\tag{3}
\]

Combining with (1),
\[
\boxed{
\#\operatorname{supp}_q(J,\tau)
\ge
n^{\delta-o(1)}
(\rho_{G,H}GH)^{1/2}.
}
\tag{4}
\]

Thus every center in the locally line-rich core already sees polynomial
breadth in the **joint** exact-frequency plane.  The broadness cannot be
produced by assigning one \((J,\tau)\)-cell to each unrelated center.

## 1. One line representative gives one actual neighbor

The local-core theorem counts distinct exact B01 lines, not merely an
abstract support number.

For each active line \(\ell\) at \(q\), choose one actual bad covariance
edge
\[
e_\ell=(q,r_\ell)
\]
realizing it.

If two chosen lines had the same physical neighbor \(r\), then the
deterministic B01 line attached to the physical transition \(q\to r\) would
be the same.  Hence the representatives are distinct:
\[
|\mathcal N_{\rm line}(q)|=L(q).
\tag{5}
\]

All original row, endpoint-disjoint, lift and code restrictions remain
attached.

## 2. Fixed exact shift has subpower degree from a fixed source

Fix \(q\) and \(\tau_0\).

The exact shift prescribes the target outer pair score:
\[
T(U_r)=T(U_q)+\tau_0.
\tag{6}
\]

The uniform positive binary cubic two-sum theorem leaves only
\[
M^{o(1)}
\]
physical target outer pairs.

Once the source record and a target outer pair are fixed, the retained
same-level/row provenance recovers the complementary pair with only the
already-paid subpower multiplicity.

Equivalently, this is the record-level partial-permutation statement used
throughout C02's exact-shift theory:
\[
\boxed{
\deg_{\tau_0}(q)\le M^{o(1)}.
}
\tag{7}
\]

Imposing \(J=J_0\) only deletes targets, so
\[
\boxed{
\#\{
r:
J(q,r)=J_0,\ \tau(q,r)=\tau_0
\}
\le M^{o(1)}.
}
\tag{8}
\]

## 3. Rooted joint support

Partition the selected \(L(q)\) neighbors by their exact pair
\[
(J,\tau).
\]

By (8), each cell has size \(M^{o(1)}\). Hence
\[
L(q)
\le
M^{o(1)}
\#\operatorname{supp}_q(J,\tau).
\tag{9}
\]

This proves (3), and then (4) follows from the local line-degree lower.

## 4. This strengthens the phase-or-\(J\) dichotomy

Checkpoint 65 proves every line-rich center is either cofactor-phase rich
or \(J\)-rich.

Checkpoint 69 shows something independent and stronger at the support
level:
\[
\boxed{
\text{every line-rich center is already jointly }(J,\tau)\text{-rich}.
}
\tag{10}
\]

Thus even a phase-rich center cannot hide in one exact-shift fibre, and a
\(J\)-rich center cannot obtain its breadth from one \(\tau\).

The two-frequency breadth is present before any centerwise pigeonhole.

## 5. Relation to C02's global Pach--Sharir theorem

C02 proves globally, for fixed nonzero \((J_0,\tau_0)\),
\[
\#\{(q,r):J=J_0,\tau=\tau_0\}
\ll
M^{o(1)}n^{8/3}.
\tag{11}
\]

Checkpoint 69 is a different direction:

- (11) controls one joint cell over all sources;
- (4) forces many joint cells **at every surviving source** in the local
  hard core.

This rooted support is the correct input for a two-step rectangle/cycle
argument.  It prevents the global joint support lower from being realized
only by source-to-source dispersion.

## 6. Why the two frequencies still do not give two free Fourier savings

Both exact coordinates are coboundary differences:
\[
J(q,r)=B_t(q)-B_t(r),
\]
\[
\tau(q,r)=C_t(r)-C_t(q)
\]
for the corresponding record potentials.

Therefore inserting independent additive characters in \(J,\tau\) on a
single-edge operator merely gives diagonal gauges.

The value of (4) is structural, not an immediate Parseval gain.

On a two-edge wedge
\[
r_1-q-r_2,
\]
the relative pair
\[
\bigl(
J(q,r_1)-J(q,r_2),\
\tau(q,r_1)-\tau(q,r_2)
\bigr)
\]
is nontrivial data attached to the two outer records.  A genuine
non-coboundary phase/return invariant must be retained before these
differences are collapsed.

## 7. Exact successor

The next small-row structural theorem should work on a **pair of bad
neighbors of the same center**.

Given the polynomial rooted support (4), prove one of:

1. a bounded-codegree theorem for the map from ordered neighbor pairs to a
   genuine B09/B04 quotient or return phase; or
2. a positive fraction of ordered neighbor pairs have distinct genuine
   cofactor phases and can be inserted into C01's one-row vector-valued
   cofactor operator before the pair-state collapse.

The synchronized-book conversion of C04 is the legal carrier for such
same-center neighbor pairs; it preserves the two exact crossed levels and
the original reciprocal-row weight.

Do not replace the synchronized-book wedge by a consecutive B04 path unless
the required multilevel path typing is separately proved.
