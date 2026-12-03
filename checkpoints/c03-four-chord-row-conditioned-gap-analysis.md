# C03 checkpoint 66 — four-chord row-conditioned gap analysis has constant norm on the bad covariance block

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED normalization-safe insertion of C01's sparse one-row operator into the live small-row covariance edge. Scalar eighth remains OPEN only after shared-frequency/cross-row coupling of the resulting gap states.

C01's newest theorem proves that for one genuine first-prime score row \(g\), the physical single-chord map
\[
y\longmapsto j=x-y
\]
has vector-valued operator norm at most \(\sqrt2\), even after arbitrary unit phase twisting.

A fixed exact-\(t\) record in row \(g\) consists of two row-\(g\) chords. A live covariance atom pairs one row-\(g\) record with one row-\(h\) record.

Applying the vector-valued theorem successively to all four physical chords gives a constant-norm analysis map from the true bad-edge coefficients to the four physical gap coordinates:
\[
\boxed{
\|\mathcal T_{g,h}\|_{2\to2}\le4.
}
\tag{1}
\]

Direct-summing the original rows \(g,h\) preserves the same bound. Therefore
\[
\boxed{
\left\|
\bigoplus_{g,h}\mathcal T_{g,h}
\right\|_{2\to2}
\le4.
}
\tag{2}
\]

The Hilbert fibre may retain simultaneously:

