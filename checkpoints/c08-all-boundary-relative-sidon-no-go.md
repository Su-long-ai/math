# C08 checkpoint — all-boundary two-source relative labels are not Sidon; exact-level coupling is essential

**Status: PROVED finite-field physical no-go for the tempting local-Sidon upgrade. Scalar eighth remains OPEN.**

C02's newest center-pair theorem obtains a strict \(K^{-1+o(1)}\)
collision saving with the ordered center pair retained. The remaining loss
is one fixed-\(\tau\) center-pair matching synthesis, where crude Cauchy costs
\(K\).

A natural strengthening would be to replace the one-port bounded-fibre input
by a Sidon-scale theorem for the center-pair relative label

\[
\ell_{c_1,c_2}(d)
=
\left(
\mathcal W(c_1,d)-\mathcal W(c_2,d),
\frac{\theta(c_2,d)}{\theta(c_1,d)}
\right)
\in
\mathbf F_p\times\mathbf F_p^\times
\]

as the physical target chord \(d\) varies across all boundaries.

If this label image had relative energy \(O(K^2)\), then the two-port
convolution could improve from Young's \(K^3\) scale to \(K^2\), leaving a
net \(K^{-1}\) saving even after the final matching Cauchy.

That local theorem is false.

There is an explicit live finite-field cubic example where one fixed
multiplicative phase slice already occupies a positive-density subset of the
entire additive coordinate. Its relative energy is larger than Sidon scale
by a factor comparable to \(p\).

Therefore no proof of the last matching strictness can use only the local
all-boundary \((\Delta\mathcal W,\Delta\theta)\) map. It must use the
same-exact-level companion / synchronized CRT strip structure which is
absent from this one-chord test.

---

## 1. Physical relative-label map

Work with

\[
P(X)=X^3+X
\]

over

\[
\mathbf F_{23}.
\]

For a source chord \(c=(x,y)\) and target chord \(d=(z,w)\), use the genuine
level-weighted B04 voltage

\[
\mathcal W(c,d)
=
\bigl(G(c)-G(d)\bigr)
\frac{q}{j-q},
\]

where

\[
j=x-y,\qquad q=z-w,\qquad
G(a,b)=P(a)-P(b).
\]

Use the actual B09 quotient phase

\[
\theta(c,d)=\lambda(c,d)/\mu(c,d)
\]

on the live four-root nonzero-phase chart.

Fix the two source chords

\[
\boxed{
c_1=(19,4),\qquad c_2=(5,8).
}
\]

For every live target chord \(d\), define

\[
H(d)=
\mathcal W(c_1,d)-\mathcal W(c_2,d),
\]

\[
Q(d)=
\theta(c_2,d)\theta(c_1,d)^{-1}.
\]

This is precisely the all-boundary two-source relative label whose fixed
fibres were proved \(O(1)\) in the existing C08 voltage/holonomy checkpoints.

---

## 2. One fixed phase already has linear target population

Take

\[
\boxed{Q_0=14.}
\]

A direct exhaustive calculation over all ordered target chords gives

\[
\boxed{
\#\{d:\ Q(d)=14,\ d\text{ live}\}=30.
}
\]

These 30 targets realize exactly 15 additive voltages:

\[
\boxed{
\mathcal H
=
\{0,1,2,3,5,6,7,9,10,13,14,15,16,17,20\}.
}
\]

Every joint cell \((H,Q_0)\) has multiplicity at most three, fully
consistent with the proven bounded joint fibre.

Thus bounded \((H,Q)\)-fibres do not imply that a fixed phase slice is
small. They only say that its \(O(p)\) points spread over \(O(p)\)
different voltages.

This is exactly the geometry that can make Young sharp.

---

## 3. Relative-label energy is almost maximally additive

Choose one live target chord for each

\[
H\in\mathcal H.
\]

The resulting 15 relative labels all lie on the horizontal group coset

\[
\mathcal H\times\{14\}
\subset
\mathbf F_{23}\times\mathbf F_{23}^{\times}.
\]

Since the multiplicative coordinate is fixed, group-relative energy equals
ordinary additive energy of \(\mathcal H\):

\[
E_G
=
\#\{
h_1-h_2=h_3-h_4:
h_i\in\mathcal H
\}.
\]

Exact counting gives

\[
\boxed{
E_G=2247.
}
\]

The Sidon scale is only

\[
|\mathcal H|^2=225,
\]

so

