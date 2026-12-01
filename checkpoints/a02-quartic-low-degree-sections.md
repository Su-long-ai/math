# A02 checkpoint — quartic low-degree and plane-section geometry

**CLAIM — PROVED.** On the fixed-level surface
\[
12R=h^4+3q^2-4th,
\]
there are no affine lines and no three distinct real collinear cells.  The
only irreducible real curves of projective degree at most three are the
fixed-\(h\) parabolas
\[
12R=3q^2+h_0^4-4th_0.
\]

The degree-four plane sections are now classified as well:

* vertical planes \(Ah+Bq=D\) give rational sections (a fixed-\(h\) conic or
  a rational quartic);
* nonvertical tangent planes have only the tangent point in their real locus
  and have genus-zero normalization (splitting over \(\mathbb C\) when
  \(h=0\));
* every other nonvertical plane section is geometrically integral with
  genus-one normalization;
* two distinct real plane sections share at most two real affine points.

Hence every rational plane section capable of carrying many real cells is
exactly the lift of an affine line in \((h,q)\), already paid by the existing
adaptive translated-line theorem.

**IMPACT.** A determinant-method decomposition has no unexplained
degree-\(\le3\) component, and its rational degree-four *plane* components are
also already controlled.  The first genuinely unresolved pieces are
nonplanar degree-four curves / a large menu of genus-one plane sections and
the two-cell difference surface.

**EXPONENTS.** The structural classification itself is lossless.  A selected
vertical rational section is paid at \(O(M^\eta n)\) partner blocks on a
fixed nonzero level, hence \(O(M^\eta n^5)\) in the mixed eight-point count.

**OBSTRUCTIONS.** Degree four is sharp: \(q=q_0\) gives
\[
12R=h^4-4th+3q_0^2.
\]
So one cannot eliminate quartic sections; one must control their menu or use
their geometry.

**FILES.**
- \`notes/a02-quartic-resultant-low-degree-geometry.md\`
- \`experiments/a02_quartic_surface_sections.py\`

**NEXT.** Work on the two-cell difference surface and nonplanar quartics.
Immediate target: turn
\[
12(R-R')=(h-h')\bigl(h^3+h^2h'+hh'^2+h'^3-4t\bigr)
          +3(q-q')(q+q')
\]
into either a controlled family of plane/defect curves (already paid) or a
generic determinant saving.  Preserve all exact failures.
