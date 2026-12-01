# A02 Agent Log

Issue: https://github.com/Su-long-ai/math/issues/3

Branch: `research/a02-resultant-incidence`

Workstream: Quartic resultant incidence

## CLAIM

**PROVED (branch-local structural theorem).**  For fixed scalar level (t), on
[
12R=h^4+3q^2-4th,
]
there are no affine lines and no three distinct real collinear cells.  The
only irreducible real curves of projective degree at most three are the
fixed-(h) parabolas.  Nonvertical plane sections are absolutely irreducible
quartics except the (h=0) tangent-plane degeneration, whose real locus is
only the tangent point.  Degree four is the first genuine new curve degree.

The unrestricted scalar eighth and the A02 global incidence target remain
**OPEN**.

## IMPACT

This removes every mysterious degree-(le3) exceptional component from a
determinant/Bombieri--Pila attack on the intrinsic quartic surface.  The sole
real low-degree family is fixed-(h), already paid by the existing
fixed-defect / adaptive bounded-degree-curve machinery.  A02 can now focus on
degree-four plane sections and genuine two-cell difference surfaces.

## PROOF / MECHANISM

1. The surface is the graph of the strictly convex function
   (f_t(h,q)=(h^4+3q^2-4th)/12).
2. Exact tangent excess:
   [
   (H-h)^2(H^2+2hH+3h^2)+3(Q-q)^2.
   ]
3. Direct coefficient comparison excludes affine lines over (mathbb C).
4. Plane sections are classified by the discriminant in (q).  A
   nonvertical section is reducible iff
   (R=-th/3+vq-v^2), when the equation is
   (h^4+3(q-2v)^2=0), a single real point.
5. Conics are therefore exactly the vertical (h=h_0) parabolas.
6. A nonplanar real cubic would be a twisted cubic.  In the projective
   equation, every zero of its (W)-coordinate forces a zero of (H);
   real repeated zeros have full multiplicity because otherwise (h) has a
   pole whose quartic growth forces the (R)-coordinate to have pole order
   at least four, impossible for cubic coordinates.  Hence (Wmid H),
   so (h) is constant and the cubic would lie in a conic, contradiction.

## EXPONENT LEDGER

The geometric classification is lossless.  Using the existing adaptive
bounded-degree defect-curve theorem, one selected exceptional component per
first block costs (O(M^\eta n^5)).  No new (delta) loss is introduced.

## OBSTRUCTIONS / FAILED CANDIDATES

The degree threshold is sharp.  The plane (q=q_0) cuts out the rational
quartic
[
12R=h^4-4th+3q_0^2,
]
so degree four cannot be eliminated by the same classification.

A mere statement that cells lie on bounded-degree defect curves would not be
new: the repository already pays a bounded/subpower menu of such curves.
The remaining forcing problem is to bound the **number** of quartic sections
or derive a generic incidence saving.

## DURABLE FILES

- `notes/a02-quartic-resultant-low-degree-geometry.md`
- `experiments/a02_quartic_surface_sections.py`
- `checkpoints/a02-quartic-low-degree-sections.md`

## NEXT

Attack degree four and the two-cell difference surface:
[
12(R-R')=(h-h')igl(h^3+h^2h'+hh'^2+h'^3-4tigr)
          +3(q-q')(q+q').
]
First target: classify reducible/low-genus quartic sections after one cell is
anchored and decide whether all exceptional sections form only a controlled
menu payable by `weighted-horizontal-cuts.md`.  If not, record the exact
degree-four obstruction and move to determinant/incidence counting on the
generic remainder.

## Integration rule

Do not edit global `STATUS.md` or `HANDOFF.md` from this branch. Mark the
Issue ready for integrator review when a substantive result is committed.
