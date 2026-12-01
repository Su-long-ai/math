# A02 checkpoint — quartic resultant low-degree geometry

**CLAIM — PROVED.**  On the fixed-level surface
[
12R=h^4+3q^2-4th,
]
there are no affine lines, no three distinct real collinear points, and the
only irreducible real curves of projective degree at most three are the
fixed-(h) parabolas
[
12R=3q^2+h_0^4-4th_0.
]
Every nonvertical plane section is an absolutely irreducible quartic except
the tangent plane at an (h=0) point; that exceptional section splits only
over (mathbb C) and has a single real point.  Degree four is sharp, e.g.
(q=q_0) gives a rational quartic.

**IMPACT.**  A determinant-method / incidence decomposition on the intrinsic
quartic surface has no unexplained degree-(le3) exceptional component.
The sole real low-degree family is fixed-(h), already paid by existing
fixed-defect / adaptive bounded-degree-curve estimates.  The first genuinely
new exceptional layer is degree four.

**EXPONENTS.**  The structural classification itself has no (M,n,delta)
loss.  When inserted as a mixed cut, the existing adaptive curve theorem
pays a selected bounded-degree component at (O(M^eta n^5)).

**OBSTRUCTIONS.**  The statement cannot be extended to degree four:
(q=q_0) cuts out (12R=h^4-4th+3q_0^2).

**FILES.**
- `notes/a02-quartic-resultant-low-degree-geometry.md`
- `experiments/a02_quartic_surface_sections.py`

**NEXT.**  Analyze degree-four plane sections and the two-cell difference
surface.  Goal: show that a high-incidence determinant decomposition produces
only a controlled menu of quartic sections (hence paid by the adaptive curve
theorem), or else forces a new generic determinant saving.
