# C03 checkpoint 74 — C01 closes cross-\(\delta\) only before the scalar \(\gamma=0\) projection

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED integration-scope audit. Scalar eighth remains OPEN on the switching zero-mode small-row branch.

C01 now proves a sharp theorem for the **full-frequency**
cross-row Gram relation:

\[
\boxed{
\|K_{\rm all\text{-}\delta}\|_{2\to2}
\le n^{-1+o(1)}.
}
\tag{1}
\]

The proof is exceptionally strong:

- it unions all crossed row differences \(\delta=g-h\);
- it unions all Mellin scalings;
- fixing one physical output root leaves only \(O(1)\) compatible output
  states;
- no score injectivity is needed.

However this theorem does **not** close C03's live scalar small-row residual.

The reason is exact and already visible in checkpoint 18:

\[
\boxed{
\text{scalar same-level sum over }\Delta C
\Longleftrightarrow
\gamma=0.
}
\tag{2}
\]

C01's cross-\(\delta\) degree theorem uses the genuine full-frequency
orthogonality relation
\[
\boxed{
T(U_0)=T(V_0)=T(U_1)=T(V_1)=C,
}
\tag{3}
\]
together with
\[
\Phi(U_1)\Phi(V_1)=\Phi(U_0)\Phi(V_0).
\tag{4}
\]

Equation (3) is precisely the information supplied by the
\(\gamma\)-Fourier coordinate.

After the scalar \(\Delta C\)-sum has projected to \(\gamma=0\), equation
(3) is not available as a constraint on individual physical atoms.

Therefore (1) may be used only on a carrier where the switching-frequency
coordinate is still legitimately retained **before** the positive scalar
projection.

It cannot be appended afterwards to the \(\gamma=0\) small-row block.

## 1. Where the C01 theorem lives

For one input conditional state \(e\) and one output state \(e'\), the
full-frequency Gram expansion averages over the true switching frequency
\(\gamma\).

Orthogonality in \(\gamma\) forces equality of the alternate pair scores:
\[
T(U_0)=T(V_0)=T(U_1)=T(V_1).
\]

Then the \(r,s\) / Mellin part fixes the product of the nonzero pair
potentials.

Once those two equations hold, fixing one output root closes the remaining
output state with absolute multiplicity.

That is why the full all-\(\delta\) relation has only
\[
O(n)
\]
degree and the atom cap \(n^{-2}\) yields the \(n^{-1}\) Schur norm.

## 2. Where the C03 scalar residual lives

C03 checkpoint 18 proves that the scalar covariance does not retain the
switching offset.

It sums over all exact
\[
\Delta C.
\]

Fourier duality converts this sum into evaluation at
\[
\boxed{\gamma=0.}
\]

At that point the scalar object is the projected positive measure
\[
m(A,B)=\sum_Cf(C,A,B).
\]

The pair-score variable \(C\) has already been forgotten.

Thus two physical atoms contributing to the \(\gamma=0\) scalar residual
need **not** satisfy the pointwise equality (3).

Requiring (3) afterwards would be a new projector / illegal refinement.

## 3. Why checkpoint 67 remains only a placement lemma

Checkpoint 67 proves that the physical row difference
\[
\delta=g-h
\]
is a lossless refinement of the generic exact code:
\[
\sum_{c,\delta}D_{c,\delta}^2
\le
\sum_cD_c^2.
\]

That result remains correct.

What must be corrected is the stronger interpretation that the
\((c,\delta)\)-refined small-row zero-mode can automatically be fed into
C01's full-frequency Gram.

The row-pair **type** agrees, but the operator constraints do not:
C01 additionally uses (3), which the zero-mode carrier lacks.

Thus:
\[
\boxed{
\text{same row-pair type}
\not\Rightarrow
\text{same spectral operator}.
}
\tag{5}
\]

## 4. The new C01 theorem still removes a real branch

Whenever a proof route keeps the genuine switching frequency through the
paired B09/A01 analysis, C01 now settles the entire cross-\(\delta\)
aggregation at the target scale.

So the following are no longer live explanations of a scalar obstruction
**before the zero-mode projection**:

- many crossed row differences;
- Mellin scaling multiplicity;
- target-row placement;
- one-root output replication.

This confirms C03 checkpoint 18's earlier conclusion from the opposite
direction:

> every nonzero/full-frequency switching branch is analytically paid; the
> residual is exactly the zero mode.

## 5. Consequence for the phase-rich small-row lane

Checkpoint 65 splits a line-rich center into:

- cofactor-phase rich;
- \(J\)-rich.

Checkpoint 66 removes the arbitrary endpoint-coefficient obstruction on the
phase-rich side by a vector-valued row-conditioned gap transform.

But cofactor-phase richness by itself does **not** recreate the missing
switching-frequency projector.

Therefore the phase-rich lane still needs one of:

1. a signed estimate formulated directly at \(\gamma=0\);
2. a legitimate non-coboundary physical coordinate that survives the
   \(\Delta C\)-sum;
3. a structural inverse that converts phase richness into the \(J\)-rich /
   full-series return lane.

The full-frequency cross-\(\delta\) theorem is not item 1.

## 6. J-rich lane is unaffected

Checkpoints 69--73 operate entirely on exact physical bad-edge/book
geometry and exact B04 correspondences.

They do not use a \(\gamma\)-Fourier saving.

Hence their conclusions remain valid at the scalar zero mode:

- rooted joint \((J,\tau)\) support;
- synchronized-book full-series dispersion;
- level-free unit-germ rigidity;
- subpower fixed-germ degree.

This makes the \(J\)-rich lane the more structurally advanced of the two
zero-mode branches.

## 7. Exact updated frontier

The proof tree should now be read as:

### Full switching spectrum
\[
\gamma\ \text{retained}
\quad\Longrightarrow\quad
\text{C01 all-}\delta\text{ operator }n^{-1+o(1)}
\]
— **closed**.

### Scalar switching zero mode
\[
\gamma=0
\]
— **open**, with two typed successors:

1. phase-rich direct zero-mode signed estimate;
2. \(J\)-rich exact full-series return placement.

No further work should be spent on cross-\(\delta\) degree in the
full-frequency operator.

## 8. Verdict

**PROVED:** C01's new cross-\(\delta\) theorem is fully compatible with the
normalization, but it belongs to the pre-projection/full-frequency branch.

**NOT LEGAL:** impose its pair-score equality after the scalar
\(\gamma=0\) projection.

**LIVE ZERO-MODE TARGET:** exploit a coordinate that survives the switching
sum, or keep the exact full-series B04 return colour through the scalar
lower-bound chain.