- the complete opposite covariance endpoint;
- both original row labels \(g,h\);
- the generic exact code \((L,L',J)\);
- exact first lifts and A02/B09 codes;
- endpoint-disjointness and role/orientation labels;
- any fixed shared-frequency index;
- arbitrary unit cofactor/chirp multipliers.

Thus the phase-rich small-row branch has **no endpoint-coefficient or row-placement loss in passing to physical gaps**.

The remaining analytic obstruction is exactly the shared-frequency identification and cross-row coupling after the four bounded single-chord maps have been formed.

## 1. One row, one chord

Fix a cleaned score row
\[
\mathcal R_g
=
\{(x,y):P(x)-P(y)\equiv g\pmod p\}.
\]

C01 proves that for arbitrary Hilbert-valued input \(f(y)\) and arbitrary unit multipliers \(\omega_{x,y}\),
\[
\sum_j
\left\|
\sum_{\substack{(x,y)\in\mathcal R_g\\x-y=j}}
\omega_{x,y}f(y)
\right\|_{\mathcal H}^2
\le
2
\sum_y\|f(y)\|_{\mathcal H}^2.
\tag{3}
\]

The proof uses only:

- degree at most one in the physical endpoint column \(y\);
- degree at most two in the gap row \(j\).

It is therefore valid after all actual small-row deletions.

## 2. One exact-level record: two row-\(g\) chords

Write one retained exact-\(t\) record \(q\) as two physical chords
\[
c_0=(x_0,y_0),
\qquad
c_1=(x_1,y_1)
\]
in the same original score row \(g\), with gaps
\[
j_0=x_0-y_0,
\qquad
j_1=x_1-y_1.
\]

Let the record coefficient be Hilbert-valued and allow it to depend arbitrarily on:

- both chord endpoints;
- the opposite covariance record;
- \(L(q)\);
- \(J\);
- all lift/code labels.

Apply (3) to \(c_0\), keeping every other variable inside the Hilbert coordinate. The norm cost is at most \(\sqrt2\).

Then apply (3) to \(c_1\), keeping \(j_0\) and the same auxiliary data in the Hilbert coordinate. The second cost is at most \(\sqrt2\).

Hence the two-chord record analysis
\[
\mathcal T_g^{(2)}
:
(y_0,y_1,\text{aux})
\longmapsto
(j_0,j_1,\text{aux})
\]
satisfies
\[
\boxed{
\|\mathcal T_g^{(2)}\|_{2\to2}
\le2.
}
\tag{4}
\]

No independence of the two chord coefficients is assumed.

The exact-\(t\) relation only restricts the physical support and therefore cannot increase the norm.

## 3. One covariance edge: four chords

Now pair a row-\(g\) record \(q\) with a row-\(h\) record \(r\).

Write the second record gaps as
\[
k_0,k_1.
\]

Apply \(\mathcal T_g^{(2)}\) to the first record and \(\mathcal T_h^{(2)}\) to the second, retaining the other record as Hilbert data at each step.

The composed four-chord map
\[
\mathcal T_{g,h}^{(4)}
:
\text{physical covariance edge}
\longmapsto
(j_0,j_1;k_0,k_1)
\]
therefore has
\[
\boxed{
\|\mathcal T_{g,h}^{(4)}\|_{2\to2}
\le
2\cdot2
=
4.
}
\tag{5}
\]

Arbitrary unit phases on any or all four chord incidences do not change the proof.

## 4. Original row weights stay inside the coefficient

On the dyadic bad block, the physical covariance coefficient contains the original factor
\[
\frac1{N_gN_h}.
\]

Place this scalar in the input coefficient before applying the four chord maps.

Equations (3)--(5) are homogeneous, so
\[
\frac1{N_gN_h}
\]
passes unchanged through the analysis.

There is no replacement by crossed-row populations and no square-root reweighting.

Thus the output square mass is bounded by
\[
\boxed{
\sum_{g,h}
\sum_{j_0,j_1,k_0,k_1}
\|F_{g,h}(j_0,j_1;k_0,k_1)\|_{\mathcal H}^2
\le
16
\sum_{\text{physical bad edges}}
|a_e|^2.
}
\tag{6}
\]

## 5. Direct sum over all original rows

Keep the ordered row pair
\[
(g,h)
\]
as an output coordinate.

Different row pairs are then orthogonal by definition of the analysis Hilbert space, so
\[
\left\|
\bigoplus_{g,h}\mathcal T_{g,h}^{(4)}
\right\|
=
\sup_{g,h}
\|\mathcal T_{g,h}^{(4)}\|
\le4.
\tag{7}
\]

Therefore there is no factor equal to:

- the number of active \(g\)-rows;
- the number of active \(h\)-rows;
- the number of row pairs.

This is a legitimate direct sum because \(g,h\) are original physical input labels, not replicated output colours.

## 6. The exact \((L,L',J)\) code may be retained for free

On the generic small-row branch, every physical covariance edge already carries
\[
c(e)=(L(q),L(r),J(q,r)).
\]

Retain \(c(e)\) as part of the Hilbert coordinate throughout Sections 2--5.

The proof of (3) never sums this coordinate, so (6) strengthens to the code-refined form
\[
\boxed{
\sum_{g,h,c}
\sum_{\mathbf j}
\|F_{g,h,c}(\mathbf j)\|_{\mathcal H}^2
\le
16
\sum_e|a_e|^2.
}
\tag{8}
\]

Checkpoint 59 says conversely that one generic exact code has only
\[
M^{o(1)}
\]
physical gap quadruples \(\mathbf j\).

Thus the exact code and the true gap state are compatible fine coordinates; no polynomial coarse/fine norm is hidden between them.

## 7. Cofactor phase may be inserted before endpoint collapse

For a record with gap ratio
\[
\alpha=j_0/j_1,
\]
the genuine cofactor phase is
\[
\lambda=\alpha-\alpha^{-1}.
\]

Any fixed character/chirp multiplier built from the physical gap/cofactor data has modulus one.

Therefore it may be inserted into the four single-chord maps before the endpoint variables are collapsed, without changing (5)--(8).

This removes the old arbitrary endpoint-coefficient objection to the phase-rich route.

What it does **not** supply is an extra power saving: a fixed unit twist cannot reduce a norm by itself.

The only remaining phase-rich question is whether the **same physical frequency** shared by the two chords and the opposite covariance record forces a nontrivial trace cancellation after these bounded maps are paired.

## 8. Relation to checkpoint 65

Checkpoint 65 proves centerwise:
\[
\text{phase-rich}
\quad\text{or}\quad
J\text{-rich}.
\]

Checkpoint 66 handles the first structural obstacle on the phase-rich side:

\[
\boxed{
\text{phase-rich bad neighbors}
\to
\text{four true gap coordinates}
}
\]
with constant vector-valued norm and all original weights preserved.

Hence the phase-rich branch cannot fail because:

- physical endpoints are sparse;
- arbitrary endpoint coefficients absorb the chirp;
- too many original rows are summed;
- the opposite covariance endpoint was discarded.

All four explanations are now excluded.

## 9. Exact remaining phase-rich trace

After checkpoint 66, the next object should be written as a four-operator shared-frequency form.

Schematically, with one common physical frequency package \(\sigma\),
\[
\boxed{
\sum_\sigma
T_{g,0}(\sigma)
T_{g,1}(\sigma)^*
\,
\mathcal C_{g,h,L,L',J}
\,
T_{h,0}(\sigma)
T_{h,1}(\sigma)^*.
}
\tag{9}
\]

Each \(T\) individually has constant norm by C01/checkpoint 66.

The unresolved issue is the same-\(\sigma\) correlation across all four factors and the physical coupling operator
\[
\mathcal C_{g,h,L,L',J}.
\]

Checkpoint 59 gives the strongest current control on \(\mathcal C\): its exact code cells are near-atomic in the four gap variables.

Thus the next falsifiable theorem is:

> show that the code-refined shared-frequency four-operator trace has Hilbert--Schmidt/Schatten norm \(M^{o(1)}\), except on the already-paid homogeneous resonance.

No further one-row cofactor theorem is needed.
