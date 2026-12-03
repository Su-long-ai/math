# C01 audit — the CP70 absolute shift is an existential correlation label, not yet a center-state function

**Status: PROVED operator-typing / selection no-go. Scalar eighth remains OPEN.**

The terminal C04/C08 route has reached a very sharp point.

After CP83 one may freeze physical outer targets on both sides, and CP84/C08
show that fixing
\[
T,\quad \ell_f(s_*),\quad \rho_f(u_*)
\]
still leaves a one-dimensional generic center-pair residual curve.

The proposed next discriminator is to use the CP70/73 partner shift
\[
a_f\in G_q=\mathbf F_q\times\mathbf F_q^\times
\]
as an additional absolute coordinate.

This checkpoint records a necessary typing correction:

\[
\boxed{
a_f\text{ is not currently a deterministic algebraic function of the
partner center-pair }f.
}
\]

CP70 only proves the **existence** of at least one shift \(a\) for which the
two port cross-correlations are simultaneously large.  A single pair
\((e_0,f)\) may have many such shifts.  Under the exact local hypotheses used
up to CP70 this multiplicity can be as large as \(K\).

Therefore one may not yet:

- write a rational map \(f\mapsto a_f\);
- differentiate \(a_f\) along the CP84 residual curve;
- claim that "one component of \(a_f\) is nonconstant" on that curve;
- count the two components of \(a_f\) as two scalar equations on the
  six-dimensional center-pair space.

A legal continuation must first prove a **critical shift-set rigidity**
theorem, or work on the full incidence variety with \(a\) retained as an
independent variable.

---

## 1. The actual CP70 object is a set of shifts

Fix the anchor center-pair \(e_0\) and one partner center-pair \(f\).