\[
\boxed{
E_G/|\mathcal H|^2
=
9.986\ldots
}
\]

already at the tiny prime \(23\).

More importantly, the universal Cauchy lower for a subset of
\(\mathbf F_{23}\) is

\[
\frac{|\mathcal H|^4}{23}
=
2201.08\ldots,
\]

and the observed energy \(2247\) is almost exactly this dense-additive
scale.

So this is not a repeated-cell artefact. The joint map can support a phase
slice whose additive coordinate is essentially as energy-dense as an
arbitrary positive-density subset of \(\mathbf F_p\).

---

## 4. Why this is compatible with all existing fibre theorems

The existing C08 checkpoints prove

\[
\boxed{
\text{fixed two sources + fixed }(H,Q)
\Longrightarrow
O(1)\text{ target chords}.
}
\]

The present example obeys that theorem: every \((H,14)\) cell contains at
most three targets.

But a Sidon theorem requires control of relative collisions between
different label values:

\[
\ell(d_1)\ell(d_2)^{-1}
=
\ell(d_3)\ell(d_4)^{-1}.
\]

A two-dimensional target-chord space mapping finitely to the
two-dimensional group

\[
\mathbf F_p\times\mathbf F_p^\times
\]

has no reason to suppress this energy. Fixing one multiplicative output
still leaves a one-dimensional algebraic family, and its additive coordinate
can occupy a positive fraction of \(\mathbf F_p\).

This is exactly what the witness realizes.

The earlier fixed-port Sidon theorem is not contradicted: that theorem fixes
one source and one boundary, leaving a one-dimensional port curve with
trivial group stabilizer. Here the target boundary varies, and the two-source
relative map is genuinely two-dimensional before the phase slice.

---

## 5. Consequence for the latest center-pair strictness theorem

The newest C02 center-pair convolution theorem uses only

\[
\sup_g
\#\{s:\ell_{r,r'}(s)=g\}
\le M^{o(1)}
\]

on each port. That bounded-fibre input is compatible with the example above.

Hence its Young bound

\[
\|\mu_L*\mu_R\|_2^2
\ll
K^3
\]

cannot in general be improved to \(K^2\) from local voltage/phase geometry
alone.

Abstractly, a fixed-phase horizontal slice can already behave like an
additive subgroup/coset and saturate Young at the critical scale.

Therefore the final fixed-\(\tau\) matching synthesis cannot be closed by
another theorem of the form

> the all-boundary relative \((H,Q)\) map is algebraic / finite-to-one,
> therefore it is Sidon.

That implication is false.

---

## 6. What extra structure remains available

The finite-field witness deliberately omits the strongest canonical-strip
input:

- every outer leaf is a full four-root record at the same exact nonzero
  integer level \(h\);
- all leaves come from one synchronized CRT two-row strip;
- each selected target chord has its exact companion chord in the same
  outer record;
- the \(q\)-native score coordinate is the distinct CRT column;
- leaves are globally root-private.

Thus the remaining viable strictness target is now sharply companion-aware:

\[
\boxed{
\text{fixed-}\tau\text{ center matching}
+
\text{same exact-}h\text{ companion records}
\Longrightarrow
\text{better-than-Cauchy synthesis}.
}
\]

Equivalently, one must prove that a long exact-\(h\) synchronized strip
cannot choose its physical outer chords so that the center-pair relative
labels lie for many centers on one high-energy horizontal or affine group
slice.

That is a multi-record exact-level theorem, not a local label-curve theorem.

---

## 7. Regression

The companion standard-library regression is

experiments/c08_all_boundary_relative_sidon_no_go.py

and prints

all_boundary_relative_sidon_no_go=PASS.

It verifies:

- 30 live targets at \(Q=14\);
- 15 distinct voltages;
- maximum fixed \((H,Q)\) fibre at most 3;
- relative energy \(2247\);
- energy \(>9|\mathcal H|^2\);
- energy above the Cauchy floor \(|\mathcal H|^4/23\).

---

## 8. Verifier ledger

- fixed-boundary one-source port curve is Sidon-scale: **PROVED**;
- all-boundary two-source relative map has bounded point fibres:
  **PROVED**;
- bounded all-boundary fibres imply Sidon-scale relative energy:
  **FALSE**;
- local relative-label geometry alone improves C02's \(K^3\) Young bound:
  **FALSE**;
- remaining source of strictness: **exact-level companion / synchronized
  CRT coupling**.

No global STATUS.md / HANDOFF.md edit is made.
