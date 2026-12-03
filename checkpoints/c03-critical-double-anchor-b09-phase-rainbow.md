# C03 checkpoint 96 — the critical double-anchor book is B09 quotient-phase rainbow

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED rooted signed-carrier refinement of the critical saturation book. Scalar eighth remains OPEN at integration with the full native/B09 middle operator.

C02's critical-saturation chain now produces, on one fixed nonzero exact level
\(t\),

- one common physical root \(x_*\);
- one fixed endpoint-disjoint record \(s_*\);
- a family
  \[
  \mathcal F=\{q_i\}
  \]
  of
  \[
  |\mathcal F|=n^{1-o(1)}
  \]
  outer records;
- \(x_*\) occupies the same one of the four record roles in every \(q_i\);
- the \(q_i\)'s are pairwise root-disjoint outside \(x_*\);
- their ordinary defects are pairwise distinct;
- after the latest refinement, their original score rows
  \[
  g(q_i)
  \]
  and hence crossed row differences
  \[
  \delta_i=g(q_i)-g(s_*)
  \]
  are pairwise distinct.

This checkpoint adds a genuine signed coordinate.

There is one deterministic crossed B09 leg, the same for every arm, such
that:

1. its source chord is a fixed chord \(c_*\) of the common record \(s_*\);
2. its target chord is the chord of \(q_i\) containing \(x_*\);
3. after the fixed orientation convention, the first target endpoint is
   exactly
   \[
   z=x_*.
   \]

Let
\[
\theta_i
=
\theta(c_*;x_*,w_i)
\]
be the actual physical B09 quotient phase on that leg.

Then
\[
\boxed{
\theta_i=\vartheta
\Longrightarrow
M^{o(1)}
\text{ possible arms }q_i.
}
\tag{1}
\]

Consequently one may thin by only \(M^{o(1)}\) and obtain
\[
\boxed{
|\mathcal F_{\rm ph}|
=
n^{1-o(1)}
}
\tag{2}
\]
such that the \(\theta_i\)'s are pairwise distinct while all of the
double-anchor, root-private, defect-rainbow and row-difference-rainbow
properties survive.

Thus critical saturation forces a genuine
\[
\boxed{
\text{common root}
+
\text{common record}
+
h\text{-rainbow}
+
\delta\text{-rainbow}
+
\theta_{\rm B09}\text{-rainbow}
}
\tag{3}
\]
one-leg physical fan.

No new character or Fourier coordinate is introduced.

## 1. Choose the same crossed leg on every arm

Write a record in the fixed role convention as
\[
q=(x,y;x',y').
\]

C02's critical book already fixes which one of the four roles contains
\(x_*\).  There are only four possibilities.

Each covariance atom
\[
(q_i,s_*)
\]
has the two standard opposite crossed B09 transitions.  One of those
transitions uses the original chord of \(q_i\) containing the fixed role
\(x_*\).

If necessary reverse that chord orientation once and for all so that its
first endpoint is
\[
z=x_*.
\]

The opposite source chord belongs to \(s_*\), hence is independent of \(i\).
Call it
\[
c_*=(a,b).
\]

All role/orientation choices are finite and fixed before the book is
thinned.  Therefore the resulting quotient phase
\[
\boxed{
\theta_i
=
\theta(c_*;x_*,w_i)
}
\tag{4}
\]
is one of the actual physical B09 quotient phases already present on the
covariance atom.

We are not assigning an auxiliary phase to the petal.

## 2. Fixed boundary and fixed phase leave at most two companion residues

The integrator fixed-boundary quotient-phase theorem proves on the live
positive-tail B09 chart:

\[
\boxed{
(c,z,\vartheta)\text{ fixed}
\Longrightarrow
\#\{w:\theta(c;z,w)=\vartheta\}\le2.
}
\tag{5}
\]

The only possible vertical-constant resonance is
\[
z=-y_c,
\qquad
\kappa+x_c^2+2y_c^2=0,
\]
which is absent on the retained positive physical tail; even without that
tail convention it is only a bounded exceptional source/boundary cell.

Apply (5) with
\[
c=c_*,
\qquad
z=x_*.
\]

Thus one prescribed nonzero quotient phase \(\vartheta\) leaves at most two
possible residue companions
\[
w_i.
\tag{6}
\]

Hence the visible target chord
\[
d_i=(x_*,w_i)
\]
has only \(O(1)\) residue possibilities.

## 3. Exact level recovers the rest of the petal record with subpower fibre

Fix one target chord
\[
d_i=(x_*,w_i)
\]
from (6).

