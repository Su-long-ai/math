# A03 checkpoint 38 — bounded-degree nonlinear resultant trackers are row-exceptional

## CLAIM

**PROVED.**

For two distinct fixed anchor chords \(C,D\), define the pinned-resultant
map
\[
\Phi_{C,D}(z,w)=(\rho_C(z,w),\rho_D(z,w)).
\]
Its Jacobian is not identically zero, so it is dominant.

For every nonzero degree-\(d\) polynomial \(Q(U,V)\), the pullback
\[
Q(\rho_C,\rho_D)
\]
is nonzero and has degree at most \(3d\).  Since the nonzero score-row
curves \(C_g:P(z)-P(w)=g\) are pairwise distinct irreducible cubics:

- at most \(d\) row colors can have \(C_g\) as a component of the
  pullback;
- every other row contributes at most \(9d\) physical chord pairs to the
  tracker.

The natural image curve \(\Gamma_g=\overline{\Phi_{C,D}(C_g)}\) has
degree at most nine, and any one such image curve is shared by at most nine
score rows.

In particular, every affine resultant-value relation
\[
\rho_C-\lambda\rho_D=\mu
\]
has at most nine points on each score row (at most six when \(\lambda=1\)).

## IMPACT

Checkpoint 37's affine-lane obstruction is strengthened to a bounded-degree
nonlinear family statement.  A common low-degree tracker cannot contain
large subsets of many genuine score rows; any surviving high-reuse model
must use row-dependent trackers or avoid algebraic tracking in these two
pinned-resultant coordinates.

## FILES

- notes/a03-bounded-degree-resultant-trackers.md
- experiments/a03_bounded_degree_resultant_trackers.py

## NEXT

Use two central anchors in A05's carry-by-partner-row array.  Determine
whether high cross-carry reuse forces a common bounded-degree relation in
the two pinned-resultant coordinates; if so, the row-family theorem above
reduces it to at most degree-many exceptional rows plus constant-size
fibres.
