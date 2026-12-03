# C02 checkpoint — the critical double-anchor book is simultaneously defect- and row-difference-rainbow

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED multi-row refinement of the near-critical double-anchor carrier. Scalar eighth remains OPEN.

C02's critical-saturation checkpoints produce a double-anchor book:

- one common physical root \(x_*\);
- one common endpoint-disjoint record \(s_*\);
- \(L=n^{1-o(1)}\) outer records \(q_i\) at one fixed nonzero exact level
  \(t\);
- the \(q_i\)'s are pairwise root-disjoint outside \(x_*\);
- their ordinary defects \(h(q_i)\) are pairwise distinct.

This checkpoint adds the exact row structure required by the current main
P0-B handoff.

On the standard first-prime root core, the book may be thinned by only
\(M^{o(1)}\) so that the original score rows
\[
g(q_i)
\]
are also pairwise distinct.

Since the common record \(s_*\) has one fixed row
\[
g_*:=g(s_*),
\]
the crossed row differences
\[
\boxed{
\delta_i=g(q_i)-g_*
}
\tag{1}
\]
are pairwise distinct as well.

Thus critical saturation forces a genuine
\[
\boxed{
\text{common-root + common-record + }h\text{-rainbow + }\delta\text{-rainbow}
}
\]
multi-edge carrier.

This is exactly stronger than the forbidden shortcut of applying Fourier
directly to an unstructured union of \(\delta\)-slices.

---

## 1. Fixed root + fixed original row has subpower record fibre

Work in one fixed role orientation.  Write one fixed-\(t\) record as
\[
q=(x,y;x',y')
\]
with
\[
P(x)-P(y)-P(x')+P(y')=t.
\tag{2}
\]

Suppose the common root \(x_*\) occupies the \(x\)-slot.  The original first
row is
\[
g\equiv P(x)-P(y)\pmod p.
\tag{3}
\]

On the retained first-prime root core,
\[
P:A_p\to\mathbf F_p
\]
is injective up to the already-paid \(M^{o(1)}\) lift convention.

Fix
\[
x=x_*,\qquad g.
\]
Then (3) determines
\[
P(y)\equiv P(x_*)-g\pmod p,
\]
hence
\[
\boxed{
y
}
\]
up to \(M^{o(1)}\) physical choices.

Equation (2) then prescribes the exact nonzero binary cubic difference
\[
P(x')-P(y')
=
P(x_*)-P(y)-t.
\tag{4}
\]

If the right side were zero, injectivity/monotonicity on the clean physical
tail would force \(x'=y'\), contrary to four-distinctness.

Therefore the standard binary cubic-difference divisor theorem gives
\[
M^{o(1)}
\]
choices for \((x',y')\).

Hence
\[
\boxed{
\#\{q:
t(q)=t,\ x(q)=x_*,\ g(q)=g\}
\le M^{o(1)}.
}
\tag{5}
\]

The other three fixed-root roles are identical after the finite orientation
change.

---

## 2. Row-rainbow thinning

Let \(\mathcal F\) be the root-private, defect-rainbow outer family from
\`c02-critical-saturation-double-anchor-overlap-book.md\`.

Equation (5) says one original row colour \(g\) occurs on at most
\(M^{o(1)}\) arms.

Choose one arm per row colour.  The surviving family
\[
\mathcal F_{\rm row}
\]
satisfies
\[
\boxed{
|\mathcal F_{\rm row}|
\ge
|\mathcal F|M^{-o(1)}
=
n^{1-o(1)}
}
\tag{6}
\]
at critical \(n^{4-o(1)}\) saturation, and retains:

- common root \(x_*\);
- common endpoint-disjoint record \(s_*\);
- outer-root privacy;
- pairwise distinct \(h\);
- pairwise distinct original rows \(g\).

Because \(s_*\) is fixed,
\[
g\mapsto\delta=g-g(s_*)
\]
is injective. Thus
\[
\boxed{
\#\{\delta_i:i\in\mathcal F_{\rm row}\}
=
|\mathcal F_{\rm row}|.
}
\tag{7}
\]

---

## 3. This is not the row-difference Fourier gauge no-go

C01 proves that, for an arbitrary operator written as row blocks, inserting
Fourier in
\[
\delta=g-h
\]
alone is only diagonal conjugation and creates no norm saving.

The present carrier is different.

The \(\delta_i\)'s are attached to a family that already has two physical
anchors:

1. every arm record contains the same root \(x_*\);
2. every covariance atom uses the same endpoint-disjoint record \(s_*\).

Moreover the arms are root-private outside \(x_*\) and carry distinct exact
ordinary defects \(h_i\).

Therefore (7) should be used only as an additional edge colour inside a
multi-edge/rooted return calculation, exactly as required by the main P0-B
handoff.  No standalone \(\delta\)-Fourier gain is claimed.

---

## 4. Fixed row and defect are even more rigid

Combining (5) with
\`c02-fixed-level-ordinary-defect-spread.md\`,
one also has
\[
\boxed{
(x_*,t,g,h)
\Longrightarrow
M^{o(1)}
\text{ physical records}.
}
\tag{8}
\]

On the canonical generic line chart, C02 checkpoint 19 further gives
absolute local coding after
\[
(a,U,h,\Omega_{\rm det})
\]
is fixed.

Thus the double-anchor book has no hidden polynomial multiplicity inside one
simultaneous
\[
(g,h,a,U,\Omega_{\rm det})
\]
cell.  A large book must genuinely spread in these physical coordinates.

---

## 5. Interface to the crossed atom

For every arm \(q_i\), keep the actual endpoint-disjoint covariance atom
\[
(q_i,s_*).
\]

Its crossed B09/A04 transitions have row difference
\[
\delta_i=g(q_i)-g_*,
\]
while the original exact level \(t\), root anchor \(x_*\), and full
provenance of \(s_*\) remain external decorations.

Therefore the family realizes polynomially many distinct exact crossed-row
differences **before** any root/record anchor is forgotten.

This is the typed carrier missing from the earlier fixed-\(\delta\)
exhaustion.

---

## 6. Successor

On the multi-row double-anchor book, apply one of the genuine non-coboundary
coordinates already present on the crossed transition:

- the physical one-character B09 quotient phase;
- the multilevel B04 voltage after a legitimate two-arm role-switch/return;
- the canonical cofactor determinant after anchored B03 refinement.

The next concrete target is a pair-codegree theorem:

> for two arms in the double-anchor book, fixing the relative physical
> phase/voltage label and the two exact row differences
> \((\delta_i,\delta_j)\) leaves only \(M^{o(1)}\) arm pairs, except for an
> explicitly classified split/reflection lane.

Because \(\delta_i\) is already rainbow, such a theorem would turn the
P0-B cross-\(\delta\) union into a genuine rooted trace/cycle estimate
without inventing a new Fourier projector.

No global STATUS.md or HANDOFF.md edit is made.
