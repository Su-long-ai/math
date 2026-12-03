# C03 checkpoint 65 — every locally line-rich center is phase-rich or exact-\(J\)-rich

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED centerwise refinement of the live small-row core. Scalar eighth remains OPEN.

C02's newest local-core theorem upgrades the global exact-line spread to a statement at **every surviving covariance center**.

Fix one center \(q\) in the locally line-rich side of the dyadic bad-edge core and let
\[
L(q)
\]
be the number of distinct exact B01 line labels among its actual bad neighbors.

C02 proves
\[
L(q)
\gg
n^{\delta-o(1)}
(\rho_{G,H}GH)^{1/2}
\tag{1}
\]
on one side of the core, with the corresponding symmetric statement on the other side.

Checkpoint 64 plus C02's first-lift spacing imply that a fixed pair
\[
(\text{cofactor phase},\text{ordinary defect})
\]
contains only \(M^{o(1)}\) of those neighbor line labels.

Therefore, for every such center,
\[
\boxed{
\max\bigl(
|\Lambda(q)|,\,
|H(q)|
\bigr)
\ge
M^{-o(1)}L(q)^{1/2},
}
\tag{2}
\]
where \(\Lambda(q)\) is the cofactor-phase support and \(H(q)\) the ordinary-defect support of its actual bad neighbors.

Now use the exact quartic record potential
\[
B_t(r)=\Psi_t(h(r)).
\]
One potential value has at most four defect preimages. Since the source center \(q\) is fixed,
\[
J(q,r)=B_t(q)-B_t(r)
\]
is a bijective translation of the neighbor potential value.

Hence
\[
\boxed{
|J(q)|
\ge
|H(q)|/4.
}
\tag{3}
\]

Combining (1)--(3),
\[
\boxed{
\max\bigl(
|\Lambda(q)|,\,
|J(q)|
\bigr)
\ge
n^{\delta/2-o(1)}
(\rho_{G,H}GH)^{1/4}
}
\tag{4}
\]
for every center on the line-rich side of the pruned bad-edge core.

Thus the small-row obstruction has been reduced to a **centerwise physical dichotomy**:

1. genuine cofactor-phase breadth among actual bad neighbors; or
2. genuine exact \(J\)-difference breadth among actual bad neighbors.

No first-lift breadth remains as an independent case.

## 1. Fixed phase and defect contain only subpower neighbor lines

Fix the center \(q\).

For each distinct opposite exact line among its bad neighbors, choose one neighbor record \(r\) carrying that line.

Partition these chosen lines by
\[
(\lambda(r),h(r)).
\]

On the live cleaned first-prime chart:

- \(\lambda=a-a^{-1}\) has at most two canonical slope preimages;
- for fixed \((p,a,h)\), C02 checkpoint 12 gives only
  \[
  O(1+M/p)=M^{o(1)}
  \]
  active first lifts;
- the deterministic exact-direction refinement has only constant/subpower multiplicity over the live canonical slope.

Therefore
\[
\boxed{
\#\{\text{chosen neighbor lines at fixed }(\lambda,h)\}
\le
M^{o(1)}.
}
\tag{5}
\]

Summing the partition,
\[
L(q)
\le
M^{o(1)}
|\Lambda(q)|\,|H(q)|.
\tag{6}
\]

This proves (2).

## 2. Defect support becomes \(J\)-support at fixed center

The exact fixed-level record potential is
\[
B_t(r)
=
\Psi_t(h(r))
=
\frac{h(r)^4+4\kappa h(r)^2-4t h(r)}{3}.
\tag{7}
\]

For one prescribed potential value \(b\), the quartic equation
\[
\Psi_t(h)=b
\]
has at most four roots.

Therefore
\[
|\{B_t(r):r\in N(q)\}|
\ge
|H(q)|/4.
\tag{8}
\]

But
\[
J(q,r)
=
B_t(q)-B_t(r).
\tag{9}
\]

For fixed \(q\), translation by \(B_t(q)\) preserves cardinality, so
\[
|\{J(q,r):r\in N(q)\}|
=
|\{B_t(r):r\in N(q)\}|.
\tag{10}
\]

