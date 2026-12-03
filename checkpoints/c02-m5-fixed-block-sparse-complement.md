# C02 checkpoint — a fixed generic two-edge block leaves only a subpower-codegree block pair in an m=5 return word

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED weighted three-block Schur reduction inside a fixed physical m=5 joint state. No new projector is introduced. Scalar eighth remains OPEN at aggregation over return states.

Consider a clean six-edge return word on the current three-edge-arm \(m=5\)
branch.  Cut the cyclic word into three consecutive two-edge blocks
\[
\boxed{
\mathcal W=B_0B_1B_2.
}
\tag{1}
\]

Assume each selected block lies on the generic shortest-path locus
\[
\Delta_{\rm joint}\ne0
\]
from
\`c02-length2-v1-theta-v2-generic-finite.md\`.

Retain the genuine physical word state
\[
\boxed{
T(\mathcal W)
=
\bigl(
V_1(\mathcal W),
\Theta_{\rm B09}(\mathcal W),
V_2(\mathcal W)
\bigr).
}
\tag{2}
\]

Fix:

- the entire physical block \(B_0\);
- the complete total state
  \[
  T(\mathcal W)=T_*;
  \]
- the cyclic graph boundary/orientation and the fixed signed exact-level
  pattern.

Then the compatibility relation between the remaining physical blocks
\[
B_1,\ B_2
\]
has subpower degree on **both** sides:
\[
\boxed{
\max_{B_1}
\#\{B_2:B_0B_1B_2\text{ has state }T_*\}
\le M^{o(1)},
}
\tag{3}
\]
\[
\boxed{
\max_{B_2}
\#\{B_1:B_0B_1B_2\text{ has state }T_*\}
\le M^{o(1)}.
}
\tag{4}
\]

Consequently, if one physical word has product weight
\[
w(B_0)w(B_1)w(B_2)
\]
for nonnegative block weights, then the entire fixed-\((B_0,T_*)\) book
satisfies the genuine Schur/square-function estimate
\[
\boxed{
\sum_{\substack{B_1,B_2:\\
T(B_0B_1B_2)=T_*}}
w(B_0)w(B_1)w(B_2)
\le
M^{o(1)}
w(B_0)
\left(\sum_{B_1}w(B_1)^2\right)^{1/2}
\left(\sum_{B_2}w(B_2)^2\right)^{1/2}.
}
\tag{5}
\]

Thus a fixed generic two-edge block does **not** leave an arbitrary positive
prefix book once the genuine \(m=5\) total state is retained.  The remaining
prefix synthesis is a sparse block-pair operator.

This is stronger than the one-edge prefix-load viewpoint and is exactly
typed for C01's weighted first-difference / return-colour branch.

It does **not** assert that different values of \(V_2\) are orthogonal.
Equation (5) is conditional on the full total state \(T_*\), so aggregation
over many \(m=5\) return colours is still the live problem.

---

## 1. Joint state composition

For every clean path block \(B\), write
\[
\Phi(B)
=
\bigl(V_1(B),\Theta(B),V_2(B)\bigr).
\tag{6}
\]

For concatenation,
\[
V_1(BB')=V_1(B)+V_1(B'),
\tag{7}
\]
\[
V_2(BB')=V_2(B)+V_2(B'),
\tag{8}
\]
and on the live one-character B09 chart
\[
\Theta(BB')=\Theta(B)\Theta(B').
\tag{9}
\]

Traversal reversal only applies the corresponding known sign/inverse
operation.

Thus (6) takes values in the product group
\[
\mathcal G
=
(\text{additive }V_1)
\times
(\text{multiplicative }\Theta)
\times
(\text{additive }V_2),
\tag{10}
\]
at the purely algebraic level.

No Fourier structure on the final factor is asserted.

For a fixed cyclic orientation,
\[
\boxed{
\Phi(B_0)\Phi(B_1)\Phi(B_2)=T_*.
}
\tag{11}
\]

---

## 2. Fix B1: the state of B2 is forced

Fix one physical \(B_1\).

The concatenated prefix
\[
\mathcal P=B_0B_1
\]
is now completely physical and fixed.

Equation (11) forces
\[
\boxed{
\Phi(B_2)
=
T_*
\bigl(\Phi(B_0)\Phi(B_1)\bigr)^{-1}.
}
\tag{12}
\]

The terminal graph boundary of the whole cyclic word is fixed by \(B_0\),
while the initial boundary of \(B_2\) is fixed by the terminal root of
\(B_1\).

Hence \(B_2\) is exactly in the fixed-boundary two-edge closing situation of
\`c02-m5-two-edge-block-closing.md\`.

Because
\[
\Delta_{\rm joint}(B_2)\ne0,
\]
that theorem gives
\[
\#\{B_2\}\le M^{o(1)}.
\]
This proves (3).

---

## 3. Fix B2: cyclically reverse the argument

Now fix \(B_2\).

Cyclically write the same closed word as
\[
\mathcal W=B_2B_0B_1.
\]

The prefix
\[
B_2B_0
\]
is fixed, and the required state of the final two-edge block \(B_1\) is
forced by \(T_*\).

Its two graph boundaries are fixed by:

- the end of \(B_0\);
- the beginning of \(B_2\),

with the known cyclic orientation.

Again
\[
\Delta_{\rm joint}(B_1)\ne0
\]
and the two-edge closing theorem gives
\[
\#\{B_1\}\le M^{o(1)}.
\]

This proves (4).

No symmetry assumption on the physical weights is needed.

---

## 4. Schur bound

Let
\[
A(B_1,B_2)
=
1_{\{T(B_0B_1B_2)=T_*\}}
\]
on the retained clean/generic support.

Equations (3)--(4) give
\[
\max_{B_1}\sum_{B_2}A(B_1,B_2)
\le M^{o(1)},
\]
\[
\max_{B_2}\sum_{B_1}A(B_1,B_2)
\le M^{o(1)}.
\]

The elementary bipartite Schur bound therefore gives
\[
\boxed{
\|A\|_{\ell^2(B_2)\to\ell^2(B_1)}
\le M^{o(1)}.
}
\tag{13}
\]

Applying (13) to the vectors
\[
x(B_1)=w(B_1),
\qquad
y(B_2)=w(B_2)
\]
yields
\[
\sum_{B_1,B_2}
A(B_1,B_2)w(B_1)w(B_2)
\le
M^{o(1)}
\|w_{B_1}\|_2
\|w_{B_2}\|_2.
\]

Multiplying by the fixed weight \(w(B_0)\) proves (5).

---

## 5. Exact physical-weight interpretation

In the scalar carrier, a six-edge return word inherits the product of the
genuine reciprocal-row edge/record masses.

After a fixed role convention, those factors may be grouped into the three
two-edge blocks:
\[
W(\mathcal W)
=
w(B_0)w(B_1)w(B_2).
\tag{14}
\]

Any fixed finite role multiplicity is absorbed into \(M^{o(1)}\).

Thus (5) is not an abstract unweighted graph statement.  It is compatible
with the original reciprocal-row normalization.

If a block internally has several original record provenances, C02's
fixed-crossed-edge provenance theorem applied to its two physical edges
costs only another subpower factor.

---

## 6. What this removes from the fixed-block book

A priori, a fixed \(B_0\) could belong to many return words because both
remaining two-edge blocks vary.

Equation (5) shows that after the full physical joint return state is fixed,
the two free blocks cannot combine with large positive codegree.

The book is not controlled by
\[
\|w_{B_1}\|_1\|w_{B_2}\|_1.
\]
It is controlled by the square functions
\[
\boxed{
\|w_{B_1}\|_2\|w_{B_2}\|_2.
}
\tag{15}
\]

This is the precise weighted gain supplied by the generic shortest-path
finite-map theorem.

In particular, a power-large fixed-block book at one fixed state forces a
genuine \(\ell^2\) concentration in at least one of the two complementary
two-edge block families.  It cannot arise only from a diffuse Cartesian
product of prefixes.

---

## 7. Proof-order scope

The total state \(T_*\) contains \(V_2\).

Therefore (5) may be used:

- inside a fixed \(m=5\) return-colour cell;
- inside an equal-return collision kernel;
- after C01's weighted first-difference decomposition has already retained
  the selected return colour structurally.

It may **not** be summed over all \(V_2\)-values as an orthogonal Hilbert
direct sum unless some independent argument justifies that synthesis.

Likewise no extra \(p^{-1}\) is claimed.

The B09 multiplicative coordinate in \(T_*\) is the already-existing
physical one-character state; no second character is invented.

---

## 8. Rank-drop branch

The theorem assumes
\[
\Delta_{\rm joint}(B_i)\ne0
\]
for the relevant two-edge blocks.

This is a fixed pre-supplied bounded-degree condition in each block's
existing B03 code.

Therefore a weighted hard-level extraction which cannot place a polynomial
fraction of its return mass into the generic block relation must concentrate
on one of finitely many occurrences of the **fixed rank-drop hypersurface**,
not on an adaptive \(V_2\)-level.

That is a legitimate structural inverse.

---

## 9. Successor

The remaining m=5 aggregation has now been reduced to two explicit
possibilities:

1. **generic state cells:** use (5) together with C01's weighted return
   \(B_h\) partition / square-function bookkeeping to sum the sparse
   block-pair relations without declaring \(V_2\) spectral;
2. **rank-drop concentration:** classify or charge
   \[
   \Delta_{\rm joint}=0
   \]
   on the shortest-path B03 code.

No local final-edge, two-edge-block, determinant-sheet, or B09 quotient
fibre should be reopened.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
