# C03 checkpoint 64 — eliminate the artificial first-lift branch: hard small-row edges are phase-rich or defect-rich

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED structural refinement on the live generic small-row branch. Scalar eighth remains OPEN.

The current small-row inverse says that on one side of a hard dyadic bad-edge block there are
\[
L_{\max}
\ge
n^{\delta-o(1)}(GH)^{1/2}
\tag{1}
\]
distinct exact B01 line labels
\[
L=(k,m,U).
\]

The previous phase-or-lift dichotomy then gave breadth in either the genuine cofactor phase or the exact first lift \(U\).

The first-lift alternative is not intrinsic.

C02 checkpoint 12 proves that on the live large-first-prime chart, for fixed canonical slope \(a\) and ordinary defect \(h\),
\[
\boxed{
\#\{U:\text{a physical state exists at }(p,a,h,U)\}
\le
M^{o(1)}.
}
\tag{2}
\]

Also the cofactor phase
\[
\lambda=a-a^{-1}
\]
has fibre at most two in the cleaned direction coordinate.

Consequently the active exact-line labels satisfy
\[
\boxed{
L_{\max}
\le
M^{o(1)}
|\Lambda|\,|H|,
}
\tag{3}
\]
where

- \(\Lambda\) is the set of genuine cofactor phases on that endpoint side;
- \(H\) is the set of ordinary defect values \(h\) realized by those line labels.

Therefore
\[
\boxed{
\max(|\Lambda|,|H|)
\ge
n^{\delta/2-o(1)}
(GH)^{1/4}.
}
\tag{4}
\]

Thus every hard generic small-row block is either:

1. genuinely **cofactor-phase rich**, or
2. genuinely **ordinary-defect rich**.

There is no separate first-lift-rich obstruction at power scale.

This is preferable because \(h\) is a physical record coordinate and its quartic potential
\[
B_t(q)=\Psi_t(h(q))
=
\frac{h^4+4\kappa h^2-4th}{3}
\]
is already part of C02's exact potential dictionary.

## 1. Choose one representative record per exact line

Work on the endpoint side supplied by C02's bad-edge line-spread theorem.

Let
\[
\mathcal L
\]
be its set of active exact B01 line labels
\[
(k,m,U),
\qquad
|\mathcal L|=L_{\max}.
\]

For each \(L\in\mathcal L\), choose one physical endpoint record \(q_L\) from the actual hard bad-edge block carrying that line.

Let

- \(a(L)\) be its canonical finite-field slope;
- \(\lambda(L)=a(L)-a(L)^{-1}\);
- \(h(L)\) be its ordinary defect.

The deterministic choice only decreases multiplicities; it does not add any ambient records.

## 2. Fixed phase and defect allow only subpower exact lines

Fix one pair
\[
(\lambda_0,h_0).
\]

On the cleaned first-prime chart, the map
\[
a\mapsto a-a^{-1}
\]
has fibre at most two. Hence \(\lambda_0\) permits at most two canonical slopes \(a\).

For each such fixed
\[
(p,a,h_0),
\]
C02 checkpoint 12 gives the first-lift menu bound
\[
\#U\ll 1+M/p.
\]

On the live large-prime chart,
\[
M/p=M^{o(1)},
\]
so
\[
\#U=M^{o(1)}.
\tag{5}
\]

The exact direction/canonical-line refinement attached to one live slope has only constant/subpower multiplicity in the current deterministic B01 labeling; equivalently C02's phase map already gives
\[
|\mathcal D|\le2|\Lambda|
\]
on the active direction set.

Therefore
\[
\boxed{
\#\{L\in\mathcal L:
\lambda(L)=\lambda_0,\ h(L)=h_0\}
\le
M^{o(1)}.
}
\tag{6}
\]

This is a physical statement on the selected bad-edge endpoints.

## 3. Count all active exact lines

Partition \(\mathcal L\) by
\[
(\lambda,h).
\]

By (6),
\[
L_{\max}
\le
M^{o(1)}
|\Lambda|\,|H|.
\tag{7}
\]

Therefore
\[
\max(|\Lambda|,|H|)
\ge
M^{-o(1)}L_{\max}^{1/2}.
\tag{8}
\]

Insert the bad-edge line-spread lower
\[
L_{\max}
\ge
n^{\delta-o(1)}(GH)^{1/2}.
\]

This yields
\[
\boxed{
\max(|\Lambda|,|H|)
\ge
n^{\delta/2-o(1)}(GH)^{1/4}.
}
\tag{9}
\]

The exponent is the same as the previous phase-or-first-lift lower; only the second coordinate has been upgraded from an auxiliary lift to a physical defect.

## 4. Defect richness is quartic-potential richness

C02's exact record potential is
\[
B_t(q)=\Psi_t(h(q)),
\]
with
\[
\Psi_t(h)
=
\frac{h^4+4\kappa h^2-4th}{3}.
\tag{10}
\]

For fixed \(t\) and one value \(B_0\), the equation
\[
\Psi_t(h)=B_0
\]
has at most four solutions in \(h\).

Hence
\[
\boxed{
|\{B_t(q_L):L\in\mathcal L\}|
\ge
|H|/4.
}
\tag{11}
\]

So the second branch is not merely broad in a raw root statistic. It is broad in an exact integer record potential whose differences are precisely
\[
J(q,q')=B_t(q)-B_t(q').
\]

The lift-rich alternative has therefore been converted into a potential-rich alternative already compatible with the generic \((L,L',J)\) code.

## 5. Interaction with the generic code

Checkpoint 61 leaves only the generic exact code
\[
(L,L',J).
\]

Checkpoint 59 proves
\[
\sum_{L,L',J}
D_{L,L',J}^2
\ll
M^{o(1)}
\frac{D}{GH}.
\tag{12}
\]

Checkpoint 64 adds that on at least one endpoint side the associated line labels cannot all lie in a small set of both:

- cofactor phases;
- quartic record potentials.

Thus the surviving hard block has genuine breadth in a cancellation coordinate or in a vertex-potential coordinate, not merely in an exact lift.

## 6. What this does not prove

The defect potential is a vertex potential.

Therefore an additive character
\[
e(\alpha B_t(q))
\]
is a gauge on a single record-transition edge, and breadth in \(B_t\) alone does not give cancellation after the opposite endpoint has been summed.

So the defect-rich branch is **not** declared closed.

Its value is structural:

- it removes the artificial first-lift lane;
- it places all remaining breadth in coordinates already intrinsic to the physical record graph;
- it makes the phase-rich and potential-rich branches directly comparable to C02's exact \(J\)-difference theorem.

## 7. Correct successor

The small-row branch now has a clean two-way split.

### Phase-rich

Retain the genuine cofactor phase before the opposite endpoint sum and prove a vector-valued row-weighted Bessel/large-sieve bound.

### Potential-rich

Use the exact potential values
\[
B_t(q)=\Psi_t(h(q))
\]
together with the already-retained differences
\[
J=B_t(q)-B_t(q')
\]
and the near-atomic line pair.

A useful next target is an **endpoint-potential incidence theorem**:

> for a fixed generic opposite exact line \(L'\) and fixed \(J\), the bad-edge mass cannot be simultaneously large on many distinct source potential values \(B_t(q)\) unless the source cofactor phases are also polynomially broad.

Such a theorem would feed the defect-rich branch back into the genuine phase-rich transform, leaving one signed analytic endpoint.

No further first-lift Fourier route is needed on the live large-prime chart.