The full outer record \(q_i\) lies on the already-fixed exact nonzero level
\(t\).  Therefore its other original chord has one prescribed exact cubic
difference.

Concretely, if the visible chord contributes exact score
\[
\omega_i=P(x_*)-P(w_i)
\]
with the chosen orientation, the opposite chord score is
\[
\omega_i-t
\]
or
\[
\omega_i+t,
\]
depending only on the fixed record-role convention.

The zero-difference case would force a repeated chord endpoint on the live
four-distinct branch and is already excluded.

The binary cubic-difference divisor theorem therefore gives
\[
\boxed{
M^{o(1)}
}
\tag{7}
\]
physical completions of the opposite chord.

Finite first-prime lifts, role signs and existing B03/A02 labels remain
bounded/subpower decorations.

Combining (5)--(7) proves (1).

## 4. Rainbow thinning

For one phase value \(\vartheta\), (1) gives at most
\[
M^{o(1)}
\]
arms.

Choose one arm from every nonempty quotient-phase fibre.

The surviving family satisfies
\[
|\mathcal F_{\rm ph}|
\ge
|\mathcal F|M^{-o(1)}
=
n^{1-o(1)}.
\]

Because only arms are deleted, it retains:

- the common root \(x_*\);
- the common endpoint-disjoint record \(s_*\);
- pairwise root privacy outside \(x_*\);
- pairwise distinct ordinary defects \(h_i\);
- pairwise distinct original rows \(g_i\);
- pairwise distinct row differences \(\delta_i\).

And now also
\[
\boxed{
\theta_i\ne\theta_j
\qquad(i\ne j).
}
\tag{8}
\]

This proves (2)--(3).

## 5. Existing physical Mellin Plancherel becomes exact on the fan

Let
\[
a_i\in\mathbb C
\]
be arbitrary coefficients on the thinned fan.

Because the \(\theta_i\)'s are distinct,
multiplicative-character orthogonality gives
\[
\boxed{
\frac1{p-1}
\sum_{\chi}
\left|
\sum_i a_i\chi(\theta_i)
\right|^2
=
\sum_i|a_i|^2.
}
\tag{9}
\]

The same identity holds with Hilbert-valued \(a_i\).

This is not a new projector.  It is the existing B09 Mellin character on
the actual selected crossed leg.

Equation (9) is therefore a legitimate signed square-function statement on
the critical saturation carrier.

## 6. Relation to the earlier one-anchor phase-rainbow theorem

C04 checkpoint 40 proves that a hard endpoint mass has one fixed source
record with a root-private quotient-phase-rainbow target fan, but its basic
fixed-phase fibre is
\[
n^{1+o(1)}
\]
because the target boundary root is allowed to vary.

The critical double-anchor book supplies the missing extra anchor:
\[
z=x_*
\]
is already fixed.

That removes the whole \(n\)-factor:
\[
\boxed{
\text{fixed source record}
+
\text{fixed target boundary}
+
\text{fixed phase}
\Longrightarrow
M^{o(1)}
\text{ full petal records}.
}
\tag{10}
\]

So checkpoint 96 is strictly stronger on the near-critical carrier.

## 7. What this does not yet prove

Equation (9) pays the B09 phase coordinate on one physical crossed leg.

It does **not** by itself prove scalar closure, because the true middle
operator also carries the native A03 factor
\[
\chi_*(W_\square)
\]
and the opposite crossed transition / remaining Hilbert state.

Recent C01 results correctly show that the native A03 character is not a
separable gauge of any signed product of the two B09 quotient phases.

Therefore checkpoint 96 must be used as:

- a genuine signed Hilbert coordinate inside the refined-state middle
  operator;
- or a rooted trace colour in a multi-arm calculation.

It must not be substituted for the native character.

## 8. Exact successor

The critical book now has three simultaneous rainbow coordinates on the same
arms:
\[
h_i,\qquad
\delta_i,\qquad
\theta_i.
\]

The highest-value next theorem is a **two-arm joint native/B09 codegree** on
this same carrier:

> with \(x_*,s_*\) fixed, prescribe the two B09 phase values
> \((\theta_i,\theta_j)\) and one native pair label
> \[
> W_\square(q_i,q_j)
> \quad\text{or equivalently}\quad
> (\Delta A_{ij},\Delta B_{ij});
> \]
> prove only \(M^{o(1)}\) ordered arm pairs, except for an explicitly
> classified rooted-hyperbola/reflection lane.

Because each individual phase already identifies its arm up to
\(M^{o(1)}\), the only possible obstruction must come from how the native
pair label is synthesized after those one-leg analysis maps, not from a
hidden phase fibre.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