Combining (8)--(10) proves (3).

## 3. Insert the local line-degree lower

C02's dyadic core gives on the selected side
\[
L(q)
\gg
n^{\delta-o(1)}
(\rho_{G,H}GH)^{1/2}
\tag{11}
\]
for every surviving center \(q\).

Take square roots in (2):
\[
\max(|\Lambda(q)|,|H(q)|)
\ge
n^{\delta/2-o(1)}
(\rho_{G,H}GH)^{1/4}.
\tag{12}
\]

Using (3),
\[
\boxed{
\max(|\Lambda(q)|,|J(q)|)
\ge
n^{\delta/2-o(1)}
(\rho_{G,H}GH)^{1/4}.
}
\tag{13}
\]

The harmless factor four is absorbed in the subpower notation.

## 4. Why local \(J\)-breadth is stronger than global \(J\)-support

C02 already proves that any scalar excess uses superlinearly many nonzero \(J\)-values globally.

Equation (13) is different.

It says that **one physical covariance center** already sees polynomially many \(J\)-values among its actual bad neighbors unless it is phase-rich.

Therefore the \(J\)-spread cannot be produced by assigning one \(J\) to each of many unrelated centers.

It is a rooted star phenomenon.

This is the correct form for any subsequent:
- vector-valued additive transform;
- rooted theta/cycle extraction;
- pair-state codegree argument.

## 5. Interaction with the one-row sparse operator theorem

C01 now proves that inside one fixed score row the physical gap/cofactor operator has vector-valued norm
\[
\le\sqrt2,
\]
with arbitrary unit phases and the entire opposite covariance endpoint retained as Hilbert data.

Thus the phase-rich side of (13) no longer has a one-row arbitrary-coefficient obstruction.

Its only remaining difficulty is the **shared-frequency two-chord / cross-row coupling**.

Equation (13) supplies exactly the centerwise phase breadth needed before that coupling is formed.

## 6. The \(J\)-rich branch is still a coboundary branch

Although \(J\)-breadth is now local, \(J\) remains
\[
J(q,r)=B_t(q)-B_t(r).
\]

Therefore additive \(J\)-Fourier by itself is a vertex gauge and cannot change the singular values of a one-edge operator.

The useful consequence of local \(J\)-richness is combinatorial rather than immediate harmonic cancellation:

- any rooted bad-edge star has many distinct potential levels;
- a bounded-length return/cycle through that center must combine several distinct \(J\)'s whose exact sum telescopes;
- to obtain cancellation one must retain one additional non-coboundary coordinate, such as the cofactor/B04 return phase.

Thus the \(J\)-rich lane naturally feeds C02/C08's short-path non-coboundary machinery.

## 7. Updated small-row frontier

On the line-rich core, every center satisfies one of:

### Phase-rich center
\[
|\Lambda(q)|
\ge
n^{\delta/2-o(1)}
(\rho GH)^{1/4}.
\]

Use C01's vector-valued one-row gap/cofactor contraction and attack only the shared-frequency four-operator trace.

### \(J\)-rich center
\[
|J(q)|
\ge
n^{\delta/2-o(1)}
(\rho GH)^{1/4}.
\]

Use rooted short paths through \(q\), keeping the exact \(J\)-differences and one non-coboundary return invariant.

The density-sparse branch from C02 remains separate and carries the stronger reciprocal-mass product
\[
A_GA_H\ge n^{2+3\delta-o(1)}.
\]

## 8. Exact successor

The highest-value next step is now centerwise and falsifiable:

> On a \(J\)-rich center, prove that two distinct bad neighbors with different \(J\)-values either produce polynomially many distinct non-coboundary two-edge return germs, or fall into the explicit two-edge Jacobian critical hypersurface already factored by C02.

C02's latest length-two decoder and factored Jacobian exceptional surface are designed for precisely this rooted two-edge state.

If this succeeds, the \(J\)-rich lane converts into a genuine non-coboundary colour, leaving the shared-frequency phase-rich trace as the only analytic small-row endpoint.