For \(a\in G_q\), CP70 defines
\[
A_{e_0,f}(a)
=
\#\{(s,s'):
\ell_{e_0}(s)\ell_f(s')^{-1}=a\},
\]
\[
B_{e_0,f}(a)
=
\#\{(u,u'):
\rho_{e_0}(u)\rho_f(u')^{-1}=a^{-1}\}.
\]

At the exponent-relevant threshold put
\[
\boxed{
\mathcal A_{\rm crit}(e_0,f)
=
\left\{
a:
A_{e_0,f}(a)\ge K^{1-o(1)},
\quad
B_{e_0,f}(a)\ge K^{1-o(1)}
\right\}.
}
\tag{1}
\]

The conclusion of CP70/73 is only
\[
\boxed{
\mathcal A_{\rm crit}(e_0,f)\ne\varnothing
}
\tag{2}
\]
for \(K^{1-o(1)}\) partners \(f\).

Choosing one element
\[
a_f\in\mathcal A_{\rm crit}(e_0,f)
\]
is a combinatorial choice.  No uniqueness or bounded-menu theorem is part of
the current ledger.

---

## 2. Point-fibre bounds do not make the shift unique

The one-port physical maps have
\[
M^{o(1)}
\]
point fibres, so for every fixed shift
\[
A_{e_0,f}(a),B_{e_0,f}(a)\le K^{1+o(1)}.
\]

Also
\[
\sum_a A_{e_0,f}(a)\asymp K^2,
\qquad
\sum_a B_{e_0,f}(a)\asymp K^2.
\]

These facts are perfectly compatible with
\[
K^{1-o(1)}
\]
different shifts each having correlation size
\[
K^{1-o(1)}.
\]

Thus bounded point fibres control one cell, not the number of large cells.

In particular the estimate
\[
|\mathcal A_{\rm crit}(e_0,f)|\le M^{o(1)}
\]
does not follow from any current Schur/fibre theorem.

---

## 3. CP70's own sharp subgroup model gives \(K\) admissible shifts

Use the abstract sharpness model already recorded in CP70.

Let
\[
A\le G_q
\]
be a subgroup of size \(K\), and for both center-pairs let the left and right
one-port maps be bijections from their \(K\) physical leaf slots onto \(A\).

Then every one-port point fibre is exactly one.

For any
\[
a\in A,
\]
translation by \(a\) permutes \(A\).  Consequently
\[
\boxed{
A_{e_0,f}(a)=K
}
\tag{3}
\]
and, because \(a^{-1}\in A\),
\[
\boxed{
B_{e_0,f}(a)=K.
}
\tag{4}
\]

Hence
\[
\boxed{
|\mathcal A_{\rm crit}(e_0,f)|=K.
}
\tag{5}
\]

So the local hypotheses which force the terminal double-correspondence star
do not even abstractly distinguish one shift.

This is stronger than saying that uniqueness is unproved: it is false under
the currently used black-box assumptions.

---

## 4. CP77's fixed anchor inputs do not canonicalize the shift

CP77 fixes anchor-side leaves
\[
s_0,u_0
\]
for a near-linear family of partners.

For one chosen critical shift \(a\), the correspondence equations are
\[
\ell_{e_0}(s_0)\ell_f(s')^{-1}=a,
\]
\[
\rho_{e_0}(u_0)\rho_f(u')^{-1}=a^{-1}.
\]

In the subgroup model, for **every**
\[
a\in A
\]
there is a unique \(s'\) and a unique \(u'\) satisfying these equations.

Therefore fixing
\[
s_0,u_0
\]
does not select \(a\); it merely converts each admissible \(a\) into a
corresponding partner output pair.

The same conclusion holds if one keeps the common word label
\[
g_*=\ell_{e_0}(s_0)\rho_{e_0}(u_0):
\]
the factorization of \(g_*\) into left/right shifted labels still has the
whole subgroup menu.

---

## 5. CP83's fixed partner outputs do not canonicalize the shift either

CP83 additionally extracts fixed partner-side outer leaves
\[
s_*,u_*.
\]

Its equations have the form
\[
\ell_{e_0}(\widetilde s_f)\ell_f(s_*)^{-1}=a,
\]
\[
\rho_{e_0}(\widetilde u_f)\rho_f(u_*)^{-1}=a^{-1},
\]
where the anchor-side leaves
\[
\widetilde s_f,\widetilde u_f
\]
are allowed to depend on the partner and on the chosen correspondence.

Again, in the subgroup model every
\[
a\in A
\]
is realized by suitable anchor-side leaves.

Thus the simultaneous existence of

- fixed anchor inputs from CP77;
- fixed partner outputs from CP83;

still does not provide one **single correspondence edge** with both its input
and output fixed.  The two extractions use different edges of the large
correspondence graphs.

Hence they do not turn the existential group shift into a vertex-attached
observable.

---

## 6. Why the CP84 dimension count must not include \(a_f\) yet

CP84 correctly proves that, with fixed physical target pair,
\[
\Psi(r)=(S,Z,Q)
\]
is a three-dimensional absolute center state, while fixed relative
\[
(T,H,\nu)
\]
leaves the three-dimensional absolute base point free.

It then notes that dimensionally
\[
\text{one exact scalar}+a_f\in
\mathbf A^1\times(\mathbf G_a\times\mathbf G_m)
\]
has three scalar coordinates.

That is a valid **target shape**, but not yet a map.

The missing arrow is precisely
\[
\boxed{
f\longmapsto a_f
}
\tag{6}
\]
as a deterministic/bounded-valued algebraic observable.

Until (6) is established, the correct object is the incidence set
\[
\boxed{
\mathfrak I
=
\{(f,a):
a\in\mathcal A_{\rm crit}(e_0,f)\}.
}
\tag{7}
\]

Any dimension or elimination argument must be performed on
\(\mathfrak I\), together with the physical outer witnesses which certify
that \(a\) is critical, unless those witnesses have first been eliminated
with a bounded-fibre theorem.

---

## 7. Exact legal successors

There are now three type-correct possibilities.

### A. Critical shift-set rigidity

Prove on the synchronized exact-\(h\), fixed-p-row, root-private terminal
star that
\[
\boxed{
|\mathcal A_{\rm crit}(e_0,f)|
\le M^{o(1)}
}
\tag{8}
\]
for every power-dominant partner \(f\), and moreover encode each surviving
shift by a bounded-degree relation in the absolute center/lift state.

Only after (8) may one color the finite menu and treat \(a_f\) as a
bounded-valued algebraic coordinate.

### B. Broad-shift payment

If
\[
|\mathcal A_{\rm crit}(e_0,f)|\ge K^\eta,
\]
show that the simultaneous left/right correspondence graphs themselves
supply a bounded-degree **exact characteristic-zero carrier** of
above-threshold occupancy, payable by the cross-prime rich-carrier theorem.

This uses the broad \(a\)-menu as the inverse structure rather than trying
to select one shift.

### C. Incidence-variety route

Keep
\[
a
\]
as an independent variable and study
\[
(f,a,\text{outer witnesses})
\]
directly.

Eliminate the outer witnesses only after proving the projection to
\((f,a)\) has bounded physical degree.  Then ask whether fixed exact
translation/lift plus \(a\) makes the projection to the CP84 absolute
base-state finite or produces a bounded-degree carrier.

---

## 8. Interaction with the new zero-/nonzero-curvature dichotomy

C01 now also has the exact second-lift split:

- Branch I gives \(K^{4-o(1)}\) popular zero-curvature exact translation
  rectangles;
- Branch II gives a fixed word label across many literal carries, whose
  exponent-relevant cross terms have
  \[
  D(e)-D(f)=pq\,m\ne0.
  \]

The present audit says that Branch II cannot yet be reduced further by
simply declaring one selected \(a_f\) to be an absolute center coordinate.

A useful next theorem should couple the **set**
\[
\mathcal A_{\rm crit}(e_0,f)
\]
to the exact carry/curvature:

> either broad critical shift support forces an exact carrier, or on the
> bounded-shift branch one may legitimately color the shift menu and then
> apply an absolute base-state recovery theorem.

This is the narrowest type-correct form of the terminal bridge.

No global STATUS.md / HANDOFF.md edit is made.
