# C03 checkpoint 76 — C08 critical clean-core packing is automatically full-correspondence rainbow

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED integration of C08 critical clean-core packing with C01 projective-spectrum factorization. Scalar eighth remains OPEN only at selected-unit-branch merging / repeated-root branch.

C08 now proves that critical edge-uniform saturation yields either:

1. a new non-core repeated-root fan of size
   \[
   n^{1-\varepsilon-o(1)};
   \]
2. or a clean-core family
   \[
   \mathscr W'
   \]
   of actual two-edge B04 walks with
   \[
   \boxed{
   |\mathscr W'|
   \ge
   n^{1-\varepsilon-o(1)}
   }
   \tag{1}
   \]
   sharing only the explicitly fixed center/boundary core and otherwise
   pairwise root-disjoint.

On the second branch no additional fixed-core factorization theorem is
needed.

C01's projective-spectrum theorem is global:

\[
\boxed{
\text{one prescribed full exact two-edge B04 correspondence}
\Longrightarrow
M^{o(1)}
\text{ physical length-two paths}
}
\tag{2}
\]
over **all** graph endpoints, on the entire live unit chart.

Therefore the clean-core family realizes
\[
\boxed{
n^{1-\varepsilon-o(1)}
}
\tag{3}
\]
distinct exact full-series two-edge correspondence colors.

Thus the critical edge-uniform line has already been converted to a
polynomial full-correspondence rainbow carrier.  The local factorization and
root-reuse issues are both removed.

## 1. C08 clean-core carrier

C08 fixes:

- one exact nonzero hard level / first-prime provenance;
- one physical center record \(q_*\);
- one ordered physical boundary \(\beta_*=(a_*,b_*)\);
- all deterministic C02 port/cross-code choices.

It then extracts
\[
\mathscr W'
\]
with (1) such that distinct walks share no physical roots outside the fixed
finite common core.

Every \(W\in\mathscr W'\) is an actual retained two-edge B04 walk with its
exact edge levels and physical branch data.

## 2. Exact full-correspondence color

For one walk \(W\), let
\[
\mathscr C(W)
\]
be its complete exact composed B04 correspondence, retaining the physical
edge orientation/branch provenance.

This is the same full-series object used by C01's projective-spectrum
factorization theorem.

No finite return jet is taken.

## 3. One color has subpower global path fibre

C01 proves that the projective nonunit spectrum of the second factor is
visible inside the composite relation, including:

- repeated nonunit multipliers;
- zero multiplier;
- infinite multiplier.

That spectrum determines the second edge shape with absolute multiplicity.
The composite unit branch then recovers the first edge shape.

The fixed-shape exact physical edge theorem leaves only \(M^{o(1)}\)
physical realizations.

Hence
\[
\boxed{
\#\{W:\mathscr C(W)=C\}
\le M^{o(1)}
}
\tag{4}
\]
globally, before imposing the C08 fixed center or boundary.

The clean-core restrictions only thin this fibre.

## 4. Rainbow consequence

Partition \(\mathscr W'\) by \(\mathscr C(W)\).

From (1) and (4),
\[
\#\{\mathscr C(W):W\in\mathscr W'\}
\ge
M^{-o(1)}|\mathscr W'|.
\]

Thus
\[
\boxed{
\#\{\mathscr C(W)\}
\ge
n^{1-\varepsilon-o(1)}.
}
\tag{5}
\]

Taking one walk per full color preserves the same exponent and also preserves
the clean-core root-disjointness.

So one may assume simultaneously:

- fixed center/boundary core;
- outer roots pairwise private;
- all full exact two-edge correspondences distinct.

## 5. Weighted collision consequence

Let the C08 walk weights be \(w_W\ge0\).

For a full correspondence color \(C\), put
\[
\nu(C)=\sum_{\mathscr C(W)=C}w_W.
\]

Since one color contains only \(M^{o(1)}\) physical walks,
\[
\nu(C)^2
\le
M^{o(1)}
\sum_{\mathscr C(W)=C}w_W^2.
\]

Summing over colors:
\[
\boxed{
\sum_C\nu(C)^2
\le
M^{o(1)}
\sum_{W\in\mathscr W'}w_W^2.
}
\tag{6}
\]

Thus the full-correspondence color itself has diagonal/subpower weighted
collision energy on the critical clean-core carrier.

No new Fourier factor is assigned to this color.

## 6. What this removes

The following are no longer live on the clean-core critical branch:

- cross-arm outer-root conflict;
- fixed-core physical path multiplicity;
- finite/nonzero/simple multiplier-spectrum exceptions;
- universal unit-jet Jacobian divisor;
- concentration on one exact full two-edge correspondence.

All are paid before any scalar return argument.

## 7. Exact remaining clean-core issue

The scalar/all-unity return follows the canonical unit branch, not the whole
multivalued correspondence.

Different full correspondences can in principle have the same selected unit
composite germ.

Thus the remaining map is
\[
\boxed{
\mathscr C(W)
\longmapsto
F^{\rm unit}_W.
}
\tag{7}
\]

Checkpoint 72/73 show that in a rooted pair-of-leaves representation a fixed
unit germ gives only subpower forward/reverse degree, but they do not yet
give a global subpower **color-class size** on an arbitrary clean-core
matching.

Therefore the exact clean-core successor is:

> classify or bound the multiplicity of one canonical unit composite germ
> across a clean-core, full-correspondence-rainbow family.

This is a common-branch problem, not a factorization problem.

## 8. Repeated-root branch remains separate

C08's other critical output is a new non-core repeated-root fan of the same
polynomial scale.

Checkpoint 76 makes no claim that this fan is paid by the clean-core
argument.

It should be routed to the rooted B04/defect/cofactor machinery, where C02
and C03 checkpoint 75 already provide a separate critical-fan bridge.

## 9. Verdict

**CLOSED on clean-core branch:** physical root conflicts and full exact
correspondence multiplicity.

**LIVE:** merging of many distinct full correspondences onto one canonical
unit branch germ.

**SEPARATE:** repeated-root/rooted-fan branch.
