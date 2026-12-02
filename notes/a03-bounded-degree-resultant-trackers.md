# A03 — bounded-degree nonlinear trackers are exceptional across score rows

Status: **PROVED algebraic incidence theorem.**

This continues checkpoints 34–37.  The affine-lane argument in checkpoint 37
is only the degree-one case of a more useful statement: after pinning two
distinct physical anchor chords, a fixed bounded-degree curve in the
two-resultant coordinate plane can contain an entire genuine score row for
only boundedly many row colors.

Throughout, let
\[
P(X)=aX^3+bX^2+cX+d\in\mathbf F_p[X],\qquad p>3,\quad a\ne0,
\]
and for a nonzero score residue \(g\) let
\[
C_g:\quad P(z)-P(w)=g.
\]
Checkpoint 24 proves that every \(C_g\) is geometrically irreducible.

Fix two distinct ordered anchor chords
\[
C=(x_0,y_0),\qquad D=(x_1,y_1)
\]
with nonzero gaps.  Their normalized pinned-resultant maps are
\[
\rho_C(z,w)=(x_0-z)(w-y_0)(w-z),
\]
\[
\rho_D(z,w)=(x_1-z)(w-y_1)(w-z),
\]
and write
\[
\Phi_{C,D}(z,w)=(\rho_C(z,w),\rho_D(z,w)).
\]
The raw pinned resultants differ only by the fixed nonzero anchor-gap
multipliers, so all conclusions below also hold for the raw coordinates.

## 1. The two-pinned-resultant map is dominant

A direct differentiation gives
\[
\det D\Phi_{C,D}(z,w)=(w-z)J_{C,D}(z,w),
\]
where
\[
[z^2]J_{C,D}=2(y_0-y_1),\qquad
[w^2]J_{C,D}=2(x_0-x_1).
\]
Since \(C\ne D\) and \(p>3\), at least one of these coefficients is
nonzero.  Thus the Jacobian is not the zero polynomial, and
\[
\boxed{\Phi_{C,D}:\mathbf A^2\longrightarrow\mathbf A^2
\text{ is dominant}.}
\tag{1}
\]

In particular, if \(Q(U,V)\ne0\) is a polynomial of total degree \(d\),
then
\[
G(z,w):=Q(\rho_C(z,w),\rho_D(z,w))
\]
is not identically zero and
\[
\deg G\le3d.
\tag{2}
\]

## 2. A fixed degree-d tracker can be exceptional on at most d score rows

Call a row \(g\) exceptional for \(Q\) if
\[
P(z)-P(w)-g\mid G(z,w).
\]
The row polynomials are pairwise nonassociate irreducible cubics.  Each
exceptional row therefore contributes a distinct degree-three factor of
the nonzero polynomial \(G\).  By (2),
\[
\boxed{\#\{g\ne0:C_g\text{ is wholly contained in }
Q(\Phi_{C,D})=0\}\le d.}
\tag{3}
\]

For every other row, Bézout applied to the irreducible cubic \(C_g\) and
the degree-at-most-\(3d\) curve \(G=0\) gives
\[
\boxed{
\#\{(z,w)\in C_g(\overline{\mathbf F}_p):
Q(\Phi_{C,D}(z,w))=0\}\le9d.
}
\tag{4}
\]

Thus one fixed degree-\(d\) nonlinear tracker in pinned-resultant
coordinates has at most \(d\) exceptional score rows; on every other row
it captures at most \(9d\) chord pairs.  On the cleaned physical core,
where residue pairs have unique actual lifts, the same bounds hold for
physical chords.

## 3. The row-specific nonlinear image curves are themselves distinct

Because \(\rho_C\) is nonconstant on every \(C_g\) (its cubic leading
form is not proportional to that of \(C_g\)), the image
\[
\Gamma_g=\overline{\Phi_{C,D}(C_g)}
\]
is an irreducible plane curve.  Its degree is at most \(3\cdot3=9\):
a generic target line pulls back to a degree-at-most-three curve and meets
\(C_g\) in at most nine points.

If \(\Gamma_g=\Gamma_h\), choose an irreducible defining polynomial
\(Q\) for this common image.  Its degree is at most nine, and both
\(C_g,C_h\) divide \(Q\circ\Phi_{C,D}\).  By (3), at most nine row
colors can have this same image.  Therefore
\[
\boxed{
\text{each nonlinear pinned-resultant image curve }\Gamma_g
\text{ is shared by at most nine score rows.}
}
\tag{5}
\]

This is a genuine family-distinctness statement for the nonlinear tracker
curves, not just for the original score-row cubics.

## 4. Affine tracking is uniformly bounded on every row

Take \(Q(U,V)=U-\lambda V-\mu\).

- If \(\lambda=1\), the cubic leading terms cancel and
  \(\rho_C-\rho_D-\mu\) is a nonzero polynomial of degree at most two.
  Hence it has at most six intersections with \(C_g\).
- If \(\lambda\ne1\), its cubic leading form is a nonzero multiple of
  \(zw(z-w)\), whereas the leading form of \(P(z)-P(w)-g\) is
  \(a(z^3-w^3)\).  They are not proportional, so there is no exceptional
  row and Bézout gives at most nine intersections.

Consequently, for every pair of distinct anchors and every \(\lambda,\mu\),
\[
\boxed{
\#\{(z,w)\in C_g:
\rho_C(z,w)-\lambda\rho_D(z,w)=\mu\}\le9,
}
\tag{6}
\]
with the sharper bound six when \(\lambda=1\).  A single pinned-resultant
level \(\rho_C=\mu\) likewise has at most nine points on every row.

This recovers and strengthens the affine tracking exclusions of checkpoints
36–37 without any assumption that the moving chords lie on an affine
parameter lane.

## 5. Interface with the A05 pinned fan

Choose two distinct central chords as anchors.  Any proposed common
bounded-degree nonlinear tracker for the right-side witnesses can now be
tested in the two pinned-resultant coordinates:

- a degree-\(d\) tracker can contain an entire score row for at most \(d\)
  row colors;
- every other score row contributes at most \(9d\) physical partner
  chords;
- the natural row-specific image curves have degree at most nine and are
  shared by at most nine row colors.

Thus a single low-degree algebraic curve cannot explain polynomially many
partners in many different genuine rows.  This is the precise extension of
checkpoint 37 needed before attempting a nonlinear cross-carry reuse
inverse.

The statement is conditional on a *common* tracker curve and fixed anchors.
It does not rule out row-dependent curves, nor does it prove that arbitrary
cross-carry reuse must create one common curve.  That extraction remains the
next combinatorial/arithmetic task.

## 6. Next

1. In the A05 carry-by-partner-row array, test whether a high-reuse class
   forces one common degree-\(d\) relation between the two pinned
   resultants after fixing two central anchors.
2. If the relation varies with the row, use (5) to quantify how many
   row-specific image curves can repeat, then combine with the exact carry
   lift rather than projecting it modulo \(p\).
3. Do not return to affine slope classification; (6) already handles all
   affine value trackers.
